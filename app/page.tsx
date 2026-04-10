"use client"

import { useEffect, useRef } from "react"

export default function GanttPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Inject the Gantt chart HTML and initialize
    containerRef.current.innerHTML = ganttHTML

    // Initialize the Gantt chart
    initGantt()

    // Load sample data
    const sampleData = [
      { id: 1, text: "Project Planning", start: "2026-04-01", end: "2026-04-05" },
      { id: 2, text: "Requirements Analysis", start: "2026-04-03", end: "2026-04-10" },
      { id: 3, text: "UI/UX Design", start: "2026-04-07", end: "2026-04-15" },
      { id: 4, text: "Frontend Development", start: "2026-04-12", end: "2026-04-25" },
      { id: 5, text: "Backend Development", start: "2026-04-14", end: "2026-04-28" },
      { id: 6, text: "Database Setup", start: "2026-04-10", end: "2026-04-14" },
      { id: 7, text: "API Integration", start: "2026-04-20", end: "2026-04-30" },
      { id: 8, text: "Testing Phase", start: "2026-04-26", end: "2026-05-05" },
      { id: 9, text: "Bug Fixes", start: "2026-05-01", end: "2026-05-08" },
      { id: 10, text: "Documentation", start: "2026-05-03", end: "2026-05-10" },
      { id: 11, text: "Deployment", start: "2026-05-08", end: "2026-05-12" },
      { id: 12, text: "User Training", start: "2026-05-10", end: "2026-05-15" },
    ]

    // @ts-ignore
    window.loadGantt(sampleData)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <div ref={containerRef} id="gantt-root" />
      <style>{ganttStyles}</style>
    </div>
  )
}

const ganttHTML = `
<div class="gantt-container">
  <header class="gantt-header">
    <div class="header-content">
      <h1>Gantt Chart</h1>
      <div class="header-actions">
        <span class="today-indicator">Today: <strong id="today-date"></strong></span>
      </div>
    </div>
  </header>
  
  <div class="gantt-wrapper">
    <div class="gantt-grid-panel">
      <div class="grid-header">
        <div class="grid-header-cell task-name-header">Task Name</div>
        <div class="grid-header-cell task-start-header">Start</div>
        <div class="grid-header-cell task-end-header">End</div>
        <div class="grid-header-cell task-duration-header">Days</div>
      </div>
      <div class="grid-body" id="grid-body"></div>
    </div>
    
    <div class="gantt-timeline-panel">
      <div class="timeline-header" id="timeline-header">
        <div class="timeline-header-months" id="timeline-months"></div>
        <div class="timeline-header-days" id="timeline-days"></div>
      </div>
      <div class="timeline-body" id="timeline-body"></div>
    </div>
  </div>
</div>
`

const ganttStyles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .gantt-container {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    height: 100vh;
    display: flex;
    flex-direction: column;
    background: #f8fafc;
    color: #1e293b;
  }

  .gantt-header {
    background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
    color: white;
    padding: 16px 24px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    z-index: 100;
  }

  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 100%;
  }

  .gantt-header h1 {
    font-size: 1.5rem;
    font-weight: 600;
    letter-spacing: -0.025em;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .today-indicator {
    background: rgba(255,255,255,0.2);
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 0.875rem;
  }

  .gantt-wrapper {
    flex: 1;
    display: flex;
    overflow: hidden;
    border-top: 1px solid #e2e8f0;
  }

  /* Grid Panel */
  .gantt-grid-panel {
    width: 400px;
    min-width: 400px;
    background: white;
    border-right: 2px solid #e2e8f0;
    display: flex;
    flex-direction: column;
    z-index: 10;
  }

  .grid-header {
    display: flex;
    height: 80px;
    background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
    border-bottom: 2px solid #e2e8f0;
    font-weight: 600;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #64748b;
  }

  .grid-header-cell {
    display: flex;
    align-items: flex-end;
    padding: 12px;
    border-right: 1px solid #e2e8f0;
  }

  .task-name-header {
    flex: 1;
    min-width: 180px;
  }

  .task-start-header,
  .task-end-header {
    width: 85px;
  }

  .task-duration-header {
    width: 50px;
    border-right: none;
  }

  .grid-body {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
  }

  .grid-row {
    display: flex;
    height: 44px;
    border-bottom: 1px solid #f1f5f9;
    transition: background-color 0.15s ease;
  }

  .grid-row:hover {
    background-color: #f8fafc;
  }

  .grid-row:nth-child(even) {
    background-color: #fafbfc;
  }

  .grid-row:nth-child(even):hover {
    background-color: #f1f5f9;
  }

  .grid-cell {
    display: flex;
    align-items: center;
    padding: 0 12px;
    font-size: 0.875rem;
    border-right: 1px solid #f1f5f9;
    overflow: hidden;
  }

  .task-name-cell {
    flex: 1;
    min-width: 180px;
    font-weight: 500;
    color: #334155;
  }

  .task-name-cell .task-icon {
    width: 8px;
    height: 8px;
    border-radius: 2px;
    margin-right: 10px;
    flex-shrink: 0;
  }

  .task-name-cell .task-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .task-start-cell,
  .task-end-cell {
    width: 85px;
    font-size: 0.8rem;
    color: #64748b;
    font-variant-numeric: tabular-nums;
  }

  .task-duration-cell {
    width: 50px;
    font-size: 0.8rem;
    color: #64748b;
    font-weight: 600;
    border-right: none;
    justify-content: center;
  }

  /* Timeline Panel */
  .gantt-timeline-panel {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: white;
  }

  .timeline-header {
    height: 80px;
    background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
    border-bottom: 2px solid #e2e8f0;
    position: sticky;
    top: 0;
    z-index: 5;
    overflow: hidden;
  }

  .timeline-header-months {
    height: 40px;
    display: flex;
    border-bottom: 1px solid #e2e8f0;
  }

  .month-cell {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 0.875rem;
    color: #334155;
    border-right: 1px solid #e2e8f0;
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  }

  .timeline-header-days {
    height: 40px;
    display: flex;
  }

  .day-cell {
    width: 40px;
    min-width: 40px;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    color: #64748b;
    border-right: 1px solid #f1f5f9;
    transition: background-color 0.15s ease;
  }

  .day-cell .day-name {
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 2px;
  }

  .day-cell .day-number {
    font-weight: 600;
    font-size: 0.8rem;
  }

  .day-cell.weekend {
    background-color: #fef3c7;
    color: #92400e;
  }

  .day-cell.today {
    background: linear-gradient(180deg, #dbeafe 0%, #bfdbfe 100%);
    color: #1e40af;
    font-weight: 700;
  }

  .timeline-body {
    flex: 1;
    overflow: auto;
    position: relative;
  }

  .timeline-content {
    position: relative;
    min-height: 100%;
  }

  .timeline-row {
    height: 44px;
    position: relative;
    border-bottom: 1px solid #f1f5f9;
  }

  .timeline-row:nth-child(even) {
    background-color: #fafbfc;
  }

  .timeline-grid-line {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background-color: #f1f5f9;
    pointer-events: none;
  }

  .timeline-grid-line.weekend {
    background-color: #fef3c7;
    width: 40px;
    opacity: 0.3;
  }

  .timeline-grid-line.today {
    background-color: #3b82f6;
    width: 2px;
    z-index: 3;
    opacity: 0.6;
  }

  /* Task Bars */
  .task-bar {
    position: absolute;
    height: 28px;
    top: 8px;
    border-radius: 6px;
    cursor: grab;
    display: flex;
    align-items: center;
    padding: 0 10px;
    font-size: 0.75rem;
    font-weight: 500;
    color: white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06);
    transition: box-shadow 0.15s ease, transform 0.1s ease;
    z-index: 2;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    user-select: none;
  }

  .task-bar:hover {
    box-shadow: 0 4px 12px rgba(0,0,0,0.15), 0 2px 4px rgba(0,0,0,0.1);
    transform: translateY(-1px);
  }

  .task-bar:active,
  .task-bar.dragging {
    cursor: grabbing;
    box-shadow: 0 8px 24px rgba(0,0,0,0.2), 0 4px 8px rgba(0,0,0,0.1);
    transform: translateY(-2px);
    z-index: 10;
  }

  .task-bar .task-label {
    overflow: hidden;
    text-overflow: ellipsis;
    text-shadow: 0 1px 2px rgba(0,0,0,0.2);
  }

  .task-bar .resize-handle {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 10px;
    cursor: ew-resize;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3));
    border-radius: 0 6px 6px 0;
    opacity: 0;
    transition: opacity 0.15s ease;
  }

  .task-bar:hover .resize-handle,
  .task-bar.resizing .resize-handle {
    opacity: 1;
  }

  .task-bar.resizing {
    z-index: 10;
  }

  /* Task Colors */
  .task-bar.color-0 { background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); }
  .task-bar.color-1 { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
  .task-bar.color-2 { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); }
  .task-bar.color-3 { background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); }
  .task-bar.color-4 { background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); }
  .task-bar.color-5 { background: linear-gradient(135deg, #ec4899 0%, #db2777 100%); }
  .task-bar.color-6 { background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); }
  .task-bar.color-7 { background: linear-gradient(135deg, #84cc16 0%, #65a30d 100%); }

  .task-icon.color-0 { background: #3b82f6; }
  .task-icon.color-1 { background: #10b981; }
  .task-icon.color-2 { background: #f59e0b; }
  .task-icon.color-3 { background: #ef4444; }
  .task-icon.color-4 { background: #8b5cf6; }
  .task-icon.color-5 { background: #ec4899; }
  .task-icon.color-6 { background: #06b6d4; }
  .task-icon.color-7 { background: #84cc16; }

  /* Scrollbar styling */
  .grid-body::-webkit-scrollbar,
  .timeline-body::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  .grid-body::-webkit-scrollbar-track,
  .timeline-body::-webkit-scrollbar-track {
    background: #f1f5f9;
  }

  .grid-body::-webkit-scrollbar-thumb,
  .timeline-body::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
  }

  .grid-body::-webkit-scrollbar-thumb:hover,
  .timeline-body::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
  }

  /* Tooltip */
  .task-tooltip {
    position: fixed;
    background: #1e293b;
    color: white;
    padding: 8px 12px;
    border-radius: 6px;
    font-size: 0.75rem;
    pointer-events: none;
    z-index: 1000;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    opacity: 0;
    transition: opacity 0.15s ease;
  }

  .task-tooltip.visible {
    opacity: 1;
  }

  .task-tooltip .tooltip-title {
    font-weight: 600;
    margin-bottom: 4px;
  }

  .task-tooltip .tooltip-dates {
    color: #94a3b8;
  }
`

function initGantt() {
  // ==================== STATE ====================
  interface Task {
    id: number
    text: string
    start: string
    end: string
  }

  let tasks: Task[] = []
  let timelineStart: Date
  let timelineEnd: Date
  const DAY_WIDTH = 40
  const ROW_HEIGHT = 44

  // ==================== UTILITIES ====================
  function parseDate(dateStr: string): Date {
    const [year, month, day] = dateStr.split("-").map(Number)
    return new Date(year, month - 1, day)
  }

  function formatDate(date: Date): string {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
  }

  function formatDisplayDate(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    return `${month}/${day}`
  }

  function getDaysBetween(start: Date, end: Date): number {
    const diffTime = end.getTime() - start.getTime()
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  function addDays(date: Date, days: number): Date {
    const result = new Date(date)
    result.setDate(result.getDate() + days)
    return result
  }

  function dateToPixel(date: Date): number {
    const days = getDaysBetween(timelineStart, date)
    return days * DAY_WIDTH
  }

  function pixelToDate(pixel: number): Date {
    const days = Math.round(pixel / DAY_WIDTH)
    return addDays(timelineStart, days)
  }

  function isWeekend(date: Date): boolean {
    const day = date.getDay()
    return day === 0 || day === 6
  }

  function isToday(date: Date): boolean {
    const today = new Date()
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  function getMonthName(date: Date): string {
    return date.toLocaleDateString("en-US", { month: "long", year: "numeric" })
  }

  function getDayName(date: Date): string {
    return date.toLocaleDateString("en-US", { weekday: "short" }).substring(0, 2)
  }

  // ==================== CALCULATE TIMELINE RANGE ====================
  function calculateTimelineRange(): void {
    if (tasks.length === 0) {
      const today = new Date()
      timelineStart = new Date(today.getFullYear(), today.getMonth(), 1)
      timelineEnd = new Date(today.getFullYear(), today.getMonth() + 2, 0)
      return
    }

    let minDate = parseDate(tasks[0].start)
    let maxDate = parseDate(tasks[0].end)

    tasks.forEach((task) => {
      const start = parseDate(task.start)
      const end = parseDate(task.end)
      if (start < minDate) minDate = start
      if (end > maxDate) maxDate = end
    })

    // Add padding
    timelineStart = addDays(minDate, -7)
    timelineEnd = addDays(maxDate, 14)

    // Align to start of month for cleaner headers
    timelineStart = new Date(timelineStart.getFullYear(), timelineStart.getMonth(), 1)
  }

  // ==================== RENDER TIMELINE HEADER ====================
  function renderTimelineHeader(): void {
    const monthsContainer = document.getElementById("timeline-months")
    const daysContainer = document.getElementById("timeline-days")

    if (!monthsContainer || !daysContainer) return

    monthsContainer.innerHTML = ""
    daysContainer.innerHTML = ""

    const totalDays = getDaysBetween(timelineStart, timelineEnd)
    let currentDate = new Date(timelineStart)
    let currentMonth = -1
    let monthStartDay = 0

    for (let i = 0; i <= totalDays; i++) {
      const date = addDays(timelineStart, i)

      // Month cells
      if (date.getMonth() !== currentMonth) {
        if (currentMonth !== -1) {
          const monthWidth = (i - monthStartDay) * DAY_WIDTH
          const monthCell = document.createElement("div")
          monthCell.className = "month-cell"
          monthCell.style.width = `${monthWidth}px`
          monthCell.style.minWidth = `${monthWidth}px`
          monthCell.textContent = getMonthName(addDays(timelineStart, monthStartDay))
          monthsContainer.appendChild(monthCell)
        }
        currentMonth = date.getMonth()
        monthStartDay = i
      }

      // Day cells
      const dayCell = document.createElement("div")
      dayCell.className = "day-cell"
      if (isWeekend(date)) dayCell.classList.add("weekend")
      if (isToday(date)) dayCell.classList.add("today")

      dayCell.innerHTML = `
        <span class="day-name">${getDayName(date)}</span>
        <span class="day-number">${date.getDate()}</span>
      `
      daysContainer.appendChild(dayCell)
    }

    // Add last month
    const lastMonthWidth = (totalDays - monthStartDay + 1) * DAY_WIDTH
    const lastMonthCell = document.createElement("div")
    lastMonthCell.className = "month-cell"
    lastMonthCell.style.width = `${lastMonthWidth}px`
    lastMonthCell.style.minWidth = `${lastMonthWidth}px`
    lastMonthCell.textContent = getMonthName(addDays(timelineStart, monthStartDay))
    monthsContainer.appendChild(lastMonthCell)
  }

  // ==================== RENDER GRID ====================
  function renderGrid(): void {
    const gridBody = document.getElementById("grid-body")
    if (!gridBody) return

    gridBody.innerHTML = ""

    tasks.forEach((task, index) => {
      const start = parseDate(task.start)
      const end = parseDate(task.end)
      const duration = getDaysBetween(start, end) + 1
      const colorIndex = index % 8

      const row = document.createElement("div")
      row.className = "grid-row"
      row.dataset.taskId = String(task.id)

      row.innerHTML = `
        <div class="grid-cell task-name-cell">
          <div class="task-icon color-${colorIndex}"></div>
          <span class="task-text">${task.text}</span>
        </div>
        <div class="grid-cell task-start-cell">${formatDisplayDate(start)}</div>
        <div class="grid-cell task-end-cell">${formatDisplayDate(end)}</div>
        <div class="grid-cell task-duration-cell">${duration}</div>
      `

      gridBody.appendChild(row)
    })
  }

  // ==================== RENDER TIMELINE ====================
  function renderTimeline(): void {
    const timelineBody = document.getElementById("timeline-body")
    if (!timelineBody) return

    timelineBody.innerHTML = ""

    const totalDays = getDaysBetween(timelineStart, timelineEnd)
    const contentWidth = (totalDays + 1) * DAY_WIDTH

    const content = document.createElement("div")
    content.className = "timeline-content"
    content.style.width = `${contentWidth}px`

    // Render grid lines
    for (let i = 0; i <= totalDays; i++) {
      const date = addDays(timelineStart, i)
      const line = document.createElement("div")
      line.className = "timeline-grid-line"
      line.style.left = `${i * DAY_WIDTH}px`

      if (isToday(date)) {
        line.classList.add("today")
      } else if (isWeekend(date)) {
        line.classList.add("weekend")
      }

      content.appendChild(line)
    }

    // Render task rows and bars
    tasks.forEach((task, index) => {
      const row = document.createElement("div")
      row.className = "timeline-row"
      row.dataset.taskId = String(task.id)

      const bar = createTaskBar(task, index)
      row.appendChild(bar)

      content.appendChild(row)
    })

    timelineBody.appendChild(content)

    // Sync scroll
    const gridBody = document.getElementById("grid-body")
    const timelineHeader = document.getElementById("timeline-header")

    timelineBody.addEventListener("scroll", () => {
      if (gridBody) gridBody.scrollTop = timelineBody.scrollTop
      if (timelineHeader) timelineHeader.scrollLeft = timelineBody.scrollLeft
    })

    if (gridBody) {
      gridBody.addEventListener("scroll", () => {
        timelineBody.scrollTop = gridBody.scrollTop
      })
    }
  }

  // ==================== CREATE TASK BAR ====================
  function createTaskBar(task: Task, index: number): HTMLElement {
    const start = parseDate(task.start)
    const end = parseDate(task.end)
    const duration = getDaysBetween(start, end) + 1
    const colorIndex = index % 8

    const left = dateToPixel(start)
    const width = duration * DAY_WIDTH - 4

    const bar = document.createElement("div")
    bar.className = `task-bar color-${colorIndex}`
    bar.dataset.taskId = String(task.id)
    bar.style.left = `${left}px`
    bar.style.width = `${width}px`

    bar.innerHTML = `
      <span class="task-label">${task.text}</span>
      <div class="resize-handle"></div>
    `

    // Add drag & resize handlers
    setupTaskBarInteractions(bar, task)

    return bar
  }

  // ==================== TASK BAR INTERACTIONS ====================
  function setupTaskBarInteractions(bar: HTMLElement, task: Task): void {
    const resizeHandle = bar.querySelector(".resize-handle") as HTMLElement

    let isDragging = false
    let isResizing = false
    let startX: number
    let startLeft: number
    let startWidth: number
    let originalStart: Date
    let originalEnd: Date

    // Tooltip
    const tooltip = document.createElement("div")
    tooltip.className = "task-tooltip"
    document.body.appendChild(tooltip)

    function updateTooltip(e: MouseEvent, start: Date, end: Date): void {
      const duration = getDaysBetween(start, end) + 1
      tooltip.innerHTML = `
        <div class="tooltip-title">${task.text}</div>
        <div class="tooltip-dates">${formatDisplayDate(start)} - ${formatDisplayDate(end)} (${duration} days)</div>
      `
      tooltip.style.left = `${e.clientX + 15}px`
      tooltip.style.top = `${e.clientY + 15}px`
      tooltip.classList.add("visible")
    }

    function hideTooltip(): void {
      tooltip.classList.remove("visible")
    }

    // Mouse enter/leave for tooltip
    bar.addEventListener("mouseenter", (e) => {
      if (!isDragging && !isResizing) {
        updateTooltip(e as MouseEvent, parseDate(task.start), parseDate(task.end))
      }
    })

    bar.addEventListener("mouseleave", () => {
      if (!isDragging && !isResizing) {
        hideTooltip()
      }
    })

    // Drag handling
    bar.addEventListener("mousedown", (e: MouseEvent) => {
      if ((e.target as HTMLElement).classList.contains("resize-handle")) return

      isDragging = true
      bar.classList.add("dragging")
      startX = e.clientX
      startLeft = parseFloat(bar.style.left)
      originalStart = parseDate(task.start)
      originalEnd = parseDate(task.end)

      e.preventDefault()
    })

    // Resize handling
    resizeHandle.addEventListener("mousedown", (e: MouseEvent) => {
      isResizing = true
      bar.classList.add("resizing")
      startX = e.clientX
      startWidth = parseFloat(bar.style.width)
      originalEnd = parseDate(task.end)

      e.preventDefault()
      e.stopPropagation()
    })

    document.addEventListener("mousemove", (e: MouseEvent) => {
      if (isDragging) {
        const deltaX = e.clientX - startX
        const snappedDelta = Math.round(deltaX / DAY_WIDTH) * DAY_WIDTH
        const newLeft = Math.max(0, startLeft + snappedDelta)

        bar.style.left = `${newLeft}px`

        const daysDelta = Math.round(snappedDelta / DAY_WIDTH)
        const newStart = addDays(originalStart, daysDelta)
        const newEnd = addDays(originalEnd, daysDelta)

        updateTooltip(e, newStart, newEnd)
      }

      if (isResizing) {
        const deltaX = e.clientX - startX
        const snappedDelta = Math.round(deltaX / DAY_WIDTH) * DAY_WIDTH
        const newWidth = Math.max(DAY_WIDTH - 4, startWidth + snappedDelta)

        bar.style.width = `${newWidth}px`

        const daysDelta = Math.round(snappedDelta / DAY_WIDTH)
        const newEnd = addDays(originalEnd, daysDelta)

        updateTooltip(e, parseDate(task.start), newEnd)
      }
    })

    document.addEventListener("mouseup", () => {
      if (isDragging) {
        isDragging = false
        bar.classList.remove("dragging")

        const newLeft = parseFloat(bar.style.left)
        const daysDelta = Math.round((newLeft - dateToPixel(originalStart)) / DAY_WIDTH)

        task.start = formatDate(addDays(originalStart, daysDelta))
        task.end = formatDate(addDays(originalEnd, daysDelta))

        updateGridRow(task)
        hideTooltip()
      }

      if (isResizing) {
        isResizing = false
        bar.classList.remove("resizing")

        const newWidth = parseFloat(bar.style.width)
        const newDuration = Math.round((newWidth + 4) / DAY_WIDTH)
        const newEnd = addDays(parseDate(task.start), newDuration - 1)

        if (newEnd >= parseDate(task.start)) {
          task.end = formatDate(newEnd)
        }

        updateGridRow(task)
        hideTooltip()
      }
    })
  }

  // ==================== UPDATE GRID ROW ====================
  function updateGridRow(task: Task): void {
    const gridRow = document.querySelector(`.grid-row[data-task-id="${task.id}"]`)
    if (!gridRow) return

    const start = parseDate(task.start)
    const end = parseDate(task.end)
    const duration = getDaysBetween(start, end) + 1

    const startCell = gridRow.querySelector(".task-start-cell")
    const endCell = gridRow.querySelector(".task-end-cell")
    const durationCell = gridRow.querySelector(".task-duration-cell")

    if (startCell) startCell.textContent = formatDisplayDate(start)
    if (endCell) endCell.textContent = formatDisplayDate(end)
    if (durationCell) durationCell.textContent = String(duration)
  }

  // ==================== UPDATE TODAY DISPLAY ====================
  function updateTodayDisplay(): void {
    const todayElement = document.getElementById("today-date")
    if (todayElement) {
      const today = new Date()
      todayElement.textContent = today.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    }
  }

  // ==================== MAIN RENDER ====================
  function render(): void {
    calculateTimelineRange()
    renderTimelineHeader()
    renderGrid()
    renderTimeline()
    updateTodayDisplay()
  }

  // ==================== GLOBAL API ====================
  function loadGantt(data: Task[]): void {
    tasks = [...data]
    render()
  }

  // Expose to window
  // @ts-ignore
  window.loadGantt = loadGantt

  // Initial render with empty state
  render()
}
