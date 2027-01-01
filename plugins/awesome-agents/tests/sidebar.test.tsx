import { expect, mock, test } from 'claude-code/testing'

const PANE = {
  plugin: 'awesome-agents',
  component: 'Pane',
  requestId: 'awesome-agents',
  surface: 'terminal',
  props: {
    title: 'Agents',
    isFocused: false,
    bodyColumns: 44,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 40 },
    view: {},
  },
} as const

const NOW = 1_000_000_000
const PROJECT = '/home/me/.claude/projects/-w-pay'

const PAY = {
  sessionId: 'pay-1',
  id: 'aaaa1111',
  name: 'pay',
  cwd: '/w/pay',
  kind: 'background',
  // What `/bg` leaves behind while a subagent works.
  state: 'blocked',
  status: 'busy',
}
const DONE = { ...PAY, sessionId: 'done-1', id: 'bbbb2222', name: 'old', state: 'done', status: 'idle' }
const ASKS = { ...PAY, sessionId: 'asks-1', id: 'cccc3333', name: 'asks', status: 'waiting', waitingFor: 'permission prompt' }
const OTHER = { sessionId: 'term-1', name: 'term', cwd: '/w/term', kind: 'interactive', status: 'busy' }
const SELF = { sessionId: 'self', name: 'manager', cwd: '/w', kind: 'interactive', status: 'busy' }

const line = (description: string, id: string, read = 1000) =>
  JSON.stringify({
    type: 'assistant',
    timestamp: new Date(NOW - 30_000).toISOString(),
    message: {
      id,
      content: [{ type: 'tool_use', name: 'Bash', input: { description } }],
      usage: { input_tokens: 0, cache_read_input_tokens: read, output_tokens: 0 },
    },
  })

const world = (on: any, sessions: { now: object[] }, ends: { code: number; stderr: string } = { code: 0, stderr: '' }, job?: string, own = 'self') => {
  const ran: { argv: string[]; terminal: boolean }[] = []
  const sent: { to: unknown; text: string }[] = []
  const toasts: string[] = []
  const clock = mock.clock(on, { now: NOW })
  const wrote: { path: string; data: unknown }[] = []
  mock.env(on, { HOME: '/home/me', ...(job ? { CLAUDE_JOB_DIR: `/home/me/.claude/jobs/${job}` } : {}) })
  on('fs.write', (_: unknown, e: any) => {
    wrote.push({ path: e.path, data: e.text ?? e.content ?? e.contents ?? Object.keys(e).join() })
    return { value: undefined }
  })
  mock.store(on)
  on('session.usage', () => ({
    value: {
      startedAt: 0,
      context: { window: 200000, percent: 42 },
      rateLimits: [
        { kind: 'five_hour', percentUsed: 82.4, resetsAt: new Date(NOW + 80 * 60_000).toISOString() },
        { kind: 'seven_day', percentUsed: 41, resetsAt: new Date(NOW - 1000).toISOString() },
      ],
    },
  }))
  on('command.register', () => ({ value: { command: 'awesome-agents' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('ui.toast', (_: unknown, e: any) => {
    toasts.push(JSON.stringify(e))
    return { value: undefined }
  })
  on('session.start', (_: unknown, e: any) => ({ cwd: e.cwd }))
  on('session.id', () => ({ value: own }))
  on('session.send', (_: unknown, e: any) => {
    sent.push({ to: e.to, text: e.text })
    return { isDelivered: true }
  })
  on('process.run', (_: unknown, e: any) => {
    const answer = (stdout: string, exitCode = 0, stderr = '') => ({
      value: { exitCode, stdout, stderr, isStdoutTruncated: false, isStderrTruncated: false },
    })
    if (e.argv[0] === 'git') {
      if (!e.argv.includes('/w/pay')) return answer('', 128, 'not a git repository')
      if (e.argv.includes('status')) return answer('# branch.oid 1\n# branch.head main\n1 .M a\n? b\n')
      return answer(e.argv.includes('remote') ? '' : '/w/main/.git/worktrees/pay\n/w/main/.git\n')
    }
    if (e.argv[1] === 'agents') return answer(JSON.stringify(sessions.now))
    ran.push({ argv: [...e.argv], terminal: (e.init?.terminal ?? e.terminal) === true })
    if (e.argv[1] === '--bg') return answer('backgrounded · dddd4444 · new\n')
    return answer('', ends.code, ends.stderr)
  })
  on('fs.stat', (_: unknown, e: any) => ({
    value: {
      kind: 'file',
      size: 10,
      mtimeMs: e.path.endsWith('agent-x.jsonl') ? NOW - 1000 : NOW - 60_000,
      isLink: false,
      version: 1,
    },
  }))
  on('fs.list', (_: unknown, e: any) => ({
    value:
      e.path === `${PROJECT}/pay-1/subagents`
        ? [
            { name: 'agent-old.jsonl', kind: 'file', size: 99, mtimeMs: NOW - 9000, isLink: false },
            // The one at work, carried over by `/bg` as a link.
            { name: 'agent-x.jsonl', kind: 'other', size: 0, mtimeMs: 0, isLink: true },
          ]
        : e.path.endsWith('/desks')
          ? [{ name: '77', kind: 'file', size: 8, mtimeMs: NOW, isLink: false }]
          : [],
  }))
  on('fs.read', (_: unknown, e: any) => ({
    value: e.path.endsWith('/desks/77')
      ? 'aaaa1111\nterm-1\n'
      : e.path.includes('/.agents/status/')
      ? e.path.includes('pay-1')
        ? JSON.stringify({
            updatedAt: new Date(NOW).toISOString(),
            progress: { done: 47, total: 96, unit: 'phases' },
            uses: [{ resource: 'Android emulator', state: 'waiting' }],
          })
        : 'not json'
      : e.path.endsWith('/new-1.jsonl')
      ? ''
      : e.path.endsWith('.meta.json')
      ? JSON.stringify({ description: e.path.includes('agent-x') ? 'Deliver phase 91' : 'Old phase' })
      : e.path.endsWith('state.json')
        ? JSON.stringify({
            needs: 'send a prompt to start',
            detail: e.path.includes('eeee5555')
              ? '(idle — send a prompt to start)'
              : 'All phases delivered',
          })
        : e.path.includes('/subagents/')
          ? `cut short"}\n${line('Run the payroll tests', 'm1', 285_000)}\n${line('Run the payroll tests', 'm1', 285_000)}\n`
          : `${line('Read the plan', 'm2', 95_000)}\n`,
  }))

  return { ran, sent, toasts, clock, wrote }
}

/** A world in which `/awesome-agents-new` finds /w/pay and /w/shop, and the model says `said`. */
const starting = (on: any, said: object, answer?: string, isUntrusted = false, isDeclined = false) => {
  const ran: { argv: string[]; cwd?: string; terminal?: true }[] = []
  const questions: string[] = []
  const asked: string[][] = []
  mock.env(on, { HOME: '/home/me' })
  on('session.cwd', () => ({ value: '/w' }))
  on('ui.status', () => ({ value: undefined }))
  on('fs.exists', () => ({ value: false }))
  on('fs.read', () => ({ value: JSON.stringify({ projects: { '/w/pay': {}, '/home/me': {} } }) }))
  on('model.complete', () => ({
    value: { isAnswered: true, text: JSON.stringify(said), usage: {}, model: 'haiku' },
  }))
  on('tool.call', { tool: 'AskUserQuestion' }, (_: unknown, e: any) => {
    const [question] = e.questions ?? e.input.questions
    questions.push(question.question)
    asked.push(question.options.map((one: any) => one.label))
    if (!answer) return { deny: 'dismissed' }
    return { result: { questions: [question], answers: { [question.question]: answer } } }
  })
  on('process.run', (_: unknown, e: any) => {
    const isList = e.argv[0] === 'sh'
    const isGit = e.argv[0] === 'git'
    const hasTerminal = (e.init?.terminal ?? e.terminal) === true
    const cwd = e.init?.cwd ?? e.cwd
    if (!isList && !isGit && e.argv[1] !== 'agents') {
      ran.push({ argv: [...e.argv], ...(cwd ? { cwd } : {}), ...(hasTerminal ? { terminal: true } : {}) })
    }
    const isRefused = isUntrusted && e.argv[1] === '--bg' && !hasTerminal
    return {
      value: {
        exitCode: isGit || isRefused ? 1 : 0,
        stdout: isList
          ? '/w/pay\n/w/shop\n/w/shop-old\n/home/me\n'
          : e.argv[1] === 'agents'
            ? JSON.stringify(isDeclined ? [] : ran.map(run => ({ name: run.argv[3] })))
            : 'ok',
        stderr: isRefused ? 'Workspace not trusted. Run `claude` once' : '',
        isStdoutTruncated: false,
        isStderrTruncated: false,
      },
    }
  })

  return { ran, asked, questions }
}

const start = async ($: any, clock: { settle: () => Promise<void> }) => {
  await $.session.start({ cwd: '/w', surface: 'terminal', isInteractive: true })
  await clock.settle()
}

test('every agent shows the summary that Claude Code keeps of it', async ($, on) => {
  const { clock } = world(on, { now: [PAY, DONE, ASKS, OTHER, SELF] })
  await start($, clock)
  const ui = await $.ui.mount(PANE)

  expect(await ui.findAll({ type: 'Text', text: /All phases delivered/ })).toHaveLength(2)
  // No summary is kept of a chat in a terminal of its own: its latest step stands in.
  expect(await ui.find({ type: 'Text', text: /Read the plan/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /^ Working $/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /^ Needs you $/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /^◂ open$/ })).toBeDefined()
  await ui.unmount()
})

test('a press opens the session in this terminal', async ($, on) => {
  const { clock, ran } = world(on, { now: [PAY, SELF] })
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  await ui.press({ key: 'row:self' })
  expect(ran).toEqual([])
  await ui.press({ key: 'row:pay-1' })
  await clock.settle()
  expect(ran).toEqual([{ argv: ['sh', expect.stringMatching(/\/scripts\/switch$/), 'aaaa1111', 'self'], terminal: true }])
  await ui.unmount()
})

test('on a desk a press asks the desk to switch', async ($, on) => {
  const { clock, ran, wrote } = world(on, { now: [PAY, DONE] }, undefined, 'aaaa1111')
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  await ui.press({ key: 'row:done-1' })
  await clock.settle()
  expect(wrote).toEqual([{ path: '/home/me/.claude/awesome-agents/desks/77.to', data: 'bbbb2222' }])
  expect(ran).toEqual([])
  await ui.unmount()
})

test('opened from a chat, a press on that chat goes back to it', async ($, on) => {
  const { clock, wrote } = world(on, { now: [PAY, OTHER] }, undefined, 'aaaa1111')
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  await ui.press({ key: 'row:term-1' })
  await clock.settle()
  expect(wrote.at(-1)).toEqual({ path: '/home/me/.claude/awesome-agents/desks/77.to', data: 'back' })
  await ui.unmount()
})

const NEW = { command: 'awesome-agents-new', origin: { kind: 'composer' } }

const one = (folder: number, more: object = {}) => ({ folder, newFolder: '', name: '', task: '', ...more })

test('new starts the agent in the project picked, with a name and the exact words', async ($, on) => {
  const { ran, asked } = starting(on, { agents: [one(2, { name: 'fix login', task: 'fix it' })], couldBe: [] })
  const { text } = await $.command.run({ ...NEW, args: '--fix the login in shop' } as any)
  expect(text).toBe('Started shop: fix login, in /w/shop')
  expect(asked).toEqual([])
  expect(ran).toEqual([
    { argv: ['claude', '--bg', '-n', 'shop: fix login', '--', '--fix the login in shop'], cwd: '/w/shop' },
  ])
})

test('an agent is not told to start an agent', async ($, on) => {
  const { ran } = starting(on, { agents: [one(2, { name: 'fix login', task: 'fix the login' })], couldBe: [] })
  await $.command.run({ ...NEW, args: 'an agent in shop to fix the login' } as any)
  expect(ran[0]?.argv.at(-1)).toBe('fix the login')
})

test('several agents in one folder wait for a yes, and need no task', async ($, on) => {
  const { ran, questions } = starting(on, { agents: [one(1), one(1)], couldBe: [] }, 'Start them')
  await $.command.run({ ...NEW, args: '2 agents in pay' } as any)
  expect(questions[0]).toContain('Start these 2 agents?')
  expect(questions[0]).toContain('pay has no git')
  expect(ran.filter(run => run.argv[0] === 'claude')).toEqual([
    { argv: ['claude', '--bg', '-n', 'pay: agent 1'], cwd: '/w/pay' },
    { argv: ['claude', '--bg', '-n', 'pay: agent 2'], cwd: '/w/pay' },
  ])
})

test('each new app gets its own new folder, and none is made without a yes', async ($, on) => {
  const apps = ['todo', '../escape'].map(newFolder => one(2, { newFolder, name: 'build app', task: 'build it' }))
  const no = starting(on, { agents: apps, couldBe: [] }, 'Cancel')
  const { text } = await $.command.run({ ...NEW, args: 'create 2 apps in shop' } as any)
  expect(text).toBe('Nothing started.')
  expect(no.questions[0]).toContain('todo: build app, in /w/shop/todo (new folder)')
  // A name that leads elsewhere is dropped.
  expect(no.questions[0]).not.toContain('escape')
  expect(no.ran).toEqual([])
})

test('new folders are made before their agents start', async ($, on) => {
  const apps = ['todo', 'notes'].map(newFolder => one(2, { newFolder, name: 'build app', task: 'build it' }))
  const { ran } = starting(on, { agents: apps, couldBe: [] }, 'Start them')
  await $.command.run({ ...NEW, args: 'create 2 apps in shop' } as any)
  expect(ran.map(run => `${run.argv[0]} ${run.cwd ?? run.argv.at(-1)}`)).toEqual([
    'mkdir /w/shop/todo',
    'claude /w/shop/todo',
    'mkdir /w/shop/notes',
    'claude /w/shop/notes',
  ])
})

test('a folder not trusted yet is asked about in the terminal, by Claude Code', async ($, on) => {
  const { ran } = starting(on, { agents: [one(2, { task: 'x' })], couldBe: [] }, undefined, true)
  const { text } = await $.command.run({ ...NEW, args: 'fix it' } as any)
  expect(ran.map(run => run.terminal === true)).toEqual([false, true])
  expect(text).toMatch(/^Started/)
})

test('a no to trust is not a start', async ($, on) => {
  starting(on, { agents: [one(2, { task: 'x' })], couldBe: [] }, undefined, true, true)
  const { text } = await $.command.run({ ...NEW, args: 'fix it' } as any)
  expect(text).toMatch(/^Not started: .*not trusted/)
})

test('the exact name wins over a longer one, whatever the model picked', async ($, on) => {
  const { ran } = starting(on, { agents: [one(3, { project: 'Shop', task: 'x' })], couldBe: [] })
  await $.command.run({ ...NEW, args: 'fix it in Shop' } as any)
  expect(ran[0]?.cwd).toBe('/w/shop')
})

test('new asks when two projects fit, and starts nothing when dismissed', async ($, on) => {
  const { ran, asked } = starting(on, { agents: [one(0, { name: 'docs', task: 'x' })], couldBe: [1, 2] })
  const { text } = await $.command.run({ ...NEW, args: 'update the docs' } as any)
  expect(asked[0]).toEqual(['pay', 'shop', 'w'])
  expect(text).toMatch(/^Nothing started/)
  expect(ran).toEqual([])
})

test('new never takes a folder that is not listed', async ($, on) => {
  const { ran, asked } = starting(on, { agents: [one(99, { task: 'x' })], couldBe: [98] }, 'shop')
  await $.command.run({ ...NEW, args: 'do it' } as any)
  expect(asked).toHaveLength(1)
  expect(ran[0]?.cwd).toBe('/w/shop')
})

test('new without a task says how', async ($, on) => {
  const { ran } = starting(on, {})
  const { text } = await $.command.run({ ...NEW, args: ' ' } as any)
  expect(text).toMatch(/Say what to start and where/)
  expect(ran).toEqual([])
})

test('what a session reports is drawn: progress and shared tools', async ($, on) => {
  const { clock } = world(on, { now: [PAY, OTHER] })
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  expect(await ui.find({ type: 'Text', text: /^47\/96 phases$/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /^Android emulator$/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /^waiting$/ })).toBeDefined()
  await ui.unmount()
})

test('only the chat on screen shows its details', async ($, on) => {
  const { clock } = world(on, { now: [PAY, SELF] }, undefined, undefined, 'pay-1')
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  expect(await ui.find({ type: 'Text', text: /^main$/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /^2 not committed$/ })).toBeDefined()
  // 285k (one request on two lines, counted once) and 95k of its own, beside 95k.
  expect(await ui.find({ type: 'Text', text: /80% of all agents/ })).toBeDefined()
  await ui.unmount()
})

test('the sidebar only shows and switches: one button a row', async ($, on) => {
  const { clock } = world(on, { now: [PAY, DONE, ASKS] })
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  expect(await ui.findAll({ type: 'Button' })).toHaveLength(3)
  expect(await ui.findAll({ type: 'Input' })).toHaveLength(0)
  await ui.unmount()
})

const FINISH = { command: 'awesome-agents-done', origin: { kind: 'composer' } }

test('done finishes the agent named, and says why when it stays', async ($, on) => {
  const { clock, ran } = world(on, { now: [PAY, DONE] }, { code: 1, stderr: 'unpushed commits' })
  await start($, clock)
  const { text } = await $.command.run({ ...FINISH, args: 'OLD' } as any)
  expect(ran.map(one => one.argv)).toEqual([['claude', 'rm', 'bbbb2222']])
  expect(text).toMatch(/stays on the list: unpushed commits/)
})

test('done asks before it stops work', async ($, on) => {
  const { clock, ran } = world(on, { now: [PAY] })
  const answers = ['Keep it', 'Stop and finish']
  on('tool.call', { tool: 'AskUserQuestion' }, (_: unknown, e: any) => {
    const [question] = e.questions ?? e.input.questions
    return { result: { questions: [question], answers: { [question.question]: answers.shift() } } }
  })
  await start($, clock)
  await $.command.run({ ...FINISH, args: 'pay' } as any)
  expect(ran).toEqual([])
  await $.command.run({ ...FINISH, args: 'pay' } as any)
  expect(ran.map(one => one.argv)).toEqual([['claude', 'rm', 'aaaa1111']])
})

test('done in a finished agent does not ask, though the command keeps it busy', async ($, on) => {
  const sessions = { now: [DONE] as object[] }
  const { clock, ran } = world(on, sessions, undefined, undefined, 'done-1')
  await start($, clock)
  sessions.now = [{ ...DONE, status: 'busy' }]
  await $.command.run({ ...FINISH, args: '' } as any)
  expect(ran.map(one => one.argv)).toEqual([['claude', 'rm', 'bbbb2222']])
})

test('done inside an agent leaves it to the terminal it is shown in', async ($, on) => {
  const { clock, ran, wrote } = world(on, { now: [{ ...PAY, state: 'done', status: 'idle' }] }, undefined, 'aaaa1111', 'pay-1')
  await start($, clock)
  await $.command.run({ ...FINISH, args: '' } as any)
  expect(wrote.at(-1)).toEqual({ path: '/home/me/.claude/awesome-agents/desks/77.to', data: 'finish' })
  expect(ran).toEqual([])
})

test('done in a normal chat finishes nothing', async ($, on) => {
  const { clock, ran } = world(on, { now: [DONE, SELF] })
  await start($, clock)
  const { text } = await $.command.run({ ...FINISH, args: '' } as any)
  expect(text).toMatch(/isn't a background agent/)
  expect(ran).toEqual([])
})

test('a session that starts to need you raises one toast', async ($, on) => {
  const sessions = { now: [PAY] as object[] }
  const { clock, toasts } = world(on, sessions)
  await start($, clock)
  expect(toasts).toHaveLength(0)
  sessions.now = [{ ...PAY, status: 'waiting', waitingFor: 'permission prompt' }]
  await clock.advance(4000)
  await clock.advance(4000)

  expect(toasts).toHaveLength(1)
  expect(toasts[0]).toContain('pay needs you')
})

test('the plan line drops a window that has reset', async ($, on) => {
  const { clock } = world(on, { now: [PAY] })
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  expect(await ui.find({ type: 'Text', text: /1h 20m left/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /^Week/ })).toBeUndefined()
  await ui.unmount()
})

test('finished work waits for a look, then rests', async ($, on) => {
  const sessions = { now: [{ ...PAY, name: 'old', sessionId: 'done-1' }] as object[] }
  const { clock, toasts } = world(on, sessions)
  await start($, clock)
  sessions.now = [DONE]
  await clock.advance(4000)
  expect(toasts.join()).toContain('old finished')
  const ui = await $.ui.mount(PANE)
  expect(await ui.find({ type: 'Text', text: /^ Finished, to review $/ })).toBeDefined()
  await ui.press({ key: 'row:done-1' })
  await clock.settle()
  expect(await ui.find({ type: 'Text', text: /^ Ready $/ })).toBeDefined()
  await ui.unmount()
})

test('a new session with nothing asked is ready, not waiting for you', async ($, on) => {
  const { clock } = world(on, {
    now: [
      {
        ...DONE,
        id: 'eeee5555',
        sessionId: 'new-1',
        name: 'eeee5555',
        cwd: '/w/new',
        state: 'blocked',
      },
    ],
  })
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  expect(await ui.find({ type: 'Text', text: /^ Ready $/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /^New chat$/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /^ Needs you $/ })).toBeUndefined()
  await ui.unmount()
})

test('a chat moved by /bg keeps its name and last words', async ($, on) => {
  const { clock } = world(on, {
    now: [{ ...DONE, id: 'ffff6666', sessionId: 'new-1', name: 'moved', cwd: '/w/new', state: 'blocked' }],
  })
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  expect(await ui.find({ type: 'Text', text: /^ Ready $/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /^moved$/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /^All phases delivered$/ })).toBeDefined()
  await ui.unmount()
})

test('a failed session has a group of its own', async ($, on) => {
  const { clock } = world(on, { now: [{ ...DONE, state: 'failed' }] })
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  expect(await ui.find({ type: 'Text', text: /^ Failed $/ })).toBeDefined()
  await ui.unmount()
})

test('icons move only when it says something', async ($, on) => {
  const { clock } = world(on, { now: [PAY, ASKS, DONE] })
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  const look = async (key: string) => JSON.stringify(await ui.drawn({ in: `signal:${key}` }))
  const moves = async (key: string) => {
    const seen = new Set<string>()
    for (let at = 0; at < 8; at += 1) {
      seen.add(await look(key))
      await ui.advance(300)
    }
    return seen.size > 1
  }

  expect(await moves('pay-1')).toBe(true)
  expect(await moves('asks-1')).toBe(true)
  expect(await moves('done-1')).toBe(false)
  // Looked at: the alert rests.
  await ui.press({ key: 'row:asks-1' })
  expect(await moves('asks-1')).toBe(false)
  await ui.setMotionReduced(true)
  expect(await moves('pay-1')).toBe(false)
  await ui.unmount()
})

test('a session open in two terminals is one row, the newer', async ($, on) => {
  const { clock } = world(on, {
    now: [
      { ...OTHER, status: 'idle', startedAt: 1 },
      { ...OTHER, status: 'busy', startedAt: 2 },
    ],
  })
  await start($, clock)
  const ui = await $.ui.mount(PANE)
  expect(await ui.findAll({ key: 'row:term-1' })).toHaveLength(1)
  expect(await ui.find({ type: 'Text', text: /^ Working $/ })).toBeDefined()
  await ui.unmount()
})
