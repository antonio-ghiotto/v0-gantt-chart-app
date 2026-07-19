"use client"

import { useEffect, useRef } from "react"

import { sampleGanttXml } from "@/lib/gantt/sample"
import { tasksToGanttXml } from "@/lib/gantt/xml"
import type { GanttTask } from "@/lib/gantt/types"

export default function GanttPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Inject the Gantt chart HTML and initialize
    containerRef.current.innerHTML = ganttHTML

    // Initialize the Gantt chart
    initGantt()

    async function loadSampleXml() {
      try {
        const response = await fetch("/api/gantt/parse", {
          method: "POST",
          headers: {
            "Content-Type": "application/xml",
            Accept: "application/json",
          },
          body: sampleGanttXml,
        })

        if (!response.ok) {
          throw new Error(await response.text())
        }

        const project = await response.json()
        // @ts-ignore
        window.loadGantt(project.tasks)
      } catch (error) {
        console.error("Errore nel caricamento XML del Gantt", error)
      }
    }

    loadSampleXml()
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
      <h1>Diagramma di Gantt</h1>
      <div class="header-actions">
        <span class="today-indicator">Oggi: <strong id="today-date"></strong></span>
      </div>
    </div>
  </header>
  
  <div class="gantt-toolbar">
    <div class="toolbar-group">
      <button class="toolbar-btn" id="btn-add" title="Aggiungi Attività">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
        <span>Aggiungi</span>
      </button>
      <button class="toolbar-btn" id="btn-edit" title="Modifica Attività">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        <span>Modifica</span>
      </button>
      <button class="toolbar-btn danger" id="btn-delete" title="Elimina Attività">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        <span>Elimina</span>
      </button>
    </div>
    
    <div class="toolbar-separator"></div>
    
    <div class="toolbar-group">
      <button class="toolbar-btn" id="btn-indent" title="Rientra Attività">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 6H11M21 12H11M21 18H11M3 8l4 4-4 4"/></svg>
        <span>Rientra</span>
      </button>
      <button class="toolbar-btn" id="btn-outdent" title="Riduci Rientro">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 6H11M21 12H11M21 18H11M7 8L3 12l4 4"/></svg>
        <span>Riduci</span>
      </button>
    </div>
    
    <div class="toolbar-separator"></div>
    
    <div class="toolbar-group">
      <button class="toolbar-btn" id="btn-expand-all" title="Espandi Tutto">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/><path d="M18 9l-6-6-6 6"/></svg>
        <span>Espandi</span>
      </button>
      <button class="toolbar-btn" id="btn-collapse-all" title="Comprimi Tutto">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/><path d="M6 15l6 6 6-6"/></svg>
        <span>Comprimi</span>
      </button>
    </div>
    
    <div class="toolbar-separator"></div>
    
    <div class="toolbar-group">
      <button class="toolbar-btn" id="btn-zoom-in" title="Zoom Avanti">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>
        <span>Zoom +</span>
      </button>
      <button class="toolbar-btn" id="btn-zoom-out" title="Zoom Indietro">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35M8 11h6"/></svg>
        <span>Zoom -</span>
      </button>
      <div class="zoom-indicator" id="zoom-indicator">Giorno</div>
    </div>
    
    <div class="toolbar-separator"></div>
    
    <div class="toolbar-group">
      <button class="toolbar-btn" id="btn-zoom-fit" title="Adatta alla Vista">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
        <span>Adatta</span>
      </button>
    </div>
    
    <div class="toolbar-separator"></div>
    
    <div class="toolbar-group">
      <button class="toolbar-btn" id="btn-link" title="Collega Attività (Fine-Inizio)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
        <span>Collega</span>
      </button>
      <button class="toolbar-btn" id="btn-unlink" title="Rimuovi Collegamento">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18.84 12.25l1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"/><path d="M5.17 11.75l-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"/><line x1="2" y1="2" x2="22" y2="22"/></svg>
        <span>Scollega</span>
      </button>
    </div>
    
    <div class="toolbar-separator"></div>
    
    <div class="toolbar-group">
      <button class="toolbar-btn" id="btn-toggle-columns" title="Mostra/Nascondi Colonne Date">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>
        <span>Colonne</span>
      </button>
    </div>

    <div class="toolbar-separator"></div>

    <div class="toolbar-group">
      <button class="toolbar-btn" id="btn-export-xml" title="Salva dati in XML">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>
        <span>Salva XML</span>
      </button>
      <button class="toolbar-btn" id="btn-import-xml" title="Carica dati da XML">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></svg>
        <span>Carica XML</span>
      </button>
      <input type="file" id="xml-file-input" accept=".xml,application/xml,text/xml" hidden />
    </div>
    
    <div class="toolbar-separator"></div>
    
    <div class="toolbar-group search-group">
      <div class="search-box">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <input type="text" id="search-input" placeholder="Cerca attività..." />
        <button class="search-clear" id="search-clear" title="Cancella ricerca">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
    </div>
  </div>
  
  <div class="gantt-wrapper">
    <div class="gantt-grid-panel">
      <div class="grid-header" id="grid-header">
        <div class="grid-header-cell task-name-header" data-col="name">Nome Attività<div class="col-resize-handle"></div></div>
        <div class="grid-header-cell task-start-header date-column" data-col="start">Inizio<div class="col-resize-handle"></div></div>
        <div class="grid-header-cell task-end-header date-column" data-col="end">Fine<div class="col-resize-handle"></div></div>
        <div class="grid-header-cell task-duration-header" data-col="duration">Giorni</div>
        <div class="grid-header-cell task-progress-header" data-col="progress">%<div class="col-resize-handle"></div></div>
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

  /* Toolbar */
  .gantt-toolbar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
    border-bottom: 1px solid #e2e8f0;
    flex-wrap: wrap;
  }

  .toolbar-group {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .toolbar-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 12px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 0.8rem;
    font-weight: 500;
    color: #475569;
    cursor: pointer;
    transition: all 0.15s ease;
    white-space: nowrap;
  }

  .toolbar-btn svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  .toolbar-btn:hover {
    background: #f1f5f9;
    border-color: #cbd5e1;
    color: #1e293b;
  }

  .toolbar-btn:active {
    background: #e2e8f0;
    transform: translateY(1px);
  }

  .toolbar-btn.active {
    background: #3b82f6;
    border-color: #2563eb;
    color: white;
  }

  .toolbar-btn.danger:hover {
    background: #fef2f2;
    border-color: #fecaca;
    color: #dc2626;
  }

  .toolbar-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .toolbar-separator {
    width: 1px;
    height: 28px;
    background: #e2e8f0;
    margin: 0 8px;
  }

  .zoom-indicator {
    padding: 6px 12px;
    background: #f1f5f9;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 600;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.025em;
  }

  /* Search Box */
  .search-group {
    margin-left: auto;
  }

  .search-box {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }

  .search-box:focus-within {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59,130,246,0.1);
  }

  .search-box svg {
    width: 16px;
    height: 16px;
    color: #94a3b8;
    flex-shrink: 0;
  }

  .search-box input {
    border: none;
    outline: none;
    font-size: 0.8rem;
    width: 160px;
    color: #1e293b;
    background: transparent;
  }

  .search-box input::placeholder {
    color: #94a3b8;
  }

  .search-clear {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    border: none;
    background: transparent;
    cursor: pointer;
    color: #94a3b8;
    padding: 0;
    border-radius: 50%;
    transition: all 0.15s ease;
    opacity: 0;
  }

  .search-clear.visible {
    opacity: 1;
  }

  .search-clear:hover {
    background: #f1f5f9;
    color: #64748b;
  }

  .search-clear svg {
    width: 12px;
    height: 12px;
  }

  /* Column Resize Handle */
  .col-resize-handle {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 6px;
    cursor: col-resize;
    background: transparent;
    transition: background-color 0.15s ease;
  }

  .col-resize-handle:hover,
  .col-resize-handle.resizing {
    background: #3b82f6;
  }

  .grid-header-cell {
    position: relative;
  }

  /* Modal Styles */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transition: all 0.2s ease;
  }

  .modal-overlay.visible {
    opacity: 1;
    visibility: visible;
  }

  .modal {
    background: white;
    border-radius: 12px;
    box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
    width: 100%;
    max-width: 420px;
    transform: scale(0.95);
    transition: transform 0.2s ease;
  }

  .modal-overlay.visible .modal {
    transform: scale(1);
  }

  .modal-header {
    padding: 20px 24px;
    border-bottom: 1px solid #e2e8f0;
  }

  .modal-header h2 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1e293b;
  }

  .modal-body {
    padding: 24px;
  }

  .form-group {
    margin-bottom: 16px;
  }

  .form-group label {
    display: block;
    font-size: 0.875rem;
    font-weight: 500;
    color: #475569;
    margin-bottom: 6px;
  }

  .form-group input {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 0.875rem;
    color: #1e293b;
    transition: border-color 0.15s ease;
  }

  .form-group input:focus,
  .form-group select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59,130,246,0.1);
  }

  .form-group select {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 0.875rem;
    color: #1e293b;
    background: white;
    cursor: pointer;
  }

  .form-row {
    display: flex;
    gap: 12px;
  }

  .form-row .form-group {
    flex: 1;
  }

  .color-picker-grid {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .color-option {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    cursor: pointer;
    border: 2px solid transparent;
    transition: all 0.15s ease;
  }

  .color-option:hover {
    transform: scale(1.1);
  }

  .color-option.selected {
    border-color: #1e293b;
    box-shadow: 0 0 0 2px white, 0 0 0 4px #3b82f6;
  }

  .color-option.c0 { background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); }
  .color-option.c1 { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
  .color-option.c2 { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); }
  .color-option.c3 { background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); }
  .color-option.c4 { background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); }
  .color-option.c5 { background: linear-gradient(135deg, #ec4899 0%, #db2777 100%); }
  .color-option.c6 { background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); }
  .color-option.c7 { background: linear-gradient(135deg, #84cc16 0%, #65a30d 100%); }

  .modal.wide {
    max-width: 520px;
  }

  .form-group input[type="range"] {
    padding: 0;
    height: 6px;
    border-radius: 3px;
    -webkit-appearance: none;
    background: #e2e8f0;
  }

  .form-group input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  }

  .range-value {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 4px;
  }

  .range-value span {
    font-size: 0.75rem;
    color: #64748b;
  }

  .range-value .current-value {
    font-weight: 600;
    color: #3b82f6;
  }

  .modal-footer {
    padding: 16px 24px;
    border-top: 1px solid #e2e8f0;
    display: flex;
    justify-content: flex-end;
    gap: 12px;
  }

  .modal-btn {
    padding: 10px 20px;
    border-radius: 6px;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .modal-btn-cancel {
    background: white;
    border: 1px solid #e2e8f0;
    color: #64748b;
  }

  .modal-btn-cancel:hover {
    background: #f8fafc;
    border-color: #cbd5e1;
  }

  .modal-btn-primary {
    background: #3b82f6;
    border: 1px solid #2563eb;
    color: white;
  }

  .modal-btn-primary:hover {
    background: #2563eb;
  }

  .modal-btn-danger {
    background: #ef4444;
    border: 1px solid #dc2626;
    color: white;
  }

  .modal-btn-danger:hover {
    background: #dc2626;
  }

  .gantt-wrapper {
    flex: 1;
    display: flex;
    overflow: hidden;
    border-top: 1px solid #e2e8f0;
  }

  /* Grid Panel */
  .gantt-grid-panel {
    width: 420px;
    min-width: 420px;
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

  .grid-row.selected {
    background-color: #dbeafe !important;
  }

  .grid-row.collapsed {
    display: none;
  }

  .grid-row.summary-row {
    font-weight: 600;
    background-color: #f1f5f9;
  }

  .grid-row.summary-row:hover {
    background-color: #e2e8f0;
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

  .task-name-cell .expand-btn {
    width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 4px;
    cursor: pointer;
    color: #64748b;
    transition: transform 0.15s ease;
    flex-shrink: 0;
  }

  .task-name-cell .expand-btn:hover {
    color: #1e293b;
  }

  .task-name-cell .expand-btn.collapsed {
    transform: rotate(-90deg);
  }

  .task-name-cell .expand-btn svg {
    width: 14px;
    height: 14px;
  }

  .task-name-cell .expand-placeholder {
    width: 18px;
    margin-right: 4px;
    flex-shrink: 0;
  }

  .task-name-cell .indent-spacer {
    width: 20px;
    flex-shrink: 0;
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
    justify-content: center;
  }

  .task-progress-header {
    width: 50px;
    border-right: none;
  }

  .task-progress-cell {
    width: 50px;
    font-size: 0.8rem;
    color: #64748b;
    font-weight: 600;
    border-right: none;
    justify-content: center;
  }

  .progress-badge {
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 0.7rem;
    font-weight: 600;
  }

  .progress-badge.low { background: #fee2e2; color: #dc2626; }
  .progress-badge.medium { background: #fef3c7; color: #d97706; }
  .progress-badge.high { background: #dcfce7; color: #16a34a; }
  .progress-badge.complete { background: #dbeafe; color: #2563eb; }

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

  .timeline-row.selected {
    background-color: #dbeafe !important;
  }

  .timeline-row.collapsed {
    display: none;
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

  .task-bar .progress-fill {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    background: rgba(255,255,255,0.25);
    border-radius: 6px 0 0 6px;
    pointer-events: none;
  }

  .task-bar .progress-fill.complete {
    border-radius: 6px;
  }

  /* Drag row indicator */
  .grid-row.drag-over {
    background-color: #bfdbfe !important;
    border-top: 2px solid #3b82f6;
  }

  .grid-row.dragging-row {
    opacity: 0.5;
  }

  /* Highlight search match */
  .grid-row.search-match {
    background-color: #fef9c3 !important;
  }

  .grid-row.search-match.selected {
    background-color: #fde68a !important;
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

  /* Summary Bar (Parent Tasks) */
  .task-bar.summary-bar {
    height: 12px;
    top: 16px;
    border-radius: 0;
    background: linear-gradient(180deg, #374151 0%, #1f2937 100%) !important;
    box-shadow: none;
  }

  .task-bar.summary-bar::before,
  .task-bar.summary-bar::after {
    content: '';
    position: absolute;
    bottom: 0;
    width: 0;
    height: 0;
    border-style: solid;
  }

  .task-bar.summary-bar::before {
    left: 0;
    border-width: 0 6px 8px 0;
    border-color: transparent #374151 transparent transparent;
    transform: translateY(100%);
  }

  .task-bar.summary-bar::after {
    right: 0;
    border-width: 0 0 8px 6px;
    border-color: transparent transparent transparent #374151;
    transform: translateY(100%);
  }

  .task-bar.summary-bar .task-label {
    display: none;
  }

  .task-bar.summary-bar .resize-handle {
    display: none;
  }

  /* Dependency Lines */
  .dependency-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
  }

  .dependency-line {
    fill: none;
    stroke: #64748b;
    stroke-width: 1.5;
  }

  .dependency-arrow {
    fill: #64748b;
  }

  /* Hidden columns */
  .gantt-container.hide-date-columns .date-column {
    display: none !important;
  }

  .gantt-container.hide-date-columns .task-start-cell,
  .gantt-container.hide-date-columns .task-end-cell {
    display: none !important;
  }

  .gantt-container.hide-date-columns .gantt-grid-panel {
    width: 280px;
    min-width: 280px;
  }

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
  type Task = GanttTask

  let tasks: Task[] = []
  let selectedTaskId: number | null = null
  let linkSourceId: number | null = null
  let showDateColumns = true
  let searchTerm = ''
  let draggedTaskId: number | null = null
  
  // Column widths
  let columnWidths = {
    name: 180,
    start: 85,
    end: 85,
    duration: 50,
    progress: 50
  }
  let timelineStart: Date
  let timelineEnd: Date
  let dayWidth = 40
  let zoomLevel: 'day' | 'week' | 'month' = 'day'
  const ROW_HEIGHT = 44
  const ZOOM_LEVELS = {
    day: { width: 40, label: 'Giorno' },
    week: { width: 20, label: 'Settimana' },
    month: { width: 8, label: 'Mese' }
  }
  const ZOOM_ORDER: Array<'day' | 'week' | 'month'> = ['day', 'week', 'month']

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
    const year = String(date.getFullYear()).slice(-2)
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    return `${day}/${month}/${year}`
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
    return days * dayWidth
  }

  function pixelToDate(pixel: number): Date {
    const days = Math.round(pixel / dayWidth)
    return addDays(timelineStart, days)
  }

  function getVisibleTasks(): Task[] {
    const visible: Task[] = []
    const collapsedParents = new Set<number>()
    
    tasks.forEach(task => {
      if (task.expanded === false) {
        collapsedParents.add(task.id)
      }
    })
    
    tasks.forEach(task => {
      let isVisible = true
      if (task.parent) {
        // Check if any ancestor is collapsed
        let currentParentId: number | undefined = task.parent
        while (currentParentId) {
          if (collapsedParents.has(currentParentId)) {
            isVisible = false
            break
          }
          const parentTask = tasks.find(t => t.id === currentParentId)
          currentParentId = parentTask?.parent
        }
      }
      if (isVisible) {
        visible.push(task)
      }
    })
    
    return visible
  }

  function matchesSearch(task: Task): boolean {
    if (!searchTerm) return false
    return task.text.toLowerCase().includes(searchTerm.toLowerCase())
  }

  function escapeHtml(value: string): string {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
  }

  function getProgressClass(progress: number): string {
    if (progress >= 100) return 'complete'
    if (progress >= 70) return 'high'
    if (progress >= 30) return 'medium'
    return 'low'
  }

  function hasChildren(taskId: number): boolean {
    return tasks.some(t => t.parent === taskId)
  }

  function getNextId(): number {
    return Math.max(...tasks.map(t => t.id), 0) + 1
  }

  function getSummaryDates(taskId: number): { start: Date, end: Date } | null {
    const children = tasks.filter(t => t.parent === taskId)
    if (children.length === 0) return null
    
    let minStart = parseDate(children[0].start)
    let maxEnd = parseDate(children[0].end)
    
    children.forEach(child => {
      const childStart = parseDate(child.start)
      const childEnd = parseDate(child.end)
      // Recursively get children dates
      const childSummary = getSummaryDates(child.id)
      if (childSummary) {
        if (childSummary.start < minStart) minStart = childSummary.start
        if (childSummary.end > maxEnd) maxEnd = childSummary.end
      } else {
        if (childStart < minStart) minStart = childStart
        if (childEnd > maxEnd) maxEnd = childEnd
      }
    })
    
    return { start: minStart, end: maxEnd }
  }

  function getTaskRowIndex(taskId: number): number {
    const visibleTasks = getVisibleTasks()
    return visibleTasks.findIndex(t => t.id === taskId)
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
    return date.toLocaleDateString("it-IT", { month: "long", year: "numeric" })
  }

  function getDayName(date: Date): string {
    return date.toLocaleDateString("it-IT", { weekday: "short" }).substring(0, 2)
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
          const monthWidth = (i - monthStartDay) * dayWidth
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
      dayCell.style.width = `${dayWidth}px`
      dayCell.style.minWidth = `${dayWidth}px`
      if (isWeekend(date)) dayCell.classList.add("weekend")
      if (isToday(date)) dayCell.classList.add("today")

      if (dayWidth >= 30) {
        dayCell.innerHTML = `
          <span class="day-name">${getDayName(date)}</span>
          <span class="day-number">${date.getDate()}</span>
        `
      } else if (dayWidth >= 15) {
        dayCell.innerHTML = `<span class="day-number">${date.getDate()}</span>`
      } else {
        dayCell.innerHTML = date.getDate() === 1 ? `<span class="day-number">1</span>` : ''
      }
      daysContainer.appendChild(dayCell)
    }

    // Add last month
    const lastMonthWidth = (totalDays - monthStartDay + 1) * dayWidth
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
    const visibleTasks = getVisibleTasks()

    visibleTasks.forEach((task, index) => {
      const hasChildTasks = hasChildren(task.id)
      
      // For parent tasks, calculate dates from children
      let displayStart: Date
      let displayEnd: Date
      if (hasChildTasks) {
        const summaryDates = getSummaryDates(task.id)
        displayStart = summaryDates ? summaryDates.start : parseDate(task.start)
        displayEnd = summaryDates ? summaryDates.end : parseDate(task.end)
      } else {
        displayStart = parseDate(task.start)
        displayEnd = parseDate(task.end)
      }
      
      const duration = getDaysBetween(displayStart, displayEnd) + 1
      const colorIndex = task.color !== undefined ? task.color : (tasks.indexOf(task) % 8)
      const level = task.level || 0
      const progress = task.progress || 0

      const row = document.createElement("div")
      row.className = "grid-row"
      if (hasChildTasks) row.classList.add("summary-row")
      if (task.id === selectedTaskId) row.classList.add("selected")
      if (matchesSearch(task)) row.classList.add("search-match")
      row.dataset.taskId = String(task.id)
      row.draggable = true

      // Build indent spacers
      let indentHTML = ''
      for (let i = 0; i < level; i++) {
        indentHTML += '<div class="indent-spacer"></div>'
      }

      // Expand button or placeholder
      let expandHTML = ''
      if (hasChildTasks) {
        const isCollapsed = task.expanded === false
        expandHTML = `<div class="expand-btn ${isCollapsed ? 'collapsed' : ''}" data-task-id="${task.id}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
        </div>`
      } else {
        expandHTML = '<div class="expand-placeholder"></div>'
      }

      row.innerHTML = `
        <div class="grid-cell task-name-cell" style="min-width: ${columnWidths.name}px">
          ${indentHTML}
          ${expandHTML}
          <div class="task-icon color-${colorIndex}"></div>
          <span class="task-text">${escapeHtml(task.text)}</span>
        </div>
        <div class="grid-cell task-start-cell date-column" style="width: ${columnWidths.start}px">${formatDisplayDate(displayStart)}</div>
        <div class="grid-cell task-end-cell date-column" style="width: ${columnWidths.end}px">${formatDisplayDate(displayEnd)}</div>
        <div class="grid-cell task-duration-cell" style="width: ${columnWidths.duration}px">${duration}</div>
        <div class="grid-cell task-progress-cell" style="width: ${columnWidths.progress}px">
          <span class="progress-badge ${getProgressClass(progress)}">${progress}%</span>
        </div>
      `

      // Click to select
      row.addEventListener('click', (e) => {
        if ((e.target as HTMLElement).closest('.expand-btn')) return
        selectTask(task.id)
      })

      // Drag handlers for moving tasks between parents
      row.addEventListener('dragstart', (e) => {
        draggedTaskId = task.id
        row.classList.add('dragging-row')
        e.dataTransfer?.setData('text/plain', String(task.id))
      })

      row.addEventListener('dragend', () => {
        draggedTaskId = null
        row.classList.remove('dragging-row')
        document.querySelectorAll('.grid-row.drag-over').forEach(r => r.classList.remove('drag-over'))
      })

      row.addEventListener('dragover', (e) => {
        e.preventDefault()
        if (draggedTaskId && draggedTaskId !== task.id) {
          row.classList.add('drag-over')
        }
      })

      row.addEventListener('dragleave', () => {
        row.classList.remove('drag-over')
      })

      row.addEventListener('drop', (e) => {
        e.preventDefault()
        row.classList.remove('drag-over')
        if (draggedTaskId && draggedTaskId !== task.id) {
          moveTaskToParent(draggedTaskId, task.id)
        }
      })

      // Expand/collapse click
      const expandBtn = row.querySelector('.expand-btn')
      if (expandBtn) {
        expandBtn.addEventListener('click', () => {
          toggleExpand(task.id)
        })
      }

      gridBody.appendChild(row)
    })
  }

  function selectTask(taskId: number | null): void {
    selectedTaskId = taskId
    
    // Update grid selection
    document.querySelectorAll('.grid-row').forEach(row => {
      row.classList.toggle('selected', (row as HTMLElement).dataset.taskId === String(taskId))
    })
    
    // Update timeline selection
    document.querySelectorAll('.timeline-row').forEach(row => {
      row.classList.toggle('selected', (row as HTMLElement).dataset.taskId === String(taskId))
    })
  }

  function toggleExpand(taskId: number): void {
    const task = tasks.find(t => t.id === taskId)
    if (task) {
      task.expanded = task.expanded === false ? true : false
      render()
    }
  }

  function expandAll(): void {
    tasks.forEach(task => {
      if (hasChildren(task.id)) {
        task.expanded = true
      }
    })
    render()
  }

  function collapseAll(): void {
    tasks.forEach(task => {
      if (hasChildren(task.id)) {
        task.expanded = false
      }
    })
    render()
  }

  function moveTaskToParent(taskId: number, newParentId: number): void {
    const task = tasks.find(t => t.id === taskId)
    const newParent = tasks.find(t => t.id === newParentId)
    if (!task || !newParent) return
    
    // Prevent moving a task to its own descendant
    let checkParent: number | undefined = newParentId
    while (checkParent) {
      if (checkParent === taskId) return // Would create circular reference
      const parent = tasks.find(t => t.id === checkParent)
      checkParent = parent?.parent
    }
    
    // Update task parent and level
    task.parent = newParentId
    task.level = (newParent.level || 0) + 1
    
    // Ensure the new parent is expanded
    newParent.expanded = true
    
    // Also update all children of the moved task
    function updateChildLevels(parentId: number, parentLevel: number) {
      tasks.filter(t => t.parent === parentId).forEach(child => {
        child.level = parentLevel + 1
        updateChildLevels(child.id, child.level)
      })
    }
    updateChildLevels(taskId, task.level)
    
    render()
  }

  // ==================== RENDER TIMELINE ====================
  function renderTimeline(): void {
    const timelineBody = document.getElementById("timeline-body")
    if (!timelineBody) return

    timelineBody.innerHTML = ""

    const totalDays = getDaysBetween(timelineStart, timelineEnd)
    const contentWidth = (totalDays + 1) * dayWidth
    const visibleTasks = getVisibleTasks()

    const content = document.createElement("div")
    content.className = "timeline-content"
    content.style.width = `${contentWidth}px`

    // Render grid lines
    for (let i = 0; i <= totalDays; i++) {
      const date = addDays(timelineStart, i)
      const line = document.createElement("div")
      line.className = "timeline-grid-line"
      line.style.left = `${i * dayWidth}px`

      if (isToday(date)) {
        line.classList.add("today")
      } else if (isWeekend(date)) {
        line.classList.add("weekend")
        line.style.width = `${dayWidth}px`
      }

      content.appendChild(line)
    }

    // Render task rows and bars
    visibleTasks.forEach((task) => {
      const index = tasks.indexOf(task)
      const row = document.createElement("div")
      row.className = "timeline-row"
      if (task.id === selectedTaskId) row.classList.add("selected")
      row.dataset.taskId = String(task.id)

      const bar = createTaskBar(task, index)
      row.appendChild(bar)

      // Click to select
      row.addEventListener('click', (e) => {
        if ((e.target as HTMLElement).closest('.task-bar')) return
        selectTask(task.id)
      })

      content.appendChild(row)
    })

    // Render dependency lines
    renderDependencyLines(content, visibleTasks)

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
    const hasChildTasks = hasChildren(task.id)
    
    // For parent tasks, calculate dates from children
    let displayStart: Date
    let displayEnd: Date
    if (hasChildTasks) {
      const summaryDates = getSummaryDates(task.id)
      displayStart = summaryDates ? summaryDates.start : parseDate(task.start)
      displayEnd = summaryDates ? summaryDates.end : parseDate(task.end)
    } else {
      displayStart = parseDate(task.start)
      displayEnd = parseDate(task.end)
    }
    
    const duration = getDaysBetween(displayStart, displayEnd) + 1
    const colorIndex = index % 8

    const left = dateToPixel(displayStart)
    const width = Math.max(duration * dayWidth - 4, 4)

    const bar = document.createElement("div")
    bar.className = `task-bar color-${colorIndex}`
    if (hasChildTasks) bar.classList.add('summary-bar')
    bar.dataset.taskId = String(task.id)
    bar.style.left = `${left}px`
    bar.style.width = `${width}px`

    bar.innerHTML = `
      <span class="task-label">${dayWidth >= 15 ? escapeHtml(task.text) : ''}</span>
      <div class="resize-handle"></div>
    `

    // Only add drag & resize handlers for non-summary tasks
    if (!hasChildTasks) {
      setupTaskBarInteractions(bar, task)
    }

    return bar
  }

  // ==================== RENDER DEPENDENCY LINES ====================
  function renderDependencyLines(content: HTMLElement, visibleTasks: Task[]): void {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
    svg.classList.add("dependency-layer")
    svg.style.width = content.style.width
    svg.style.height = `${visibleTasks.length * ROW_HEIGHT}px`
    
    // Create arrow marker
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs")
    const marker = document.createElementNS("http://www.w3.org/2000/svg", "marker")
    marker.setAttribute("id", "arrowhead")
    marker.setAttribute("markerWidth", "10")
    marker.setAttribute("markerHeight", "7")
    marker.setAttribute("refX", "9")
    marker.setAttribute("refY", "3.5")
    marker.setAttribute("orient", "auto")
    const polygon = document.createElementNS("http://www.w3.org/2000/svg", "polygon")
    polygon.setAttribute("points", "0 0, 10 3.5, 0 7")
    polygon.classList.add("dependency-arrow")
    marker.appendChild(polygon)
    defs.appendChild(marker)
    svg.appendChild(defs)
    
    visibleTasks.forEach((task, taskIndex) => {
      if (!task.dependencies || task.dependencies.length === 0) return
      
      task.dependencies.forEach(depId => {
        const depTask = tasks.find(t => t.id === depId)
        if (!depTask) return
        
        const depIndex = visibleTasks.findIndex(t => t.id === depId)
        if (depIndex === -1) return // Dependency not visible
        
        // Get source task end position (right side of bar)
        const depHasChildren = hasChildren(depTask.id)
        let depEnd: Date
        if (depHasChildren) {
          const summaryDates = getSummaryDates(depTask.id)
          depEnd = summaryDates ? summaryDates.end : parseDate(depTask.end)
        } else {
          depEnd = parseDate(depTask.end)
        }
        
        // Get target task start position (left side of bar)
        const taskHasChildren = hasChildren(task.id)
        let taskStart: Date
        if (taskHasChildren) {
          const summaryDates = getSummaryDates(task.id)
          taskStart = summaryDates ? summaryDates.start : parseDate(task.start)
        } else {
          taskStart = parseDate(task.start)
        }
        
        // Start from end of source task bar (right edge)
        const depDuration = getDaysBetween(parseDate(depTask.start), depEnd) + 1
        const startX = dateToPixel(depHasChildren ? (getSummaryDates(depTask.id)?.start || parseDate(depTask.start)) : parseDate(depTask.start)) + depDuration * dayWidth - 4
        const startY = depIndex * ROW_HEIGHT + ROW_HEIGHT / 2
        
        // End at start of target task bar (left edge)
        const endX = dateToPixel(taskStart) + 2
        const endY = taskIndex * ROW_HEIGHT + ROW_HEIGHT / 2
        
        // Create path for the dependency line
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path")
        
        // Calculate control points for smooth curve
        const midX = startX + 15
        
        let d: string
        if (endX > startX + 20) {
          // Simple horizontal then vertical path
          d = `M ${startX} ${startY} H ${midX} V ${endY} H ${endX}`
        } else {
          // Need to go around
          const detourX = startX + 20
          const detourY = startY + (endY > startY ? ROW_HEIGHT / 2 + 5 : -ROW_HEIGHT / 2 - 5)
          d = `M ${startX} ${startY} H ${detourX} V ${detourY} H ${endX - 15} V ${endY} H ${endX}`
        }
        
        path.setAttribute("d", d)
        path.classList.add("dependency-line")
        path.setAttribute("marker-end", "url(#arrowhead)")
        
        svg.appendChild(path)
      })
    })
    
    content.appendChild(svg)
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
        <div class="tooltip-title">${escapeHtml(task.text)}</div>
        <div class="tooltip-dates">${formatDisplayDate(start)} - ${formatDisplayDate(end)} (${duration} giorni)</div>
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
        const snappedDelta = Math.round(deltaX / dayWidth) * dayWidth
        const newLeft = Math.max(0, startLeft + snappedDelta)

        bar.style.left = `${newLeft}px`

        const daysDelta = Math.round(snappedDelta / dayWidth)
        const newStart = addDays(originalStart, daysDelta)
        const newEnd = addDays(originalEnd, daysDelta)

        updateTooltip(e, newStart, newEnd)
      }

      if (isResizing) {
        const deltaX = e.clientX - startX
        const snappedDelta = Math.round(deltaX / dayWidth) * dayWidth
        const newWidth = Math.max(dayWidth - 4, startWidth + snappedDelta)

        bar.style.width = `${newWidth}px`

        const daysDelta = Math.round(snappedDelta / dayWidth)
        const newEnd = addDays(originalEnd, daysDelta)

        updateTooltip(e, parseDate(task.start), newEnd)
      }
    })

    document.addEventListener("mouseup", () => {
      if (isDragging) {
        isDragging = false
        bar.classList.remove("dragging")

        const newLeft = parseFloat(bar.style.left)
        const daysDelta = Math.round((newLeft - dateToPixel(originalStart)) / dayWidth)

        task.start = formatDate(addDays(originalStart, daysDelta))
        task.end = formatDate(addDays(originalEnd, daysDelta))

        updateGridRow(task)
        hideTooltip()
      }

      if (isResizing) {
        isResizing = false
        bar.classList.remove("resizing")

        const newWidth = parseFloat(bar.style.width)
        const newDuration = Math.round((newWidth + 4) / dayWidth)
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
    
    // Update parent summary bars if this task has a parent
    if (task.parent) {
      render() // Re-render to update parent summary
    }
  }

  // ==================== UPDATE TODAY DISPLAY ====================
  function updateTodayDisplay(): void {
    const todayElement = document.getElementById("today-date")
    if (todayElement) {
      const today = new Date()
      todayElement.textContent = today.toLocaleDateString("it-IT", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    }
  }

  function updateZoomIndicator(): void {
    const indicator = document.getElementById("zoom-indicator")
    if (indicator) {
      indicator.textContent = ZOOM_LEVELS[zoomLevel].label
    }
  }

  // ==================== MAIN RENDER ====================
  function render(): void {
    calculateTimelineRange()
    renderTimelineHeader()
    renderGrid()
    renderTimeline()
    updateTodayDisplay()
    updateZoomIndicator()
  }

  // ==================== ZOOM FUNCTIONS ====================
  function zoomIn(): void {
    const currentIndex = ZOOM_ORDER.indexOf(zoomLevel)
    if (currentIndex > 0) {
      zoomLevel = ZOOM_ORDER[currentIndex - 1]
      dayWidth = ZOOM_LEVELS[zoomLevel].width
      render()
    }
  }

  function zoomOut(): void {
    const currentIndex = ZOOM_ORDER.indexOf(zoomLevel)
    if (currentIndex < ZOOM_ORDER.length - 1) {
      zoomLevel = ZOOM_ORDER[currentIndex + 1]
      dayWidth = ZOOM_LEVELS[zoomLevel].width
      render()
    }
  }

  function zoomToFit(): void {
    if (tasks.length === 0) return
    
    const timelinePanel = document.querySelector('.gantt-timeline-panel')
    if (!timelinePanel) return
    
    const availableWidth = timelinePanel.clientWidth - 40
    const totalDays = getDaysBetween(timelineStart, timelineEnd) + 1
    
    const idealWidth = availableWidth / totalDays
    
    if (idealWidth >= 30) {
      zoomLevel = 'day'
      dayWidth = 40
    } else if (idealWidth >= 12) {
      zoomLevel = 'week'
      dayWidth = 20
    } else {
      zoomLevel = 'month'
      dayWidth = 8
    }
    
    render()
  }

  // ==================== INDENT/OUTDENT ====================
  function indentTask(): void {
    if (!selectedTaskId) return
    
    const taskIndex = tasks.findIndex(t => t.id === selectedTaskId)
    if (taskIndex <= 0) return
    
    const task = tasks[taskIndex]
    const prevTask = tasks[taskIndex - 1]
    
    // Can only indent if previous task exists and would become parent
    const currentLevel = task.level || 0
    const prevLevel = prevTask.level || 0
    
    if (currentLevel <= prevLevel + 1) {
      task.level = (task.level || 0) + 1
      task.parent = prevTask.id
      render()
    }
  }

  function outdentTask(): void {
    if (!selectedTaskId) return
    
    const task = tasks.find(t => t.id === selectedTaskId)
    if (!task || !task.level || task.level === 0) return
    
    task.level = task.level - 1
    
    // Find new parent (if any)
    if (task.level === 0) {
      delete task.parent
    } else {
      // Find the nearest ancestor at level - 1
      const taskIndex = tasks.indexOf(task)
      for (let i = taskIndex - 1; i >= 0; i--) {
        const potentialParent = tasks[i]
        if ((potentialParent.level || 0) === task.level - 1) {
          task.parent = potentialParent.id
          break
        }
      }
    }
    
    render()
  }

  // ==================== CRUD OPERATIONS ====================
  function showModal(title: string, task?: Task): void {
    const overlay = document.createElement('div')
    overlay.className = 'modal-overlay'
    overlay.id = 'task-modal'
    
    const today = new Date()
    const defaultStart = formatDate(today)
    const defaultEnd = formatDate(addDays(today, 3))
    
    overlay.innerHTML = `
      <div class="modal">
        <div class="modal-header">
          <h2>${title}</h2>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label for="task-name">Nome Attività</label>
            <input type="text" id="task-name" value="${task ? escapeHtml(task.text) : ''}" placeholder="Inserisci il nome dell'attività">
          </div>
          <div class="form-group">
            <label for="task-start">Data Inizio</label>
            <input type="date" id="task-start" value="${task?.start || defaultStart}">
          </div>
          <div class="form-group">
            <label for="task-end">Data Fine</label>
            <input type="date" id="task-end" value="${task?.end || defaultEnd}">
          </div>
        </div>
        <div class="modal-footer">
          <button class="modal-btn modal-btn-cancel" id="modal-cancel">Annulla</button>
          <button class="modal-btn modal-btn-primary" id="modal-save">Salva</button>
        </div>
      </div>
    `
    
    document.body.appendChild(overlay)
    requestAnimationFrame(() => overlay.classList.add('visible'))
    
    const nameInput = document.getElementById('task-name') as HTMLInputElement
    nameInput?.focus()
    
    document.getElementById('modal-cancel')?.addEventListener('click', closeModal)
    document.getElementById('modal-save')?.addEventListener('click', () => {
      const name = (document.getElementById('task-name') as HTMLInputElement)?.value
      const start = (document.getElementById('task-start') as HTMLInputElement)?.value
      const end = (document.getElementById('task-end') as HTMLInputElement)?.value
      
      if (!name || !start || !end) {
        alert('Compila tutti i campi')
        return
      }
      
      if (task) {
        // Edit existing
        task.text = name
        task.start = start
        task.end = end
      } else {
        // Add new
        const newTask: Task = {
          id: getNextId(),
          text: name,
          start,
          end,
          level: 0
        }
        tasks.push(newTask)
        selectedTaskId = newTask.id
      }
      
      closeModal()
      render()
    })
    
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal()
    })
  }

  function closeModal(): void {
    const modal = document.getElementById('task-modal')
    if (modal) {
      modal.classList.remove('visible')
      setTimeout(() => modal.remove(), 200)
    }
  }

  function showDeleteConfirm(): void {
    if (!selectedTaskId) return
    
    const task = tasks.find(t => t.id === selectedTaskId)
    if (!task) return
    
    const overlay = document.createElement('div')
    overlay.className = 'modal-overlay'
    overlay.id = 'delete-modal'
    
    overlay.innerHTML = `
      <div class="modal">
        <div class="modal-header">
          <h2>Conferma Eliminazione</h2>
        </div>
        <div class="modal-body">
          <p>Sei sicuro di voler eliminare "<strong>${escapeHtml(task.text)}</strong>"?</p>
        </div>
        <div class="modal-footer">
          <button class="modal-btn modal-btn-cancel" id="delete-cancel">Annulla</button>
          <button class="modal-btn modal-btn-danger" id="delete-confirm">Elimina</button>
        </div>
      </div>
    `
    
    document.body.appendChild(overlay)
    requestAnimationFrame(() => overlay.classList.add('visible'))
    
    document.getElementById('delete-cancel')?.addEventListener('click', () => {
      closeDeleteModal()
    })
    
    document.getElementById('delete-confirm')?.addEventListener('click', () => {
      deleteTask(selectedTaskId!)
      closeDeleteModal()
    })
    
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeDeleteModal()
    })
  }

  function closeDeleteModal(): void {
    const modal = document.getElementById('delete-modal')
    if (modal) {
      modal.classList.remove('visible')
      setTimeout(() => modal.remove(), 200)
    }
  }

  function deleteTask(taskId: number): void {
    // Also delete children
    const childrenIds = tasks.filter(t => t.parent === taskId).map(t => t.id)
    childrenIds.forEach(childId => deleteTask(childId))
    
    tasks = tasks.filter(t => t.id !== taskId)
    selectedTaskId = null
    render()
  }

  function addTask(): void {
    showModal('Aggiungi Attività')
  }

  function editTask(): void {
    if (!selectedTaskId) return
    const task = tasks.find(t => t.id === selectedTaskId)
    if (task) {
      showModal('Modifica Attività', task)
    }
  }

  // ==================== LINK TASKS ====================
  function startLink(): void {
    if (!selectedTaskId) {
      alert('Seleziona prima l\'attività di origine')
      return
    }
    linkSourceId = selectedTaskId
    document.getElementById('btn-link')?.classList.add('active')
    alert('Ora seleziona l\'attività di destinazione e premi di nuovo "Collega"')
  }

  function completeLink(): void {
    if (!linkSourceId || !selectedTaskId || linkSourceId === selectedTaskId) {
      linkSourceId = null
      document.getElementById('btn-link')?.classList.remove('active')
      return
    }
    
    const targetTask = tasks.find(t => t.id === selectedTaskId)
    if (!targetTask) return
    
    // Add dependency
    if (!targetTask.dependencies) {
      targetTask.dependencies = []
    }
    
    if (!targetTask.dependencies.includes(linkSourceId)) {
      targetTask.dependencies.push(linkSourceId)
    }
    
    linkSourceId = null
    document.getElementById('btn-link')?.classList.remove('active')
    render()
  }

  function handleLink(): void {
    if (linkSourceId) {
      completeLink()
    } else {
      startLink()
    }
  }

  function unlinkTask(): void {
    if (!selectedTaskId) return
    
    const task = tasks.find(t => t.id === selectedTaskId)
    if (task && task.dependencies) {
      task.dependencies = []
      render()
    }
  }

  function toggleDateColumns(): void {
    showDateColumns = !showDateColumns
    const container = document.querySelector('.gantt-container')
    if (container) {
      container.classList.toggle('hide-date-columns', !showDateColumns)
    }
    document.getElementById('btn-toggle-columns')?.classList.toggle('active', !showDateColumns)
  }

  // ==================== XML IMPORT/EXPORT ====================
  function saveXml(): void {
    const xml = tasksToGanttXml(tasks, "Pianificazione Progetto")
    const blob = new Blob([xml], { type: "application/xml" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")

    link.href = url
    link.download = `gantt-${formatDate(new Date())}.xml`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  async function parseXmlWithApi(xml: string): Promise<Task[]> {
    const response = await fetch("/api/gantt/parse", {
      method: "POST",
      headers: {
        "Content-Type": "application/xml",
        Accept: "application/json",
      },
      body: xml,
    })

    if (!response.ok) {
      const payload = await response.json().catch(() => null)
      throw new Error(payload?.error ?? "XML non valido")
    }

    const project = await response.json()
    return project.tasks
  }

  async function loadXmlFile(file: File): Promise<void> {
    try {
      const xml = await file.text()
      tasks = await parseXmlWithApi(xml)
      selectedTaskId = null
      render()
    } catch (error) {
      alert(error instanceof Error ? error.message : "Impossibile caricare il file XML")
    }
  }

  function openXmlFilePicker(): void {
    const input = document.getElementById("xml-file-input") as HTMLInputElement | null
    input?.click()
  }

  // ==================== SETUP TOOLBAR ====================
  function setupToolbar(): void {
    document.getElementById('btn-add')?.addEventListener('click', addTask)
    document.getElementById('btn-edit')?.addEventListener('click', editTask)
    document.getElementById('btn-delete')?.addEventListener('click', showDeleteConfirm)
    document.getElementById('btn-indent')?.addEventListener('click', indentTask)
    document.getElementById('btn-outdent')?.addEventListener('click', outdentTask)
    document.getElementById('btn-expand-all')?.addEventListener('click', expandAll)
    document.getElementById('btn-collapse-all')?.addEventListener('click', collapseAll)
    document.getElementById('btn-zoom-in')?.addEventListener('click', zoomIn)
    document.getElementById('btn-zoom-out')?.addEventListener('click', zoomOut)
    document.getElementById('btn-zoom-fit')?.addEventListener('click', zoomToFit)
    document.getElementById('btn-link')?.addEventListener('click', handleLink)
    document.getElementById('btn-unlink')?.addEventListener('click', unlinkTask)
    document.getElementById('btn-toggle-columns')?.addEventListener('click', toggleDateColumns)
    document.getElementById('btn-export-xml')?.addEventListener('click', saveXml)
    document.getElementById('btn-import-xml')?.addEventListener('click', openXmlFilePicker)
    document.getElementById('xml-file-input')?.addEventListener('change', (event) => {
      const input = event.target as HTMLInputElement
      const file = input.files?.[0]
      if (file) void loadXmlFile(file)
      input.value = ''
    })
  }

  // ==================== GLOBAL API ====================
  function loadGantt(data: Task[]): void {
    tasks = [...data]
    selectedTaskId = null
    render()
  }

  // Expose to window
  // @ts-ignore
  window.loadGantt = loadGantt

  // Setup toolbar handlers
  setupToolbar()

  // Initial render with empty state
  render()
}
