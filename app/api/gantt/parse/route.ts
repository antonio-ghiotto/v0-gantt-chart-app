import { NextResponse } from "next/server"

import { parseGanttXml } from "@/lib/gantt/xml"

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? ""

  if (!contentType.includes("application/xml") && !contentType.includes("text/xml")) {
    return NextResponse.json(
      { error: "Content-Type non supportato. Usa application/xml o text/xml." },
      { status: 415 },
    )
  }

  try {
    const xml = await request.text()
    const project = parseGanttXml(xml)

    return NextResponse.json(project)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "XML non valido" },
      { status: 400 },
    )
  }
}
