export interface GanttTask {
  id: number
  text: string
  start: string
  end: string
  level?: number
  parent?: number
  expanded?: boolean
  dependencies?: number[]
  color?: number
  progress?: number
}

export interface GanttProject {
  name?: string
  tasks: GanttTask[]
}

export interface TimelineRange {
  start: string
  end: string
}

export interface ParsedGanttProject extends GanttProject {
  timeline: TimelineRange | null
  meta: {
    taskCount: number
  }
}
