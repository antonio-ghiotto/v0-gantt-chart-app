import { calculateTimelineRange, validateTasks } from "./core"
import type { GanttTask, ParsedGanttProject } from "./types"

const MAX_XML_BYTES = 1_000_000

function decodeXml(value: string): string {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
}

function readAttributes(tag: string): Record<string, string> {
  const attributes: Record<string, string> = {}
  const attrRe = /([\w:-]+)\s*=\s*("([^"]*)"|'([^']*)')/g
  let match: RegExpExecArray | null

  while ((match = attrRe.exec(tag)) !== null) {
    attributes[match[1]] = decodeXml(match[3] ?? match[4] ?? "")
  }

  return attributes
}

function optionalNumber(value: string | undefined): number | undefined {
  if (value === undefined || value === "") return undefined
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : undefined
}

function optionalBoolean(value: string | undefined): boolean | undefined {
  if (value === undefined || value === "") return undefined
  return ["true", "1", "yes", "si", "sì"].includes(value.toLowerCase())
}

function parseDependencies(taskXml: string, attrs: Record<string, string>): number[] | undefined {
  const dependencies = new Set<number>()

  for (const raw of (attrs.dependencies ?? "").split(",")) {
    const normalized = raw.trim()
    if (!normalized) continue

    const parsed = Number(normalized)
    if (Number.isInteger(parsed)) dependencies.add(parsed)
  }

  const dependencyRe = /<dependency\b([^>]*)\/?>(?:<\/dependency>)?/gi
  let match: RegExpExecArray | null
  while ((match = dependencyRe.exec(taskXml)) !== null) {
    const depAttrs = readAttributes(match[1])
    const parsed = optionalNumber(depAttrs.taskId ?? depAttrs.id)
    if (parsed !== undefined && Number.isInteger(parsed)) dependencies.add(parsed)
  }

  return dependencies.size > 0 ? [...dependencies] : undefined
}

export function parseGanttXml(xml: string): ParsedGanttProject {
  if (new TextEncoder().encode(xml).byteLength > MAX_XML_BYTES) {
    throw new Error("XML troppo grande: limite 1 MB")
  }

  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) {
    throw new Error("DOCTYPE ed ENTITY non sono ammessi nell'XML di input")
  }

  const projectTag = xml.match(/<project\b([^>]*)>/i)
  const project = projectTag ? readAttributes(projectTag[1]) : {}
  const tasks: GanttTask[] = []
  const taskRe = /<task\b([^>]*)(?:\/>|>([\s\S]*?)<\/task>)/gi
  let match: RegExpExecArray | null

  while ((match = taskRe.exec(xml)) !== null) {
    const attrs = readAttributes(match[1])
    const body = match[2] ?? ""
    const id = optionalNumber(attrs.id)
    const progress = optionalNumber(attrs.progress)
    const level = optionalNumber(attrs.level)
    const parent = optionalNumber(attrs.parent)
    const color = optionalNumber(attrs.color)

    const task: GanttTask = {
      id: id ?? Number.NaN,
      text: attrs.text ?? attrs.name ?? "",
      start: attrs.start ?? "",
      end: attrs.end ?? "",
    }

    if (level !== undefined) task.level = level
    if (parent !== undefined) task.parent = parent
    if (attrs.expanded !== undefined) task.expanded = optionalBoolean(attrs.expanded)
    if (color !== undefined) task.color = color
    if (progress !== undefined) task.progress = progress

    const dependencies = parseDependencies(body, attrs)
    if (dependencies) task.dependencies = dependencies

    tasks.push(task)
  }

  const errors = validateTasks(tasks)
  if (errors.length > 0) {
    throw new Error(errors.join("; "))
  }

  return {
    name: project.name,
    tasks,
    timeline: calculateTimelineRange(tasks),
    meta: {
      taskCount: tasks.length,
    },
  }
}


function encodeXmlAttribute(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

export function tasksToGanttXml(tasks: GanttTask[], projectName = "Gantt Project"): string {
  const taskLines = tasks.map((task) => {
    const attributes = [
      `id="${task.id}"`,
      `text="${encodeXmlAttribute(task.text)}"`,
      `start="${task.start}"`,
      `end="${task.end}"`,
    ]

    if (task.level !== undefined) attributes.push(`level="${task.level}"`)
    if (task.parent !== undefined) attributes.push(`parent="${task.parent}"`)
    if (task.expanded !== undefined) attributes.push(`expanded="${task.expanded}"`)
    if (task.dependencies?.length) attributes.push(`dependencies="${task.dependencies.join(",")}"`)
    if (task.color !== undefined) attributes.push(`color="${task.color}"`)
    if (task.progress !== undefined) attributes.push(`progress="${task.progress}"`)

    return `    <task ${attributes.join(" ")} />`
  })

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<project name="${encodeXmlAttribute(projectName)}">`,
    "  <tasks>",
    ...taskLines,
    "  </tasks>",
    "</project>",
  ].join("\n")
}
