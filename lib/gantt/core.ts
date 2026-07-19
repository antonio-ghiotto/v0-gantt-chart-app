import type { GanttTask, TimelineRange } from "./types"

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

export function parseDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number)
  return new Date(year, month - 1, day)
}

export function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

export function calculateTimelineRange(tasks: GanttTask[]): TimelineRange | null {
  if (tasks.length === 0) return null

  let minDate = parseDate(tasks[0].start)
  let maxDate = parseDate(tasks[0].end)

  for (const task of tasks) {
    const start = parseDate(task.start)
    const end = parseDate(task.end)
    if (start < minDate) minDate = start
    if (end > maxDate) maxDate = end
  }

  return {
    start: formatDate(minDate),
    end: formatDate(maxDate),
  }
}

export function validateTasks(tasks: GanttTask[]): string[] {
  const errors: string[] = []
  const ids = new Set<number>()

  for (const task of tasks) {
    if (!Number.isInteger(task.id) || task.id <= 0) {
      errors.push(`Task id non valido: ${task.id}`)
    }

    if (ids.has(task.id)) {
      errors.push(`Task id duplicato: ${task.id}`)
    }
    ids.add(task.id)

    if (!task.text?.trim()) {
      errors.push(`Task ${task.id}: text obbligatorio`)
    }

    if (!DATE_RE.test(task.start) || Number.isNaN(parseDate(task.start).getTime())) {
      errors.push(`Task ${task.id}: start non valido, usare YYYY-MM-DD`)
    }

    if (!DATE_RE.test(task.end) || Number.isNaN(parseDate(task.end).getTime())) {
      errors.push(`Task ${task.id}: end non valido, usare YYYY-MM-DD`)
    }

    if (DATE_RE.test(task.start) && DATE_RE.test(task.end) && parseDate(task.end) < parseDate(task.start)) {
      errors.push(`Task ${task.id}: end deve essere maggiore o uguale a start`)
    }

    if (task.progress !== undefined && (task.progress < 0 || task.progress > 100)) {
      errors.push(`Task ${task.id}: progress deve essere tra 0 e 100`)
    }
  }

  for (const task of tasks) {
    if (task.parent !== undefined && !ids.has(task.parent)) {
      errors.push(`Task ${task.id}: parent ${task.parent} inesistente`)
    }

    for (const dependency of task.dependencies ?? []) {
      if (!ids.has(dependency)) {
        errors.push(`Task ${task.id}: dependency ${dependency} inesistente`)
      }
      if (dependency === task.id) {
        errors.push(`Task ${task.id}: una task non può dipendere da se stessa`)
      }
    }
  }

  return errors
}
