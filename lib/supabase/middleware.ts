import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  console.log("[v0] Mock Supabase Middleware: updateSession called")

  // Por enquanto, permite acesso a todas as rotas sem autenticação
  return NextResponse.next({
    request,
  })
}
