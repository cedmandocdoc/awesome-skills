import { atom, update } from 'claude-code'
import type { EngineInterface } from 'claude-code'

import type { Row } from '../types'
import { baseName, markReviewed, oneLine, poll } from './sessions'

const note = atom({ plugin: 'awesome-agents', key: 'note' } as const, null)

/** What `scripts/switch` ends with when an agent could not be finished. */
const REFUSED = 3

export async function say($: EngineInterface, text: string | null) {
  await update($, note, () => text)
}

async function configOf($: EngineInterface) {
  return (await $.env.get('CLAUDE_CONFIG_DIR')) ?? `${(await $.env.get('HOME')) ?? ''}/.claude`
}

/** This session's short id when it runs in the background, else null. */
async function jobOf($: EngineInterface) {
  const job = await $.env.get('CLAUDE_JOB_DIR')

  return job ? baseName(job) : null
}

/** Where to ask for another agent, when this one was opened from a sidebar. */
type Desk = { path: string; cameFrom: string }

export async function deskOf($: EngineInterface): Promise<Desk | null> {
  const job = await jobOf($)
  if (!job) return null
  const folder = `${await configOf($)}/awesome-agents/desks`
  const entries = await $.fs.list(folder).catch(() => [])

  for (const entry of entries) {
    if (!/^\d+$/.test(entry.name)) continue
    const shown = await $.fs.read(`${folder}/${entry.name}`).catch(() => '')
    const [id, cameFrom = ''] = shown.split('\n')
    if (id === job) return { path: `${folder}/${entry.name}`, cameFrom }
  }

  return null
}

/** Whether somebody may be looking: a background session nobody shows rests. */
export async function isShown($: EngineInterface) {
  return (await jobOf($)) === null || (await deskOf($)) !== null
}

/** Shows the agent in place of this chat. */
export async function openSession($: EngineInterface, row: Row) {
  await say($, null)
  const desk = await deskOf($)
  if (desk && row.key === desk.cameFrom) {
    await $.fs.write(`${desk.path}.to`, 'back')

    return
  }
  if (!row.id) {
    await say($, `${row.name} is open in a terminal of its own. Type /bg there to open it from here.`)

    return
  }
  if (desk) {
    await $.fs.write(`${desk.path}.to`, row.id)

    return
  }

  try {
    // Hands this terminal to the agents; ctrl+z there comes back here.
    const own = await $.session.id()
    const ran = await $.process.run(['sh', `${$.plugin.root}/scripts/switch`, row.id, own ?? ''], {
      terminal: true,
    })
    if (ran.exitCode === REFUSED) {
      const reason = await $.fs.read(`${await configOf($)}/awesome-agents/refused`).catch(() => '')
      await say($, `It stays on the list: ${oneLine(reason).slice(0, 300) || 'no reason given'}`)
    }
  } catch {
    await say($, 'Go back first (ctrl+z), then click it there.')

    return
  }
  await markReviewed($, row.key, await $.clock.now())
  await poll($)
}
