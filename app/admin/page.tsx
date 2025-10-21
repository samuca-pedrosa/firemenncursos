import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Flame, LogOut, Users, GraduationCap, CreditCard, TrendingUp } from "lucide-react"
import Link from "next/link"

export default async function AdminDashboardPage() {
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

  // Get all students
  const { data: students } = await supabase.from("students").select("*").order("created_at", { ascending: false })

  // Get all grades
  const { data: grades } = await supabase.from("grades").select("*")

  // Get all payments
  const { data: payments } = await supabase.from("payments").select("*")

  // Calculate stats
  const totalStudents = students?.length || 0
  const activeStudents = students?.filter((s) => s.status === "active").length || 0
  const totalRevenue = payments?.filter((p) => p.status === "paid").reduce((acc, p) => acc + Number(p.amount), 0) || 0
  const pendingPayments = payments?.filter((p) => p.status === "pending").length || 0
  const overduePayments = payments?.filter((p) => p.status === "overdue").length || 0

  const handleLogout = async () => {
    "use server"
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-red-950">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 text-9xl opacity-10">🔥</div>
        <div className="absolute bottom-20 left-10 text-9xl opacity-10">👨‍🚒</div>
        <div className="absolute top-1/2 right-1/4 text-7xl opacity-10">🚒</div>
      </div>

      {/* Header */}
      <header className="border-b border-red-800 bg-red-900/50 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">🔥 Firemen Cursos</h1>
              <p className="text-xs text-gray-300">Painel Administrativo</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/admin/students">
              <Button
                variant="outline"
                size="sm"
                className="hover:bg-red-800 hover:border-yellow-500 transition-colors bg-transparent text-white border-red-700"
              >
                Gerenciar Alunos
              </Button>
            </Link>
            <form action={handleLogout}>
              <Button variant="ghost" size="sm" className="text-white hover:bg-red-800">
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </form>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2 text-white">👨‍🚒 Painel Administrativo</h2>
          <p className="text-gray-300">Visão geral do sistema</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card className="hover:shadow-lg hover:border-yellow-500 transition-all duration-300 hover:-translate-y-1 border-red-800 bg-red-900/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-white">Total de Alunos</CardTitle>
              <Users className="w-4 h-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-500">{totalStudents}</div>
              <p className="text-xs text-gray-300 mt-1">{activeStudents} ativos</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg hover:border-yellow-500 transition-all duration-300 hover:-translate-y-1 border-red-800 bg-red-900/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-white">Receita Total</CardTitle>
              <TrendingUp className="w-4 h-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">R$ {totalRevenue.toFixed(2)}</div>
              <p className="text-xs text-gray-300 mt-1">Pagamentos recebidos</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg hover:border-yellow-500 transition-all duration-300 hover:-translate-y-1 border-red-800 bg-red-900/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-white">Pagamentos Pendentes</CardTitle>
              <CreditCard className="w-4 h-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-500">{pendingPayments}</div>
              <p className="text-xs text-gray-300 mt-1">{overduePayments} atrasados</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg hover:border-yellow-500 transition-all duration-300 hover:-translate-y-1 border-red-800 bg-red-900/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-white">Total de Notas</CardTitle>
              <GraduationCap className="w-4 h-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{grades?.length || 0}</div>
              <p className="text-xs text-gray-300 mt-1">Avaliações registradas</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-6 hover:shadow-lg transition-shadow border-red-800 bg-red-900/50">
          <CardHeader>
            <CardTitle className="text-white">⚡ Ações Rápidas</CardTitle>
            <CardDescription className="text-gray-300">Acesso rápido às principais funcionalidades</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <Link href="/admin/students">
                <Button
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-md"
                  variant="default"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Gerenciar Alunos
                </Button>
              </Link>
              <Link href="/admin/students/new">
                <Button
                  className="w-full bg-transparent text-white border-red-700 hover:bg-red-800 hover:border-yellow-500"
                  variant="outline"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Adicionar Aluno
                </Button>
              </Link>
              <Link href="/admin/subjects">
                <Button
                  className="w-full bg-transparent text-white border-red-700 hover:bg-red-800 hover:border-yellow-500"
                  variant="outline"
                >
                  <GraduationCap className="w-4 h-4 mr-2" />
                  Gerenciar Matérias
                </Button>
              </Link>
              <Link href="/admin/students">
                <Button
                  className="w-full bg-transparent text-white border-red-700 hover:bg-red-800 hover:border-yellow-500"
                  variant="outline"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Ver Pagamentos
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Students */}
        <Card className="hover:shadow-lg transition-shadow border-red-800 bg-red-900/50">
          <CardHeader>
            <CardTitle className="text-white">📋 Alunos Recentes</CardTitle>
            <CardDescription className="text-gray-300">Últimos alunos cadastrados</CardDescription>
          </CardHeader>
          <CardContent>
            {students && students.length > 0 ? (
              <div className="space-y-4">
                {students.slice(0, 5).map((student) => (
                  <Link key={student.id} href={`/admin/students/${student.id}`}>
                    <div className="flex items-center justify-between p-4 border border-red-800 rounded-lg hover:bg-red-800/50 hover:border-yellow-500 transition-all duration-200 hover:shadow-md bg-red-900/30">
                      <div>
                        <p className="font-semibold text-white">{student.enrollment_number}</p>
                        <p className="text-sm text-gray-300">{student.course_name}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-white">
                          {student.status === "active"
                            ? "✅ Ativo"
                            : student.status === "completed"
                              ? "🎓 Concluído"
                              : "⏸️ Inativo"}
                        </p>
                        <p className="text-xs text-gray-400">
                          {new Date(student.start_date).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-300">
                <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Nenhum aluno cadastrado ainda</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
