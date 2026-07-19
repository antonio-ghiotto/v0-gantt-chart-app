export const sampleGanttXml = `<?xml version="1.0" encoding="UTF-8"?>
<project name="Pianificazione Progetto">
  <tasks>
    <task id="1" text="Pianificazione Progetto" start="2026-04-01" end="2026-04-15" level="0" expanded="true" color="0" progress="100" />
    <task id="2" text="Analisi Requisiti" start="2026-04-01" end="2026-04-10" level="1" parent="1" color="0" progress="100" />
    <task id="3" text="Design UI/UX" start="2026-04-11" end="2026-04-15" level="1" parent="1" dependencies="2" color="0" progress="80" />
    <task id="4" text="Sviluppo Frontend" start="2026-04-16" end="2026-04-25" level="0" expanded="true" dependencies="1" color="1" progress="60" />
    <task id="5" text="Componenti Base" start="2026-04-16" end="2026-04-20" level="1" parent="4" color="1" progress="100" />
    <task id="6" text="Integrazione API" start="2026-04-21" end="2026-04-25" level="1" parent="4" dependencies="5" color="1" progress="30" />
    <task id="7" text="Sviluppo Backend" start="2026-04-16" end="2026-04-28" level="0" expanded="true" dependencies="1" color="2" progress="45" />
    <task id="8" text="Setup Database" start="2026-04-16" end="2026-04-20" level="1" parent="7" color="2" progress="100" />
    <task id="9" text="Endpoint API" start="2026-04-21" end="2026-04-28" level="1" parent="7" dependencies="8" color="2" progress="20" />
  </tasks>
</project>`
