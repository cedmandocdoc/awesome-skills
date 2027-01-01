export type Group = 'needs' | 'failed' | 'finished' | 'working' | 'ready' | 'stopped'

export type Git = {
  branch: string
  /** Files changed since the last commit, new ones included. */
  changed: number
  hasRemote: boolean
  isWorktree: boolean
}

export type Row = {
  /** The full session id: the row's address. */
  key: string
  /** The short id `claude attach` takes; null for a session in another terminal. */
  id: string | null
  name: string
  cwd: string
  folder: string
  group: Group
  /** What a dialog in the session waits for ("permission prompt"), if one is up. */
  waitingFor: string | null
  /** What it is working on, asks, or came to, in one line. */
  summary: string | null
  /** Minutes without activity while working, once it is worth showing. */
  quietMinutes: number | null
  git: Git | null
  /** Tokens the latest request carried. */
  context: number | null
  /** Percent of what the listed sessions used in the last hour. */
  share: number | null
  /** The session this sidebar is drawn in. */
  isSelf: boolean
  /** What the session's own status file tells, when it writes one. */
  progress: Progress | null
}

export type Progress = { done: number; total: number; unit: string }

/** One thing only one session can use at a time, and who is at it. */
export type Shared = {
  resource: string
  users: { name: string; isWaiting: boolean; since: string }[]
}

export type PlanWindow = { label: string; percent: number; resetsIn: string | null }

/** How a row's icon moves. */
export type Motion = 'still' | 'work' | 'pulse' | 'flash'

declare module 'claude-code' {
  interface PluginState {
    'awesome-agents': {
      rows: Shaped<Row[] | null>
      plan: Shaped<PlanWindow[]>
      shared: Shaped<Shared[]>
      /** Percent of this chat's context window in use. */
      context: number | null
      /** Rows whose alert the person has looked at: their icon rests. */
      calm: string[]
      /** Rows that finished while the sidebar watched: their icon flashes once. */
      flashed: string[]
      note: string | null
    }
  }
}
