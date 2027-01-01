import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Group, Motion, Row } from '../types'
import { isShown, openSession } from './actions'
import { finishAgent } from './finish'
import { cut, poll } from './sessions'
import { startAgents } from './start'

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

const PANE = 'awesome-agents'
const TITLE = 'Agents'
const COLUMNS = 46
const TICK_MS = 1000
const POLL_TICKS = 4
const REST_TICKS = 30
const ACTIVE = 'userMessageBackground'

const GROUPS: readonly { group: Group; title: string; icon: string; color: string }[] = [
  { group: 'needs', title: 'Needs you', icon: '●', color: 'warning' },
  { group: 'failed', title: 'Failed', icon: '×', color: 'error' },
  { group: 'finished', title: 'Finished, to review', icon: '✓', color: 'success' },
  { group: 'working', title: 'Working', icon: '✳', color: 'suggestion' },
  { group: 'ready', title: 'Ready', icon: '○', color: 'inactive' },
  { group: 'stopped', title: 'Stopped', icon: '–', color: 'inactive' },
]

const levelColor = (percent: number) =>
  percent >= 95 ? 'error' : percent >= 80 ? 'warning' : 'suggestion'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'awesome-agents-new',
      description: 'Start one or more agents in the background: say in which project, and what to do if you know',
      argumentHint: '<what and where>',
      immediate: true,
    })
    await $.command.register({
      name: 'awesome-agents-show',
      description: 'Show the sidebar with all your agents, if you closed it',
      immediate: true,
    })
    await $.command.register({
      name: 'awesome-agents-done',
      description: 'Finish an agent: stop it and take it off the list. The chat is kept',
      argumentHint: '[name]',
      immediate: true,
    })
    void $.ui.open({ id: PANE, title: TITLE, columns: COLUMNS })
    void poll($, false)

    // One sidebar is looked at, the others rest: they look for work again only
    // when their session comes on screen, and now and then besides.
    let ticks = 0
    let wasShown = false
    $.clock.every(TICK_MS, async () => {
      ticks += 1
      const isOn = await isShown($)
      const isDue = ticks % (isOn ? POLL_TICKS : REST_TICKS) === 0
      if (isDue || (isOn && !wasShown)) void poll($, isOn)
      wasShown = isOn
    })

    return next(e)
  })

  on('command.run', { command: 'awesome-agents-new' }, async ($, e) => {
    $.ui.status('Working out what to start…')
    const names = ((await read($, rows)) ?? []).map(row => row.name)
    const text = await startAgents($, e.args, names).catch(
      (error: unknown) => `Could not start it: ${String(error).slice(0, 300)}`,
    )
    await poll($)
    $.ui.status(undefined)

    return { text, isTextDisplayOnly: true }
  })

  on('command.run', { command: 'awesome-agents-done' }, async ($, e) => {
    // As it was before this: a command makes the chat it is typed in look busy.
    const list = await read($, rows)
    if (list === null) await poll($)
    const text = await finishAgent($, list ?? (await read($, rows)) ?? [], e.args)
    await poll($)

    return { text, isTextDisplayOnly: true }
  })

  on('command.run', { command: 'awesome-agents-show' }, async $ => {
    await $.ui.open({ id: PANE, title: TITLE, columns: COLUMNS, focus: true })
    void poll($)

    return { text: 'The sidebar is open.', isTextDisplayOnly: true }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)
    const Client =
      e.surface === 'terminal' || e.surface === 'desktop' ? $.ui.resolve(e).Client : undefined
    const list = await read($, rows)
    const said = await read($, note)
    const windows = await read($, plan)
    const things = await read($, shared)
    const fill = await read($, context)
    const rested = await read($, calm)
    const flashing = await read($, flashed)
    const width = Math.max(24, e.props.bodyColumns)

    const bar = (percent: number, cells: number, color: string) => {
      const full = Math.min(cells, Math.max(percent > 0 ? 1 : 0, Math.round((percent / 100) * cells)))

      return (
        <Text>
          <Text color={color}>{'━'.repeat(full)}</Text>
          <Text color="subtle">{'━'.repeat(cells - full)}</Text>
        </Text>
      )
    }

    // Name, bar and figure line up from one meter to the next.
    const barCells = Math.max(6, Math.min(40, width - 26))
    const meter = (label: string, percent: number, tail: string) => (
      <Box>
        <Text>{label.padEnd(9)}</Text>
        {bar(percent, barCells, levelColor(percent))}
        <Text bold>{`${percent}%`.padStart(5)}</Text>
        {tail !== '' && <Text dimColor>{`  ${tail}`}</Text>}
      </Box>
    )

    const heading = (title: string) => <Text bold>{title}</Text>

    const signal = (row: Row, icon: string, color: string) => {
      const isAlarm = row.group === 'needs' || row.group === 'failed'
      const motion: Motion =
        row.group === 'working' && row.quietMinutes === null
          ? 'work'
          : isAlarm && !row.isSelf && !rested.includes(row.key)
            ? 'pulse'
            : flashing.includes(row.key)
              ? 'flash'
              : 'still'

      return Client === undefined ? (
        <Text color={color}>{icon}</Text>
      ) : (
        <Client
          key={`signal:${row.key}`}
          module="./signal.tsx"
          props={{ icon, color, motion }}
          width={1}
          height={1}
        />
      )
    }

    const card = (row: Row, icon: string, color: string) => {
      const isNamed = row.name.toLowerCase().includes(row.folder.toLowerCase())
      const place = isNamed ? '' : row.folder
      const tag = row.isSelf ? '◂ open' : row.quietMinutes !== null ? `quiet ${row.quietMinutes}m` : ''
      const room = width - 4
      const line = row.waitingFor !== null ? `Waiting for you: ${row.waitingFor}` : row.summary
      const progress = row.progress
      const cells = Math.max(6, Math.min(24, room - 18))

      return (
        <Box gap={1} backgroundColor={row.isSelf ? ACTIVE : undefined}>
          {signal(row, icon, color)}
          <Box flexGrow={1}>
            <Button
              key={`row:${row.key}`}
              label={row.name}
              plain
              onPress={async () => {
                await update($, calm, was => (was.includes(row.key) ? was : [...was, row.key]))
                if (!row.isSelf) void openSession($, row)
              }}
            >
              <Box flexDirection="column">
                <Box gap={1}>
                  <Text bold color={row.group === 'needs' || row.group === 'failed' ? color : undefined}>
                    {cut(row.name, Math.max(8, room - place.length - tag.length - 2))}
                  </Text>
                  {place !== '' && <Text dimColor>{place}</Text>}
                  {tag !== '' &&
                    (row.isSelf ? (
                      <Text bold color="claude">{tag}</Text>
                    ) : (
                      <Text dimColor>{tag}</Text>
                    ))}
                </Box>
                {line !== null && <Text dimColor>{cut(line, room * 2 - 8)}</Text>}
                {progress !== null && (
                  <Box gap={1}>
                    {bar((progress.done / progress.total) * 100, cells, color)}
                    <Text dimColor>
                      {cut(`${progress.done}/${progress.total} ${progress.unit}`, 17)}
                    </Text>
                  </Box>
                )}
              </Box>
            </Button>
          </Box>
        </Box>
      )
    }

    /** What is worth knowing of the chat on screen, and of no other. */
    const current = (row: Row) => (
      <Box flexDirection="column">
        {heading('This chat')}
        {fill !== null && meter('Context', fill, '')}
        {fact('Project', row.folder)}
        {row.git !== null && fact(row.git.isWorktree ? 'Worktree' : 'Branch', row.git.branch)}
        {row.git !== null &&
          fact('Changes', row.git.changed === 0 ? 'all committed' : `${row.git.changed} not committed`)}
        {row.git !== null && !row.git.hasRemote && (
          <Text color="warning">The code is only on this computer</Text>
        )}
        {row.share !== null && fact('Usage', `${row.share}% of all agents, last hour`)}
      </Box>
    )

    const fact = (label: string, value: string) => (
      <Box>
        <Text dimColor>{label.padEnd(9)}</Text>
        <Text>{cut(value, width - 10)}</Text>
      </Box>
    )

    const toolCells = Math.min(20, 2 + Math.max(0, ...things.map(thing => thing.resource.length)))
    const self = list?.find(row => row.isSelf)

    return (
      <Box flexDirection="column" gap={1}>
        {windows.length > 0 && (
          <Box flexDirection="column">
            {windows.map(one =>
              meter(
                one.label === '5h' ? '5 hours' : 'Week',
                one.percent,
                one.resetsIn ? `${one.resetsIn} left` : '',
              ),
            )}
          </Box>
        )}
        {said !== null && <Text color="warning">{said}</Text>}
        {list === null && <Text dimColor>Looking for your sessions…</Text>}
        {GROUPS.map(({ group, title, icon, color }) => {
          const members = (list ?? []).filter(row => row.group === group)
          if (members.length === 0) return null

          return (
            <Box flexDirection="column">
              <Box gap={1}>
                <Text bold color="inverseText" backgroundColor={color}>{` ${title} `}</Text>
                <Text dimColor>{String(members.length)}</Text>
              </Box>
              {members.map(row => card(row, icon, color))}
            </Box>
          )
        })}
        {self !== undefined && current(self)}
        {things.length > 0 && (
          <Box flexDirection="column">
            {heading('Shared tools')}
            {things.map(thing => (
              <Box>
                <Box width={toolCells}>
                  <Text>{cut(thing.resource, toolCells - 2)}</Text>
                </Box>
                <Box flexDirection="column">
                {thing.users.map(user => (
                  <Box gap={1}>
                    <Text color={user.isWaiting ? 'warning' : user.since === 'now' ? 'success' : 'inactive'}>
                      {user.isWaiting ? '○' : '●'}
                    </Text>
                    <Text>{cut(user.name, Math.max(8, width - toolCells - 11))}</Text>
                    <Text dimColor>
                      {user.isWaiting ? 'waiting' : user.since === 'now' ? 'in use' : user.since}
                    </Text>
                  </Box>
                ))}
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    )
  })
}
