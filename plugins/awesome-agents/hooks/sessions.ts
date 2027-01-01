import { atom, read, update } from 'claude-code'
import type { EngineInterface } from 'claude-code'

import type { Git, Group, PlanWindow, Progress, Row, Shared } from '../types'

const GIT_MS = 12_000
export const HOUR_MS = 60 * 60_000
const TAIL_BYTES = 1024 * 1024
const QUIET_AFTER_MINUTES = 3
const ACTIVE_AGENT_MS = 10 * 60_000
const MAX_AGENTS = 6
const SHARED_MS = 10 * 60_000
const NO_REFRESH = 'Could not refresh'

// The engine reads which values a file uses off that file alone, so each file
// declares the ones it touches.
const rows = atom({ plugin: 'awesome-agents', key: 'rows' } as const, null, {
  shape: 'rows-4',
})
const plan = atom({ plugin: 'awesome-agents', key: 'plan' } as const, [], {
  shape: 'plan-1',
})
const shared = atom({ plugin: 'awesome-agents', key: 'shared' } as const, [], {
  shape: 'shared-1',
})
const context = atom({ plugin: 'awesome-agents', key: 'context' } as const, null)
const calm = atom({ plugin: 'awesome-agents', key: 'calm' } as const, [])
const flashed = atom({ plugin: 'awesome-agents', key: 'flashed' } as const, [])
const note = atom({ plugin: 'awesome-agents', key: 'note' } as const, null)

const ALERTS: Partial<Record<Group, string>> = {
  needs: 'needs you',
  failed: 'failed',
  finished: 'finished',
}

/** One entry of `claude agents --json --all`. */
type Listed = {
  sessionId?: string
  id?: string
  name?: string
  cwd: string
  kind: string
  startedAt?: number
  state?: string
  status?: string
  waitingFor?: string
}

type Activity = {
  task: string | null
  step: string | null
  at: number
  repliedAt: number
  context: number | null
}

/** What following one transcript has told so far. */
type Followed = {
  offset: number
  step: string | null
  repliedAt: number
  context: number | null
}

export const oneLine = (text: string) => text.replace(/[*`#]/g, '').replace(/\s+/g, ' ').trim()

export const cut = (text: string, width: number) => {
  const letters = [...text]

  return letters.length <= width
    ? text
    : `${letters.slice(0, Math.max(1, width - 1)).join('')}…`
}

export const baseName = (path: string) => path.split('/').filter(Boolean).at(-1) ?? path

// A live `busy` wins over the saved state: after `/bg` the saved state can
// still ask for a prompt while a subagent is hard at work.
const groupOf = (one: Listed): Group => {
  if (one.status === 'waiting') return 'needs'
  if (one.status === 'busy') return 'working'
  if (one.state === 'blocked') return 'needs'
  if (one.state === 'working') return 'working'
  if (one.state === 'failed') return 'failed'
  if (one.state === 'stopped') return 'stopped'

  return 'ready'
}

const keyOf = (one: Listed) => one.sessionId ?? one.id ?? one.cwd

/** A session open in two terminals is listed twice: the newer one stands. */
const onePerSession = (listed: Listed[]): Listed[] => {
  const newest = new Map<string, Listed>()
  for (const one of listed) {
    const other = newest.get(keyOf(one))
    if (!other || (one.startedAt ?? 0) >= (other.startedAt ?? 0)) newest.set(keyOf(one), one)
  }

  return [...newest.values()]
}

const spanOf = (ms: number) => {
  const minutes = Math.max(1, Math.round(ms / 60_000))
  if (minutes < 60) return `${minutes}m`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return minutes % 60 ? `${hours}h ${minutes % 60}m` : `${hours}h`

  return `${Math.round(hours / 24)}d`
}

/** Things on a computer that two agents can't use at once, by what runs them. */
const RESOURCES: readonly { resource: string; command?: RegExp; tool?: RegExp }[] = [
  { resource: 'Android emulator', command: /(?:^|[;&|(\n])\s*(?:timeout \d+ )?(?:\S*\/)?(?:adb|emulator|maestro)\s/ },
  { resource: 'iOS simulator', command: /(?:^|[;&|(\n])\s*(?:timeout \d+ )?xcrun\s+simctl\s/ },
  { resource: 'Docker', command: /(?:^|[;&|(\n])\s*docker\s/ },
  { resource: 'Chrome', tool: /^mcp__claude-in-chrome__/ },
  { resource: 'Mac screen', tool: /^mcp__computer-use__/ },
]

const resourcesOf = (content: unknown): string[] =>
  (Array.isArray(content) ? content : [])
    .filter(block => block?.type === 'tool_use')
    .flatMap(block =>
      RESOURCES.filter(
        one =>
          one.tool?.test(String(block.name)) ||
          (block.name === 'Bash' && one.command?.test(String(block.input?.command ?? ''))),
      ).map(one => one.resource),
    )

const toolStep = (tool: string, input: Record<string, unknown>): string => {
  if (typeof input.description === 'string') return oneLine(input.description)
  const path = input.file_path ?? input.path
  if (typeof path === 'string') return `${tool} ${baseName(path)}`

  return tool === 'Bash' ? 'Running a command' : `Using ${tool}`
}

const stepOf = (content: unknown): string | null => {
  if (!Array.isArray(content)) return null

  for (const block of [...content].reverse()) {
    if (block?.type === 'tool_use') return toolStep(String(block.name), block.input ?? {})
    if (block?.type === 'text' && typeof block.text === 'string' && block.text.trim()) {
      return oneLine(block.text).slice(0, 300)
    }
  }

  return null
}

const count = (value: unknown) => (typeof value === 'number' ? value : 0)

const followed = new Map<string, Followed>()
/** Per session, each request of the last hour: when, and its rough cost. */
const used = new Map<string, Map<string, { at: number; weight: number }>>()
/** Per session, when each shared thing was last used. */
const touched = new Map<string, Map<string, number>>()
const gits = new Map<string, { at: number; git: Git | null }>()
let isPolling = false

/** Reads what a transcript gained since the last look. */
async function follow($: EngineInterface, session: string, path: string, size: number) {
  const known = followed.get(path)
  const isSame = known !== undefined && size >= known.offset
  if (isSame && size === known.offset) return known

  const offset = Math.max(isSame ? known.offset : 0, size - TAIL_BYTES)
  const text = await $.fs.read(path, { offset, length: size - offset })
  const end = text.lastIndexOf('\n') + 1
  const next: Followed = {
    // A line still being written is read again once it is whole.
    offset: end === 0 ? offset : size - new TextEncoder().encode(text.slice(end)).length,
    step: isSame ? known.step : null,
    repliedAt: isSame ? known.repliedAt : 0,
    context: isSame ? known.context : null,
  }
  const requests = used.get(session) ?? new Map()
  used.set(session, requests)

  for (const line of text.slice(0, end).split('\n')) {
    if (!line.includes('"assistant"')) continue

    try {
      const row = JSON.parse(line)
      if (row?.type !== 'assistant') continue
      const at = Date.parse(row.timestamp) || 0
      const usage = row.message?.usage
      next.step = stepOf(row.message?.content) ?? next.step
      next.repliedAt = Math.max(next.repliedAt, at)
      for (const resource of resourcesOf(row.message?.content)) {
        const uses = touched.get(session) ?? new Map<string, number>()
        touched.set(session, uses.set(resource, Math.max(uses.get(resource) ?? 0, at)))
      }

      if (usage && typeof row.message.id === 'string') {
        const fresh = count(usage.input_tokens)
        const written = count(usage.cache_creation_input_tokens)
        const again = count(usage.cache_read_input_tokens)
        next.context = fresh + written + again
        // Roughly what each kind costs beside plain input. One request spans
        // several lines that repeat its usage, so it is kept by its id.
        requests.set(row.message.id, {
          at,
          weight: fresh + written * 1.25 + again * 0.1 + count(usage.output_tokens) * 5,
        })
      }
    } catch {
      // The first line of a tail is usually cut short.
    }
  }
  followed.set(path, next)

  return next
}

/** What a session, or the subagents it waits on, did last. */
async function activityOf(
  $: EngineInterface,
  config: string,
  one: Listed,
  isWorking: boolean,
  now: number,
): Promise<Activity> {
  const session = one.sessionId ?? one.cwd
  const folder = `${config}/projects/${one.cwd.replace(/[^a-zA-Z0-9]/g, '-')}`
  const main = `${folder}/${one.sessionId}.jsonl`
  const agents = `${folder}/${one.sessionId}/subagents`
  const own = await $.fs.stat(main).catch(() => undefined)
  const mine = own
    ? await follow($, session, main, own.size).catch(() => undefined)
    : undefined
  const entries = isWorking ? await $.fs.list(agents).catch(() => []) : []
  // After `/bg` a subagent's transcript can be a link into the session it
  // started in, and a listing does not say how fresh a link's file is.
  const transcripts = await Promise.all(
    entries
      .filter(entry => entry.name.endsWith('.jsonl') && (entry.kind === 'file' || entry.isLink))
      .map(async entry => {
        if (!entry.isLink) return entry
        const real = await $.fs.stat(`${agents}/${entry.name}`).catch(() => undefined)

        return { ...entry, size: real?.size ?? 0, mtimeMs: real?.mtimeMs ?? 0 }
      }),
  )
  transcripts.sort((a, b) => b.mtimeMs - a.mtimeMs)
  const reads = await Promise.all(
    transcripts
      .filter((entry, at) => at === 0 || now - entry.mtimeMs < ACTIVE_AGENT_MS)
      .slice(0, MAX_AGENTS)
      .map(entry =>
        follow($, session, `${agents}/${entry.name}`, entry.size).catch(() => undefined),
      ),
  )
  const latest = transcripts[0]

  if (latest && latest.mtimeMs >= (own?.mtimeMs ?? 0)) {
    const meta = await $.fs
      .read(`${agents}/${latest.name.replace(/\.jsonl$/, '.meta.json')}`)
      .then(text => JSON.parse(text))
      .catch(() => undefined)

    return {
      task: typeof meta?.description === 'string' ? oneLine(meta.description) : null,
      step: reads[0]?.step ?? null,
      at: latest.mtimeMs,
      repliedAt: reads[0]?.repliedAt ?? 0,
      context: reads[0]?.context ?? null,
    }
  }

  return {
    task: null,
    step: mine?.step ?? null,
    at: own?.mtimeMs ?? 0,
    repliedAt: mine?.repliedAt ?? 0,
    context: mine?.context ?? null,
  }
}

/** The state of a session's repository; null outside one. */
async function gitOf($: EngineInterface, cwd: string, now: number): Promise<Git | null> {
  const known = gits.get(cwd)
  if (known && now - known.at < GIT_MS) return known.git

  // No optional locks: a look must never get in the way of an agent's commit.
  const ask = async (...args: string[]) => {
    const ran = await $.process.run(['git', '--no-optional-locks', '-C', cwd, ...args], {
      timeoutMs: 10_000,
    })
    if (ran.exitCode !== 0) throw new Error(ran.stderr)

    return ran.stdout.split('\n').filter(Boolean)
  }

  const git = await Promise.all([
    ask('status', '--porcelain=v2', '--branch'),
    ask('remote'),
    ask('rev-parse', '--path-format=absolute', '--git-dir', '--git-common-dir'),
  ])
    .then(([status, remotes, folders]): Git => {
      const head = status.find(line => line.startsWith('# branch.head '))

      return {
        branch: head?.slice('# branch.head '.length) ?? '(unknown)',
        changed: status.filter(line => !line.startsWith('#')).length,
        hasRemote: remotes.length > 0,
        isWorktree: folders[0] !== folders[1],
      }
    })
    .catch(() => null)
  gits.set(cwd, { at: now, git })

  return git
}

/** The saved summary of a background session: its question, or its result. */
/** What Claude Code itself says the agent is at; it keeps this up to date. */
async function summaryOf($: EngineInterface, config: string, one: Listed, group: Group) {
  if (!one.id) return null
  const saved = await $.fs
    .read(`${config}/jobs/${one.id}/state.json`)
    .then(text => JSON.parse(text))
    .catch(() => undefined)
  const text = group === 'needs' ? (saved?.needs ?? saved?.detail) : saved?.detail

  // In brackets is a remark of its own, such as "(idle — send a prompt to start)".
  return typeof text === 'string' && text.trim() && !text.startsWith('(')
    ? oneLine(text).slice(0, 300)
    : null
}

type Use = { resource: string; isWaiting: boolean }
type Status = { progress: Progress | null; uses: Use[] }

/**
 * What a session tells of itself in ~/.agents/status/<session id>.json, a file
 * any skill may have it write. Every field is optional, and none is trusted.
 */
async function statusOf(
  $: EngineInterface,
  home: string,
  one: Listed,
  now: number,
): Promise<Status> {
  const said = await $.fs
    .read(`${home}/.agents/status/${one.sessionId}.json`)
    .then(text => JSON.parse(text))
    .catch(() => undefined)
  const age = now - (Date.parse(said?.updatedAt) || 0)
  if (age > 24 * HOUR_MS) return { progress: null, uses: [] }
  const { done, total, unit } = said.progress ?? {}
  const isCounted =
    Number.isFinite(done) && Number.isFinite(total) && total > 0 && done >= 0 && done <= total

  return {
    progress: isCounted
      ? { done, total, unit: typeof unit === 'string' ? oneLine(unit).slice(0, 20) : '' }
      : null,
    uses: (Array.isArray(said.uses) && age < HOUR_MS ? said.uses : [])
      .filter((use: any) => typeof use?.resource === 'string' && use.resource.trim())
      .slice(0, 5)
      .map((use: any) => ({
        resource: oneLine(use.resource).slice(0, 40),
        isWaiting: use.state === 'waiting',
      })),
  }
}

const told = new Map<string, Use[]>()

const sharedOf = (list: Row[], now: number): Shared[] => {
  const found = new Map<string, Shared['users']>()
  const add = (resource: string, user: Shared['users'][number]) =>
    found.set(resource, [...(found.get(resource) ?? []), user])

  for (const row of list) {
    const uses = told.get(row.key) ?? []
    for (const use of uses) {
      add(use.resource, { name: row.name, isWaiting: use.isWaiting, since: 'now' })
    }
    for (const [resource, at] of touched.get(row.key) ?? []) {
      const isTold = uses.some(use => use.resource.toLowerCase() === resource.toLowerCase())
      if (isTold || now - at > SHARED_MS) continue
      add(resource, {
        name: row.name,
        isWaiting: false,
        since: now - at < 2 * 60_000 ? 'now' : `${spanOf(now - at)} ago`,
      })
    }
  }

  return [...found]
    .map(([resource, users]) => ({ resource, users }))
    .sort((a, b) => a.resource.localeCompare(b.resource))
}

async function rowOf(
  $: EngineInterface,
  places: { home: string; config: string; own: string },
  one: Listed,
  now: number,
  reviewed: Record<string, number>,
): Promise<Row> {
  const { home, config, own } = places
  const key = keyOf(one)
  const isSelf = one.sessionId === own
  const status = await statusOf($, home, one, now)
  told.set(key, status.uses)
  const base = groupOf(one)
  const isBackground = one.kind === 'background'
  const did = await activityOf($, config, one, base === 'working', now)
  const isUnseen = (did.repliedAt || did.at) > (reviewed[key] ?? 0)
  // Without a reply yet a session is listed as blocked, and it is ready: one just
  // started, or one `/bg` moved, whose replies stay in the record it left.
  const isIdle = base === 'needs' && one.status !== 'waiting' && did.repliedAt === 0
  const group = isIdle
    ? 'ready'
    : base === 'ready' && isBackground && one.state === 'done' && isUnseen && !isSelf
      ? 'finished'
      : base
  const quiet = did.at > 0 ? Math.floor((now - did.at) / 60_000) : 0
  const summary = await summaryOf($, config, one, group)
  const isNew = isIdle && summary === null

  return {
    key,
    id: isBackground ? (one.id ?? null) : null,
    name: isNew && (!one.name || one.name === one.id) ? 'New chat' : (one.name ?? baseName(one.cwd)),
    cwd: one.cwd,
    // An agent in a worktree still works on the project around it.
    folder: baseName(one.cwd.replace(/\/\.claude\/worktrees\/.*$/, '')),
    group,
    waitingFor: one.status === 'waiting' ? (one.waitingFor ?? 'input needed') : null,
    summary: isNew ? 'New, nothing asked yet' : (summary ?? did.task ?? did.step),
    quietMinutes: group === 'working' && quiet >= QUIET_AFTER_MINUTES ? quiet : null,
    git: await gitOf($, one.cwd, now),
    context: did.context,
    share: null,
    isSelf,
    progress: status.progress,
  }
}

/** Each row's share of what all of them used in the last hour. */
const withShares = (list: Row[], now: number): Row[] => {
  const sums = list.map(row => {
    const requests = used.get(row.key)
    let sum = 0
    for (const [id, one] of requests ?? []) {
      if (now - one.at > HOUR_MS) requests?.delete(id)
      else sum += one.weight
    }

    return sum
  })
  const total = sums.reduce((a, b) => a + b, 0)

  return list.map((row, at) => ({
    ...row,
    share: total > 0 && sums[at] ? Math.round((sums[at] / total) * 100) : null,
  }))
}

const PLAN_LABELS: Record<string, string> = { five_hour: '5h', seven_day: 'week' }

async function readPlan($: EngineInterface, now: number) {
  const usage = await $.session.usage().catch(() => undefined)
  const percent = usage?.context?.percent ?? null
  if ((await read($, context)) !== percent) await update($, context, () => percent)
  const windows: PlanWindow[] = []

  for (const one of usage?.rateLimits ?? []) {
    const label = PLAN_LABELS[one.kind]
    const left = one.resetsAt ? Date.parse(one.resetsAt) - now : null
    // A window that has reset since says nothing true any more.
    if (!label || (left !== null && left <= 0)) continue
    windows.push({
      label,
      percent: Math.round(one.percentUsed),
      resetsIn: left === null ? null : spanOf(left),
    })
  }

  const before = await read($, plan)
  if (JSON.stringify(before) !== JSON.stringify(windows)) await update($, plan, () => windows)
}

async function reviewedOf($: EngineInterface) {
  return ((await $.store.get('reviewed').catch(() => undefined)) ?? {}) as Record<string, number>
}

export async function markReviewed($: EngineInterface, key: string, now: number) {
  const before = await reviewedOf($)
  const kept = Object.entries(before).filter(([, at]) => now - at < 30 * 24 * HOUR_MS)
  await $.store.set('reviewed', { ...Object.fromEntries(kept), [key]: now })
}

export async function poll($: EngineInterface, isWatched = true) {
  if (isPolling) return
  isPolling = true

  try {
    const ran = await $.process.run(['claude', 'agents', '--json', '--all'], {
      timeoutMs: 15_000,
    })
    if (ran.exitCode !== 0) throw new Error(ran.stderr || 'claude agents failed')

    const own = await $.session.id()
    const now = await $.clock.now()
    const home = (await $.env.get('HOME')) ?? ''
    const config = (await $.env.get('CLAUDE_CONFIG_DIR')) ?? `${home}/.claude`
    const listed = onePerSession(JSON.parse(ran.stdout))
    const reviewed = await reviewedOf($)
    const made = await Promise.all(
      listed.map(one => rowOf($, { home, config, own }, one, now, reviewed)),
    )
    const fresh = withShares(made, now)
    await readPlan($, now)
    const things = sharedOf(fresh, now)
    if (JSON.stringify(await read($, shared)) !== JSON.stringify(things)) {
      await update($, shared, () => things)
    }
    // What ends while the person is in the chat has been seen.
    const self = fresh.find(row => row.isSelf)
    if (isWatched && self?.group === 'ready') await markReviewed($, self.key, now)
    await update($, note, text => (text?.startsWith(NO_REFRESH) ? null : text))
    fresh.sort((a, b) => a.name.localeCompare(b.name))

    const before = await read($, rows)
    if (JSON.stringify(before) === JSON.stringify(fresh)) return

    await update($, rows, () => fresh)

    // An alert that is over may move again the next time it comes.
    const isAlert = (key: string) =>
      fresh.some(row => row.key === key && ALERTS[row.group] !== undefined)
    await update($, calm, list => list.filter(isAlert))
    await update($, flashed, list => list.filter(isAlert))

    for (const row of fresh) {
      const was = before?.find(one => one.key === row.key)
      const alert = ALERTS[row.group]
      if (!was || was.group === row.group || !alert || row.isSelf) continue
      if (row.group === 'finished') await update($, flashed, list => [...list, row.key])
      $.ui.toast(`${row.name} ${alert}`)
    }
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error)
    await update($, note, () => `${NO_REFRESH}: ${oneLine(reason).slice(0, 120)}`)
  } finally {
    isPolling = false
  }
}
