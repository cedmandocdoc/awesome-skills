import type { EngineInterface } from 'claude-code'

import type { Row } from '../types'
import { deskOf } from './actions'
import { oneLine } from './sessions'

const YES = 'Stop and finish'

/** Takes an agent off the list: the one named, or the one this chat is. */
export async function finishAgent(
  $: EngineInterface,
  list: readonly Row[],
  typed: string,
): Promise<string> {
  const named = typed.trim().toLowerCase()
  const agents = list.filter(row => row.id !== null)
  const exact = agents.filter(row => row.name.toLowerCase() === named)
  const found = !named
    ? agents.filter(row => row.isSelf)
    : exact.length > 0
      ? exact
      : agents.filter(row => row.name.toLowerCase().includes(named))
  const [agent] = found

  if (!agent || found.length > 1) {
    const names = (found.length > 1 ? found : agents).map(row => `  ${row.name}`).join('\n')
    if (!named) return `This chat isn't a background agent. Name the one to finish: /awesome-agents-done <name>\n${names}`

    return found.length > 1
      ? `More than one agent matches "${typed.trim()}":\n${names}`
      : `No agent is called "${typed.trim()}". Yours are:\n${names}`
  }

  if (agent.group === 'working' || agent.group === 'needs') {
    const answer = await $.ui
      .ask(`${agent.name} isn't done yet. Stop it and take it off the list?`, {
        header: 'Finish',
        options: [YES, 'Keep it'],
      })
      .catch(() => '')
    if (answer !== YES) return `${agent.name} keeps going.`
  }

  // An agent that removes itself is stopped halfway: the terminal it is shown in
  // does it once the agent is off the screen.
  const desk = agent.isSelf ? await deskOf($) : null
  if (desk) {
    await $.fs.write(`${desk.path}.to`, 'finish')

    return `Finishing ${agent.name}…`
  }

  const ran = await $.process
    .run(['claude', 'rm', agent.id ?? ''], { timeoutMs: 30_000 })
    .catch((error: unknown) => ({ exitCode: 1, stdout: '', stderr: String(error) }))
  if (ran.exitCode !== 0) {
    return `${agent.name} stays on the list: ${oneLine(ran.stderr || ran.stdout).slice(0, 300) || 'no reason given'}`
  }

  return `Finished ${agent.name}. The chat is kept: /resume in its project brings it back.`
}
