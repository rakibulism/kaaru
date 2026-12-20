import { getVariant } from "@/lib/catalog"
import { creditsFor } from "@/lib/server/people"

export const dynamic = "force-dynamic"

/** The people a component is owed to (?id=<category>/<variant>). Public profile data only. */
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id") ?? ""
  const v = getVariant(id)
  if (!v) return Response.json({ built: [], asked: [] }, { status: 404 })
  try {
    return Response.json(await creditsFor(v.id, v.category), { headers: { "Cache-Control": "public, max-age=300" } })
  } catch {
    return Response.json({ built: [], asked: [] }, { status: 503 })
  }
}
