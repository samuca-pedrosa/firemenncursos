import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Flame, LogOut, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { AddGradeForm } from "@/components/add-grade-form"
import { AddPaymentForm } from "@/components/add-payment-form"
import { EditGradeForm } from "@/components/edit-grade-form"
import { EditPaymentForm } from "@/components/edit-payment-form"

export default async function StudentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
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

  // Get student data
  const { data: student } = await supabase.from("students").select("*, profiles(*)").eq("id", id).single()

  if (!student) {
    redirect("/admin/students")
  }

  // Get grades
  const { data: grades } = await supabase
    .from("grades")
    .select("*")
    .eq("student_id", id)
    .order("exam_date", { ascending: false })

  // Get payments
  const { data: payments } = await supabase
    .from("payments")
    .select("*")
    .eq("student_id", id)
    .order("due_date", { ascending: true })

  const handleLogout = async () => {
    "use server"
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-red-950">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 text-9xl opacity-5">📊</div>
        <div className="absolute bottom-20 left-10 text-9xl opacity-5">🔥</div>
        <div className="absolute top-1/2 right-1/4 text-7xl opacity-5">👨‍🚒</div>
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
                <p className="text-xs text-red-100">Detalhes do Aluno</p>
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/admin/students">
              <Button
                variant="outline"
                size="sm"
                className="hover:bg-red-50 hover:border-red-200 transition-colors bg-transparent text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2 text-white" />
                Voltar
              </Button>
            </Link>
            <form action={handleLogout}>
              <Button variant="ghost" size="sm" className="text-white">
                <LogOut className="w-4 h-4 mr-2 text-white" />
                Sair
              </Button>
            </form>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        {/* Student Info */}
        <Card className="mb-6 hover:shadow-lg transition-shadow bg-red-900/50 border-red-800">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl text-white">👤 {student.profiles?.full_name}</CardTitle>
                <CardDescription className="text-red-100">📧 {student.profiles?.email}</CardDescription>
              </div>
              <Badge
                variant={student.status === "active" ? "default" : "secondary"}
                className={student.status === "active" ? "bg-green-600 text-white" : "bg-gray-600 text-white"}
              >
                {student.status === "active"
                  ? "✅ Ativo"
                  : student.status === "completed"
                    ? "🎓 Concluído"
                    : "⏸️ Inativo"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-red-200 mb-1">📝 Matrícula</p>
                <p className="font-semibold text-white">{student.enrollment_number}</p>
              </div>
              <div>
                <p className="text-sm text-red-200 mb-1">📚 Curso</p>
                <p className="font-semibold text-white">{student.course_name}</p>
              </div>
              <div>
                <p className="text-sm text-red-200 mb-1">📅 Data de Início</p>
                <p className="font-semibold text-white">{new Date(student.start_date).toLocaleDateString("pt-BR")}</p>
              </div>
              <div>
                <p className="text-sm text-red-200 mb-1">📱 Telefone</p>
                <p className="font-semibold text-white">{student.profiles?.phone || "Não informado"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Grades Section */}
          <div className="space-y-6">
            <Card className="hover:shadow-lg transition-shadow bg-red-900/50 border-red-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white">📊 Notas</CardTitle>
                    <CardDescription className="text-red-100">Gerenciar notas do aluno</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <AddGradeForm studentId={id} />
                <div className="mt-6 space-y-3">
                  {grades && grades.length > 0 ? (
                    grades.map((grade) => (
                      <div
                        key={grade.id}
                        className="p-4 border border-red-800 rounded-lg bg-red-900/30 hover:bg-red-800/50 hover:border-yellow-500 transition-all"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <p className="font-semibold text-white">📚 {grade.subject}</p>
                            <p className="text-sm text-red-100">
                              📅 {new Date(grade.exam_date).toLocaleDateString("pt-BR")}
                            </p>
                            {grade.notes && <p className="text-xs text-red-200 mt-1">📝 {grade.notes}</p>}
                          </div>
                          <div className="text-2xl font-bold text-yellow-500">{Number(grade.grade).toFixed(1)}</div>
                        </div>
                        <EditGradeForm grade={grade} />
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-red-100 py-4">Nenhuma nota registrada</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payments Section */}
          <div className="space-y-6">
            <Card className="hover:shadow-lg transition-shadow bg-red-900/50 border-red-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white">💳 Pagamentos</CardTitle>
                    <CardDescription className="text-red-100">Gerenciar pagamentos do aluno</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <AddPaymentForm studentId={id} />
                <div className="mt-6 space-y-3">
                  {payments && payments.length > 0 ? (
                    payments.map((payment) => (
                      <div
                        key={payment.id}
                        className="p-4 border border-red-800 rounded-lg bg-red-900/30 hover:bg-red-800/50 hover:border-yellow-500 transition-all"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <Badge
                              variant={
                                payment.status === "paid"
                                  ? "default"
                                  : payment.status === "overdue"
                                    ? "destructive"
                                    : "secondary"
                              }
                              className={
                                payment.status === "paid"
                                  ? "bg-green-600 text-white"
                                  : payment.status === "overdue"
                                    ? "bg-red-600 text-white"
                                    : "bg-gray-600 text-white"
                              }
                            >
                              {payment.status === "paid"
                                ? "✅ Pago"
                                : payment.status === "overdue"
                                  ? "❌ Atrasado"
                                  : "⏳ Pendente"}
                            </Badge>
                            <p className="text-sm text-red-100 mt-2">
                              📅 Vencimento: {new Date(payment.due_date).toLocaleDateString("pt-BR")}
                            </p>
                            {payment.paid_date && (
                              <p className="text-xs text-red-200">
                                ✅ Pago em: {new Date(payment.paid_date).toLocaleDateString("pt-BR")}
                              </p>
                            )}
                          </div>
                          <div className="text-xl font-bold text-green-400">R$ {Number(payment.amount).toFixed(2)}</div>
                        </div>
                        <EditPaymentForm payment={payment} />
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-red-100 py-4">Nenhum pagamento registrado</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
