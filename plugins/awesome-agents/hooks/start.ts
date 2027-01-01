import { baseName, oneLine } from './sessions'
import type { EngineInterface } from 'claude-code'

const MODEL = 'haiku'
const MAX_PROJECTS = 300
const MAX_AGENTS = 12

/** The folders given that exist, then the git projects in them and beside them. */
const LIST = `
for d in "$@"; do [ -d "$d" ] && printf '%s\\n' "$d"; done
for d in "$@"; do
  for g in "$d"/*/.git "$(dirname "$d")"/*/.git; do
    [ -e "$g" ] && printf '%s\\n' "\${g%/.git}"
  done
done
exit 0`

/** Every folder Claude Code was used in, and the projects around those. */
async function projectsOf($: EngineInterface, home: string): Promise<string[]> {
  const config = (await $.env.get('CLAUDE_CONFIG_DIR')) ?? home
  const known = await $.fs
    .read(`${config}/.claude.json`)
    .then(text => Object.keys(JSON.parse(text).projects ?? {}))
    .catch(() => [] as string[])
  const isProject = (path: string) =>
    path !== home && !/^\/(private|tmp|var)\/|\/\.claude\//.test(path)
  const ran = await $.process.run(['sh', '-c', LIST, 'sh', ...known.filter(isProject)], {
    timeoutMs: 15_000,
  })

  return [...new Set(ran.stdout.split('\n').filter(path => path && isProject(path)))]
    .sort()
    .slice(0, MAX_PROJECTS)
}

/** One agent to start: always one folder, and a task only if there is one. */
type Planned = { folder: string | null; newFolder: string; name: string; task: string }

const SCHEMA = {
  type: 'object',
  properties: {
    agents: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          project: { type: 'string' },
          folder: { type: 'integer' },
          newFolder: { type: 'string' },
          name: { type: 'string' },
          task: { type: 'string' },
        },
        required: ['project', 'folder', 'newFolder', 'name', 'task'],
        additionalProperties: false,
      },
    },
    couldBe: { type: 'array', items: { type: 'integer' } },
  },
  required: ['agents', 'couldBe'],
  additionalProperties: false,
}

async function planAgents(
  $: EngineInterface,
  projects: string[],
  current: string,
  request: string,
): Promise<{ agents: Planned[]; couldBe: string[] }> {
  const reply = await $.model.complete({
    model: MODEL,
    schema: SCHEMA,
    timeoutMs: 45_000,
    prompt: `Turn the person's request into coding agents to start, one entry for each agent.
Folders:
${projects.map((path, at) => `${at + 1}. ${path}`).join('\n')}
The person is now in: ${current}
Request: ${request}
Rules:
- agents: as many as the request asks for. One, when it gives no number and no list. Never split one piece of work yourself.
- project: the project this agent is for, exactly as the request writes it. "" when it names none.
- folder: the number of the folder the agent works in. Use only the list. If the request names no project, use the current folder. If two or more folders fit equally well, or the named project is not in the list, don't guess: folder 0, and put the numbers that could fit in couldBe.
- newFolder: "" nearly always. Only when the request asks for a new folder, or for several new apps or projects, give each its own short lowercase-with-hyphens name. It is made inside folder.
- name: 2 to 4 plain lowercase words for the work, without the project. "" when there is no task.
- task: the work of this one agent, complete, in the person's own words, without the part about starting agents or about folders. "" when the request gives no work, such as "2 agents in my-shop".
Answer with JSON only: {"agents": [{"project": string, "folder": number, "newFolder": string, "name": string, "task": string}], "couldBe": number[]}`,
  })
  const said = reply.isAnswered
    ? await Promise.resolve(reply.text)
        .then(text => JSON.parse(/\{[\s\S]*\}/.exec(text)?.[0] ?? ''))
        .catch(() => undefined)
    : undefined
  const at = (number: unknown) => projects[Number(number) - 1] ?? null
  const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
  // A folder with exactly the name given is the one meant, never a longer name.
  const named = (project: string, guess: string | null) => {
    const exact = projects.filter(path => baseName(path).toLowerCase() === project.toLowerCase())

    return exact.length === 1 ? (exact[0] ?? null) : guess
  }
  const agents = (Array.isArray(said?.agents) ? said.agents : []).map(
    (one: Record<string, unknown>): Planned => ({
      folder: named(text(one.project), at(one.folder)),
      // A plain name only: it can't lead out of the folder it is made in.
      newFolder: /^[a-z0-9][\w-]{0,59}$/i.test(text(one.newFolder)) ? text(one.newFolder) : '',
      name: oneLine(text(one.name)).slice(0, 40),
      task: text(one.task),
    }),
  )
  const [only] = agents
  // No answer: one agent with the request as it was typed.
  if (!only) agents.push({ folder: null, newFolder: '', name: '', task: request })
  // For one agent the exact words are better than a retelling, unless they are
  // about starting it: an agent told that would start another.
  else if (agents.length === 1 && only.task && !only.newFolder && !/\bagents?\b/i.test(request)) {
    only.task = request
  }

  return {
    agents,
    couldBe: (Array.isArray(said?.couldBe) ? said.couldBe : [])
      .map(at)
      .filter((path: string | null): path is string => path !== null),
  }
}

/** Short names, longer only where two folders share one. */
const labelsOf = (paths: string[]) =>
  new Map(
    paths.map(path => {
      const isShared = paths.some(other => other !== path && baseName(other) === baseName(path))

      return [isShared ? path.split('/').slice(-3).join('/') : baseName(path), path]
    }),
  )

async function askFolder(
  $: EngineInterface,
  projects: string[],
  couldBe: string[],
  current: string,
  home: string,
): Promise<string | null> {
  const offered = labelsOf([...new Set([...couldBe.slice(0, 3), current])])
  const labels = [...offered.keys()]
  const answer = await $.ui
    .ask(
      couldBe.length > 1 ? 'Which project is this for?' : "I can't find that project. Where should it work?",
      { header: 'Project', options: labels.length > 1 ? labels : [...labels, 'Cancel'] },
    )
    .catch(() => 'Cancel')
  const typed = answer.trim().replace(/^~(?=\/|$)/, home)
  const found =
    offered.get(typed) ??
    projects.find(path => path === typed || baseName(path).toLowerCase() === typed.toLowerCase())
  if (found) return found

  // A folder typed in full works too, listed or not.
  const isFolder = typed.startsWith('/') && (await $.fs.exists(typed).catch(() => false))

  return isFolder ? typed : null
}

const START = 'Start them'

/** One agent ready to start. */
type Ready = { folder: string; isNew: boolean; name: string; task: string }

/** `folder: task`, and a number where there is no task or the name is taken. */
function nameAgents(agents: Omit<Ready, 'name'>[], short: string[], taken: readonly string[]): Ready[] {
  const used = new Set(taken.map(name => name.toLowerCase()))

  return agents.map((agent, at) => {
    const words = short[at] || oneLine(agent.task).split(' ').slice(0, 4).join(' ').slice(0, 40)
    const base = `${baseName(agent.folder)}: ${words || 'agent'}`
    let name = words ? base : `${base} 1`
    for (let next = 2; used.has(name.toLowerCase()); next += 1) name = `${base} ${next}`
    used.add(name.toLowerCase())

    return { ...agent, name }
  })
}

/** Folders in which several of these agents would work on the very same files. */
async function sharedFolders($: EngineInterface, agents: readonly Ready[]) {
  const folders = agents.map(agent => agent.folder)
  const several = [...new Set(folders.filter((path, at) => folders.indexOf(path) !== at))]
  const found: string[] = []
  for (const folder of several) {
    const isNew = agents.some(agent => agent.folder === folder && agent.isNew)
    const ran = isNew
      ? undefined
      : await $.process
          .run(['git', '-C', folder, 'rev-parse', '--git-dir'], { timeoutMs: 5000 })
          .catch(() => undefined)
    if (ran?.exitCode !== 0) found.push(baseName(folder))
  }

  return found
}

/** Starts one agent: null when it runs, else the reason it doesn't. */
async function startOne($: EngineInterface, agent: Ready): Promise<string | null> {
  const failed = (error: unknown) => ({ exitCode: 1, stdout: '', stderr: String(error) })
  if (agent.isNew) {
    const made = await $.process.run(['mkdir', '-p', agent.folder], { timeoutMs: 5000 }).catch(failed)
    if (made.exitCode !== 0) return oneLine(made.stderr).slice(0, 300)
  }

  const argv = ['claude', '--bg', '-n', agent.name, ...(agent.task ? ['--', agent.task] : [])]
  const ran = await $.process.run(argv, { cwd: agent.folder, timeoutMs: 30_000 }).catch(failed)
  if (ran.exitCode === 0) return null

  const reason = oneLine(ran.stderr || ran.stdout).slice(0, 300) || 'no reason given'
  if (!/not trusted/i.test(reason)) return reason

  // Trusting a folder is the person's to do: with the terminal in hand Claude Code
  // asks them itself. A chat in the background has no terminal to give.
  const again = await $.process.run(argv, { cwd: agent.folder, terminal: true }).catch(() => undefined)
  if (!again) {
    return `Claude Code needs you to trust this folder first, once. In a terminal: cd '${agent.folder}' && claude`
  }

  // A no ends as well as a yes does: only the list tells.
  const list = await $.process
    .run(['claude', 'agents', '--json', '--all'], { timeoutMs: 15_000 })
    .then(listed => JSON.parse(listed.stdout) as { name?: string }[])
    .catch(() => [])

  return list.some(one => one.name === agent.name) ? null : 'The folder is not trusted.'
}

/** Starts the background agents that the request asks for, each in its folder. */
export async function startAgents(
  $: EngineInterface,
  typed: string,
  taken: readonly string[],
): Promise<string> {
  const request = typed.trim()
  if (!request) {
    return 'Say what to start and where, for example:\n  /awesome-agents-new fix the login in my-shop\n  /awesome-agents-new 2 agents in my-shop'
  }

  const home = (await $.env.get('HOME')) ?? ''
  const short = (path: string) => (home && path.startsWith(home) ? `~${path.slice(home.length)}` : path)
  const current = (await $.session.cwd()).replace(/\/\.claude\/worktrees\/.*$/, '')
  const projects = await projectsOf($, home)
  if (current !== home && !projects.includes(current)) projects.push(current)

  const plan = await planAgents($, projects, current, request)
  if (plan.agents.length > MAX_AGENTS) {
    return `Nothing started: that is ${plan.agents.length} agents, and ${MAX_AGENTS} at once is the most.`
  }

  const isUnclear = plan.agents.some(agent => !agent.folder)
  const picked = isUnclear ? await askFolder($, projects, plan.couldBe, current, home) : null
  if (isUnclear && !picked) return 'Nothing started: no project was picked.'

  const places: Omit<Ready, 'name'>[] = []
  for (const { folder, newFolder, task } of plan.agents) {
    const around = folder ?? picked ?? current
    const path = newFolder ? `${around}/${newFolder}` : around
    const isNew = newFolder !== '' && !(await $.fs.exists(path).catch(() => false))
    places.push({ folder: path, isNew, task })
  }
  const agents = nameAgents(places, plan.agents.map(agent => agent.name), taken)

  if (agents.length > 1) {
    const list = agents.map(
      agent => `• ${agent.name}, in ${short(agent.folder)}${agent.isNew ? ' (new folder)' : ''}${agent.task ? '' : ', waits for you'}`,
    )
    const same = await sharedFolders($, agents)
    const risk = same.length > 0 ? `\n${same.join(', ')} has no git, so they will edit the same files.` : ''
    const answer = await $.ui
      .ask(`Start these ${agents.length} agents?\n${list.join('\n')}${risk}`, {
        header: 'Agents',
        options: [START, 'Cancel'],
      })
      .catch(() => '')
    if (answer !== START) return 'Nothing started.'
  }

  // One after another: a folder that several share is asked about once.
  const lines: string[] = []
  for (const agent of agents) {
    const reason = await startOne($, agent)
    lines.push(
      reason === null
        ? `Started ${agent.name}, in ${short(agent.folder)}`
        : `Not started: ${agent.name}. ${reason}`,
    )
  }

  return lines.join('\n')
}
