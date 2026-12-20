import { searchPeople } from "@/lib/server/people"

export const dynamic = "force-dynamic"

/** People with public profiles whose username or name matches ?q=. Public data only. */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? ""
  try {
    const people = await searchPeople(q)
    return Response.json(people, { headers: { "Cache-Control": "public, max-age=30" } })
  } catch {
    return Response.json([], { status: 503 })
  }
}
