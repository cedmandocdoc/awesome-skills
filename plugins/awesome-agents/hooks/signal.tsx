import type { ClientSurface } from 'claude-code'

import type { Motion } from '../types'

type Props = { icon: string; color: string; motion: Motion }
type State = { motion: Motion; tick: number }

const FRAME_MS = 300
const WORK = ['·', '✢', '✳', '✶', '✳', '✢']
const FLASH_TICKS = 8

const isMoving = (state: State) =>
  state.motion === 'work' ||
  state.motion === 'pulse' ||
  (state.motion === 'flash' && state.tick < FLASH_TICKS)

/** One row's icon. It moves only while the move says something. */
export default function Signal(props: Props, surface: ClientSurface<State>) {
  const { Text } = surface.elements
  const state = surface.state

  if (state === undefined) {
    surface.every(FRAME_MS, () => {
      const now = surface.state
      if (!now || !isMoving(now) || surface.isMotionReduced || !surface.isWindowFocused) return
      surface.setState({ ...now, tick: now.tick + 1 })
    })
  }
  if (state?.motion !== props.motion) {
    surface.setState({ motion: props.motion, tick: 0 })
  }

  const tick = state?.motion === props.motion ? state.tick : 0
  if (surface.isMotionReduced || props.motion === 'still') {
    return <Text color={props.color}>{props.icon}</Text>
  }
  if (props.motion === 'work') {
    return <Text color={props.color}>{WORK[tick % WORK.length]}</Text>
  }

  // A pulse is slow: bright for three frames, dim for three.
  const isDim = props.motion === 'pulse' && tick % 6 >= 3
  const isLit = props.motion === 'flash' && tick < FLASH_TICKS && tick % 4 < 2

  return isDim ? (
    <Text dimColor>{props.icon}</Text>
  ) : (
    <Text color={props.color} inverse={isLit}>
      {props.icon}
    </Text>
  )
}
