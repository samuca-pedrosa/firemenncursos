import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Flame, LogOut, Plus } from "lucide-react"
import Link from "next/link"

export default async function StudentsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  // Check if user is admin
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (profile?.role !== "admin") {
    redirect("/dashboard")
  }

  const { data: students } = await supabase
    .from("students")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100)

  console.log("[v0] Students fetched:", students)

  const handleLogout = async () => {
    "use server"
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-red-950">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 text-9xl opacity-5">👨‍🚒</div>
        <div className="absolute bottom-20 left-10 text-9xl opacity-5">🚒</div>
        <div className="absolute top-1/2 left-1/4 text-7xl opacity-5">🔥</div>
      </div>

      {/* Header */}
      <header className="border-b border-red-800 bg-red-900/50 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">🔥 Firemen Cursos</h1>
                <p className="text-xs text-red-100">Gerenciar Alunos</p>
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/admin">
              <Button
                variant="outline"
                size="sm"
                className="hover:bg-red-50 hover:border-red-200 transition-colors bg-transparent"
              >
                Voltar
              </Button>
            </Link>
            <form action={handleLogout}>
              <Button variant="ghost" size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </form>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-bold mb-2 text-white">👨‍🚒 Alunos</h2>
            <p className="text-red-100">Gerencie todos os alunos cadastrados</p>
          </div>
          <Link href="/admin/students/new">
            <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-md">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Aluno
            </Button>
          </Link>
        </div>

        <Card className="hover:shadow-lg transition-shadow bg-red-900/50 border-red-800">
          <CardHeader>
            <CardTitle className="text-white">📋 Lista de Alunos</CardTitle>
            <CardDescription className="text-red-100">
              Clique em um aluno para ver detalhes e gerenciar notas/pagamentos
            </CardDescription>
          </CardHeader>
          <CardContent>
            {students && students.length > 0 ? (
              <div className="space-y-3">
                {students.map((student) => (
                  <Link key={student.id} href={`/admin/students/${student.id}`}>
                    <div className="flex items-center justify-between p-4 border border-red-800 rounded-lg bg-red-900/30 hover:bg-red-800/50 hover:border-yellow-500 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="font-semibold text-white">
                            {student.profiles?.full_name || "Nome não disponível"}
                          </p>
                          <Badge
                            variant={student.status === "active" ? "default" : "secondary"}
                            className={
                              student.status === "active" ? "bg-green-600 text-white" : "bg-gray-600 text-white"
                            }
                          >
                            {student.status === "active"
                              ? "✅ Ativo"
                              : student.status === "completed"
                                ? "🎓 Concluído"
                                : "⏸️ Inativo"}
                          </Badge>
                        </div>
                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-sm text-red-100">
                          <span>📝 Matrícula: {student.enrollment_number}</span>
                          <span className="hidden md:inline">•</span>
                          <span>📚 {student.course_name}</span>
                          <span className="hidden md:inline">•</span>
                          <span>📅 Início: {new Date(student.start_date).toLocaleDateString("pt-BR")}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="hover:bg-yellow-500/20 text-yellow-500">
                        Ver Detalhes →
                      </Button>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-red-100">
                <div className="text-6xl mb-4">👨‍🚒</div>
                <p className="mb-4">Nenhum aluno cadastrado ainda</p>
                <Link href="/admin/students/new">
                  <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Primeiro Aluno
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
