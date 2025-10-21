"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Flame, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewStudentPage() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [enrollmentNumber, setEnrollmentNumber] = useState("")
  const [courseName, setCourseName] = useState("")
  const [startDate, setStartDate] = useState("")
  const [status, setStatus] = useState("active")
  const [error, setError] = useState<string | null>(null)
  const [errorField, setErrorField] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setErrorField(null)

    const supabase = createClient()

    try {
      console.log("[v0] Iniciando criação de aluno...")

      // Create auth user
      console.log("[v0] Passo 1: Criando usuário de autenticação...")
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            phone: phone,
          },
        },
      })

      if (authError) {
        console.log("[v0] Erro na autenticação:", authError)
        setErrorField("email")
        if (authError.message?.includes("já está cadastrado") || authError.message?.includes("already")) {
          throw new Error("Este email já está cadastrado no sistema. Por favor, use um email diferente.")
        }
        throw authError
      }
      if (!authData.user) {
        console.log("[v0] Usuário não foi criado")
        throw new Error("Erro ao criar usuário")
      }

      console.log("[v0] Usuário criado com sucesso! ID:", authData.user.id)

      // Create profile
      console.log("[v0] Passo 2: Criando perfil...")
      const { error: profileError } = await supabase.from("profiles").insert({
        id: authData.user.id,
        full_name: fullName,
        email: email,
        phone: phone,
        role: "student",
      })

      if (profileError) {
        console.log("[v0] Erro ao criar perfil:", profileError)
        throw profileError
      }

      console.log("[v0] Perfil criado com sucesso!")

      // Create student record
      console.log("[v0] Passo 3: Criando registro de estudante...")
      const { error: studentError } = await supabase.from("students").insert({
        user_id: authData.user.id,
        enrollment_number: enrollmentNumber,
        course_name: courseName,
        start_date: startDate,
        status: status,
      })

      if (studentError) {
        console.log("[v0] Erro ao criar estudante:", studentError)
        throw studentError
      }

      console.log("[v0] Estudante criado com sucesso! Redirecionando...")
      router.push("/admin/students")
    } catch (error: unknown) {
      console.log("[v0] Erro capturado:", error)
      setError(error instanceof Error ? error.message : "Erro ao criar aluno")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-red-950">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 text-9xl opacity-5">🔥</div>
        <div className="absolute bottom-20 left-10 text-9xl opacity-5">👨‍🚒</div>
      </div>

      {/* Header */}
      <header className="border-b border-red-800 bg-red-900/50 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">🔥 Firemen Cursos</h1>
                <p className="text-xs text-red-200">Adicionar Aluno</p>
              </div>
            </Link>
          </div>
          <Link href="/admin/students">
            <Button
              variant="outline"
              size="sm"
              className="hover:bg-red-800 hover:border-red-700 transition-colors bg-red-900/50 text-white border-red-800"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl relative z-10">
        <Card className="hover:shadow-lg transition-shadow bg-red-900/50 border-red-800 text-white">
          <CardHeader>
            <CardTitle className="text-white">➕ Adicionar Novo Aluno</CardTitle>
            <CardDescription className="text-red-200">
              Preencha os dados do aluno para criar uma nova conta
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-2">
                <Label htmlFor="fullName" className="text-red-100">
                  👤 Nome Completo
                </Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="João Silva"
                  required
                  className="focus:border-yellow-500 focus:ring-yellow-500 bg-red-950/50 border-red-800 text-white placeholder:text-red-400"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email" className="text-red-100">
                  📧 Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="joao@email.com"
                  required
                  className={`focus:border-yellow-500 focus:ring-yellow-500 bg-red-950/50 border-red-800 text-white placeholder:text-red-400 ${
                    errorField === "email" ? "border-yellow-500 ring-2 ring-yellow-500" : ""
                  }`}
                />
                {errorField === "email" && (
                  <p className="text-xs text-yellow-400">💡 Tente usar um email diferente que não esteja cadastrado</p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="phone" className="text-red-100">
                  📱 Telefone
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(11) 99999-9999"
                  required
                  className="focus:border-yellow-500 focus:ring-yellow-500 bg-red-950/50 border-red-800 text-white placeholder:text-red-400"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password" className="text-red-100">
                  🔒 Senha Inicial
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  required
                  minLength={6}
                  className="focus:border-yellow-500 focus:ring-yellow-500 bg-red-950/50 border-red-800 text-white placeholder:text-red-400"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="enrollmentNumber" className="text-red-100">
                  📝 Número de Matrícula
                </Label>
                <Input
                  id="enrollmentNumber"
                  value={enrollmentNumber}
                  onChange={(e) => setEnrollmentNumber(e.target.value)}
                  placeholder="2025001"
                  required
                  className="focus:border-yellow-500 focus:ring-yellow-500 bg-red-950/50 border-red-800 text-white placeholder:text-red-400"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="courseName" className="text-red-100">
                  📚 Nome do Curso
                </Label>
                <Select value={courseName} onValueChange={setCourseName} required>
                  <SelectTrigger className="focus:border-yellow-500 focus:ring-yellow-500 bg-red-950/50 border-red-800 text-white">
                    <SelectValue placeholder="Selecione o curso" />
                  </SelectTrigger>
                  <SelectContent className="bg-red-900 border-red-800 text-white">
                    <SelectItem value="Bombeiro Aprendiz e Juvenil" className="focus:bg-red-800 focus:text-white">
                      🎓 Bombeiro Aprendiz e Juvenil (6-17 anos)
                    </SelectItem>
                    <SelectItem value="Bombeiro Profissional" className="focus:bg-red-800 focus:text-white">
                      👨‍🚒 Bombeiro Profissional (18-48 anos)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="startDate" className="text-red-100">
                  📅 Data de Início
                </Label>
                <Input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                  className="focus:border-yellow-500 focus:ring-yellow-500 bg-red-950/50 border-red-800 text-white"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="status" className="text-red-100">
                  ✅ Status
                </Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="focus:border-yellow-500 focus:ring-yellow-500 bg-red-950/50 border-red-800 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-red-900 border-red-800 text-white">
                    <SelectItem value="active" className="focus:bg-red-800 focus:text-white">
                      ✅ Ativo
                    </SelectItem>
                    <SelectItem value="inactive" className="focus:bg-red-800 focus:text-white">
                      ⏸️ Inativo
                    </SelectItem>
                    <SelectItem value="completed" className="focus:bg-red-800 focus:text-white">
                      🎓 Concluído
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {error && (
                <div className="p-4 bg-yellow-900/30 border-2 border-yellow-500 rounded-lg animate-pulse">
                  <p className="text-sm font-semibold text-yellow-200">⚠️ {error}</p>
                  {error.includes("email") && (
                    <p className="text-xs text-yellow-300 mt-2">
                      💡 Dica: Use um email único que não esteja cadastrado no sistema
                    </p>
                  )}
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-md font-bold"
                disabled={isLoading}
              >
                {isLoading ? "Criando aluno..." : "✨ Criar Aluno"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
