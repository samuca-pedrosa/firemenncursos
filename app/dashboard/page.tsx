import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Flame, LogOut, GraduationCap, CreditCard, MessageCircle, Calendar, TrendingUp } from "lucide-react"
import Link from "next/link"
import { getWhatsAppLink, getPaymentWhatsAppMessage } from "@/lib/whatsapp"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  // Get profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Get student data
  const { data: student } = await supabase.from("students").select("*").eq("id", user.id).single()

  // Get grades
  const { data: grades } = await supabase
    .from("grades")
    .select("*")
    .eq("student_id", user.id)
    .order("exam_date", { ascending: false })

  // Get payments
  const { data: payments } = await supabase
    .from("payments")
    .select("*")
    .eq("student_id", user.id)
    .order("due_date", { ascending: true })

  // Calculate average grade
  const averageGrade =
    grades && grades.length > 0 ? grades.reduce((acc, g) => acc + Number(g.grade), 0) / grades.length : 0

  // Get next payment
  const nextPayment = payments?.find((p) => p.status === "pending" || p.status === "overdue")

  // Get overdue payments
  const overduePayments = payments?.filter((p) => p.status === "overdue") || []

  const handleLogout = async () => {
    "use server"
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect("/")
  }

  const whatsappNumber = "5511999999999" // Replace with actual WhatsApp number
  const whatsappMessage = nextPayment
    ? getPaymentWhatsAppMessage(Number(nextPayment.amount), nextPayment.due_date, profile?.full_name || "Aluno")
    : "Olá! Gostaria de informações sobre pagamentos."

  return (
    <div className="min-h-screen bg-red-950">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 text-9xl opacity-10">🔥</div>
        <div className="absolute bottom-20 left-10 text-9xl opacity-10">👨‍🚒</div>
        <div className="absolute top-1/2 left-1/4 text-7xl opacity-10">📚</div>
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
              <p className="text-xs text-gray-300">Área do Aluno</p>
            </div>
          </div>
          <form action={handleLogout}>
            <Button variant="ghost" size="sm" className="text-white hover:bg-red-800">
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </form>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2 text-white">👋 Olá, {profile?.full_name || "Aluno"}!</h2>
          <p className="text-gray-300">Bem-vindo à sua área do aluno</p>
        </div>

        {/* Student Info Card */}
        {student && (
          <Card className="mb-6 hover:shadow-lg transition-shadow border-red-800 bg-red-900/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <GraduationCap className="w-5 h-5 text-yellow-500" />📚 Informações do Curso
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-300 mb-1">📝 Matrícula</p>
                  <p className="font-semibold text-white">{student.enrollment_number}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-300 mb-1">📚 Curso</p>
                  <p className="font-semibold text-white">{student.course_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-300 mb-1">📅 Data de Início</p>
                  <p className="font-semibold text-white">{new Date(student.start_date).toLocaleDateString("pt-BR")}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-300 mb-1">✅ Status</p>
                  <Badge
                    variant={student.status === "active" ? "default" : "secondary"}
                    className={student.status === "active" ? "bg-yellow-500 text-black" : "bg-gray-600"}
                  >
                    {student.status === "active" ? "Ativo" : student.status === "completed" ? "Concluído" : "Inativo"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <Card className="hover:shadow-lg hover:border-yellow-500 transition-all duration-300 hover:-translate-y-1 border-red-800 bg-red-900/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-white">📊 Média Geral</CardTitle>
              <TrendingUp className="w-4 h-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-500">{averageGrade.toFixed(1)}</div>
              <p className="text-xs text-gray-300 mt-1">
                {grades?.length || 0} {grades?.length === 1 ? "avaliação" : "avaliações"}
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg hover:border-yellow-500 transition-all duration-300 hover:-translate-y-1 border-red-800 bg-red-900/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-white">💰 Próximo Pagamento</CardTitle>
              <Calendar className="w-4 h-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              {nextPayment ? (
                <>
                  <div className="text-3xl font-bold text-orange-500">R$ {Number(nextPayment.amount).toFixed(2)}</div>
                  <p className="text-xs text-gray-300 mt-1">
                    Vence em {new Date(nextPayment.due_date).toLocaleDateString("pt-BR")}
                  </p>
                </>
              ) : (
                <p className="text-sm text-gray-300">✅ Nenhum pagamento pendente</p>
              )}
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg hover:border-yellow-500 transition-all duration-300 hover:-translate-y-1 border-red-800 bg-red-900/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-white">⚠️ Pagamentos Atrasados</CardTitle>
              <CreditCard className="w-4 h-4 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${overduePayments.length > 0 ? "text-red-400" : "text-green-400"}`}>
                {overduePayments.length}
              </div>
              <p className="text-xs text-gray-300 mt-1">
                {overduePayments.length === 0 ? "✅ Tudo em dia!" : "❌ Regularize seus pagamentos"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Grades Section */}
          <Card className="hover:shadow-lg transition-shadow border-red-800 bg-red-900/50">
            <CardHeader>
              <CardTitle className="text-white">📊 Minhas Notas</CardTitle>
              <CardDescription className="text-gray-300">Histórico de avaliações</CardDescription>
            </CardHeader>
            <CardContent>
              {grades && grades.length > 0 ? (
                <div className="space-y-4">
                  {grades.map((grade) => (
                    <div
                      key={grade.id}
                      className="flex items-center justify-between p-4 border border-red-800 rounded-lg hover:bg-red-800/50 hover:border-yellow-500 transition-all bg-red-900/30"
                    >
                      <div className="flex-1">
                        <p className="font-semibold text-white">📚 {grade.subject}</p>
                        <p className="text-sm text-gray-300">
                          📅 {new Date(grade.exam_date).toLocaleDateString("pt-BR")}
                        </p>
                        {grade.notes && <p className="text-xs text-gray-400 mt-1">📝 {grade.notes}</p>}
                      </div>
                      <div className="text-right">
                        <div
                          className={`text-2xl font-bold ${Number(grade.grade) >= 7 ? "text-green-400" : "text-red-400"}`}
                        >
                          {Number(grade.grade).toFixed(1)}
                        </div>
                        <p className="text-xs text-gray-400">de 10.0</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-300">
                  <div className="text-6xl mb-2">📚</div>
                  <p>Nenhuma nota registrada ainda</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Payments Section */}
          <Card className="hover:shadow-lg transition-shadow border-red-800 bg-red-900/50">
            <CardHeader>
              <CardTitle className="text-white">💳 Pagamentos</CardTitle>
              <CardDescription className="text-gray-300">Histórico e próximos vencimentos</CardDescription>
            </CardHeader>
            <CardContent>
              {payments && payments.length > 0 ? (
                <div className="space-y-4">
                  {payments.slice(0, 5).map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between p-4 border border-red-800 rounded-lg hover:bg-red-800/50 hover:border-yellow-500 transition-all bg-red-900/30"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge
                            variant={
                              payment.status === "paid"
                                ? "default"
                                : payment.status === "overdue"
                                  ? "destructive"
                                  : "secondary"
                            }
                            className={payment.status === "paid" ? "bg-green-500 text-white" : ""}
                          >
                            {payment.status === "paid"
                              ? "✅ Pago"
                              : payment.status === "overdue"
                                ? "❌ Atrasado"
                                : "⏳ Pendente"}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-300">
                          📅 Vencimento: {new Date(payment.due_date).toLocaleDateString("pt-BR")}
                        </p>
                        {payment.paid_date && (
                          <p className="text-xs text-gray-400">
                            ✅ Pago em: {new Date(payment.paid_date).toLocaleDateString("pt-BR")}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-green-400">R$ {Number(payment.amount).toFixed(2)}</div>
                        {(payment.status === "pending" || payment.status === "overdue") && (
                          <Link href={getWhatsAppLink(whatsappNumber, whatsappMessage)} target="_blank">
                            <Button
                              size="sm"
                              className="mt-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white"
                            >
                              <MessageCircle className="w-3 h-3 mr-1" />
                              Pagar
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-300">
                  <div className="text-6xl mb-2">💳</div>
                  <p>Nenhum pagamento registrado</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Contact Section */}
        <Card className="mt-6 hover:shadow-lg transition-shadow bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold mb-1 text-white">💬 Precisa de ajuda?</h3>
                <p className="text-sm text-gray-300">Entre em contato conosco pelo WhatsApp</p>
              </div>
              <Link
                href={getWhatsAppLink(whatsappNumber, "Olá! Preciso de ajuda com meu curso na Firemen Cursos.")}
                target="_blank"
              >
                <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-md">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Falar no WhatsApp
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
