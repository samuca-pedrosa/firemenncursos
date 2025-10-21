import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Flame, LogOut, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { AddSubjectForm } from "@/components/add-subject-form"

export default async function SubjectsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (profile?.role !== "admin") {
    redirect("/dashboard")
  }

  const { data: subjects } = await supabase.from("subjects").select("*").order("name", { ascending: true })

  const handleLogout = async () => {
    "use server"
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-red-950">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 text-9xl opacity-5">📚</div>
        <div className="absolute bottom-20 left-10 text-9xl opacity-5">🔥</div>
      </div>

      <header className="border-b border-red-800 bg-red-900/50 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">🔥 Firemen Cursos</h1>
                <p className="text-xs text-red-100">Gerenciar Matérias</p>
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/admin">
              <Button
                variant="outline"
                size="sm"
                className="hover:bg-red-50 hover:border-red-200 transition-colors bg-transparent text-white border-red-800"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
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

      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        <Card className="mb-6 bg-red-900/50 border-red-800">
          <CardHeader>
            <CardTitle className="text-white">📚 Matérias do Curso</CardTitle>
            <CardDescription className="text-red-100">
              Gerencie as matérias disponíveis para registro de notas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AddSubjectForm />

            <div className="mt-6 space-y-3">
              {subjects && subjects.length > 0 ? (
                subjects.map((subject) => (
                  <div
                    key={subject.id}
                    className="p-4 border border-red-800 rounded-lg bg-red-900/30 hover:bg-red-800/50 hover:border-yellow-500 transition-all"
                  >
                    <h3 className="font-semibold text-white text-lg">📖 {subject.name}</h3>
                    {subject.description && <p className="text-sm text-red-100 mt-1">{subject.description}</p>}
                  </div>
                ))
              ) : (
                <p className="text-center text-red-100 py-4">Nenhuma matéria cadastrada</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
