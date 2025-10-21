"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Flame } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Image from "next/image"

export default function SignUpPage() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [repeatPassword, setRepeatPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [errorField, setErrorField] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)
    setErrorField(null)

    if (password !== repeatPassword) {
      setError("As senhas não coincidem")
      setErrorField("password")
      setIsLoading(false)
      return
    }

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || `${window.location.origin}/dashboard`,
          data: {
            full_name: fullName,
            phone: phone,
          },
        },
      })
      if (authError) {
        setErrorField("email")
        if (authError.message?.includes("já está cadastrado") || authError.message?.includes("already")) {
          throw new Error("Este email já está cadastrado. Por favor, use um email diferente ou faça login.")
        }
        throw authError
      }

      if (!authData.user) {
        throw new Error("Erro ao criar usuário")
      }

      const { error: profileError } = await supabase.from("profiles").insert({
        id: authData.user.id,
        full_name: fullName,
        email: email,
        phone: phone,
        role: "student",
      })

      if (profileError) {
        console.error("[v0] Erro ao criar profile:", profileError)
      }

      const enrollmentNumber = `${new Date().getFullYear()}${String(Date.now()).slice(-4)}`
      const { error: studentError } = await supabase.from("students").insert({
        user_id: authData.user.id,
        enrollment_number: enrollmentNumber,
        course_name: "Bombeiro Profissional (18-48 anos)", // Default course
        start_date: new Date().toISOString().split("T")[0],
        status: "active",
      })

      if (studentError) {
        console.error("[v0] Erro ao criar student:", studentError)
      }

      console.log("[v0] Cadastro completo: usuário, profile e student criados com sucesso")

      router.push("/auth/sign-up-success")
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Erro ao criar conta")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-red-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 text-9xl">🔥</div>
        <div className="absolute bottom-20 left-10 text-9xl">🚒</div>
        <div className="absolute top-40 left-20 text-7xl">👨‍🚒</div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Image
              src="/logo-firemen.jpeg"
              alt="Firemen Logo"
              width={60}
              height={60}
              className="rounded-lg shadow-lg"
            />
            <div>
              <h1 className="text-2xl font-bold text-white">🔥 Firemen Cursos</h1>
              <p className="text-xs text-gray-300">Cadastro</p>
            </div>
          </Link>
        </div>

        <Card className="shadow-2xl border-2 border-red-800 bg-red-900/50 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl text-center text-white">👨‍🚒 Criar Conta</CardTitle>
            <CardDescription className="text-center text-gray-300">Preencha os dados para se cadastrar</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignUp}>
              <div className="flex flex-col gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="fullName" className="text-white">
                    Nome Completo
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="João Silva"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-11 bg-red-800/50 border-red-700 text-white placeholder:text-gray-400"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email" className="text-white">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`h-11 bg-red-800/50 border-red-700 text-white placeholder:text-gray-400 ${
                      errorField === "email" ? "border-yellow-500 ring-2 ring-yellow-500" : ""
                    }`}
                  />
                  {errorField === "email" && (
                    <p className="text-xs text-yellow-400">💡 Use um email diferente ou faça login se já tem conta</p>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone" className="text-white">
                    Telefone
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(11) 99999-9999"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-11 bg-red-800/50 border-red-700 text-white placeholder:text-gray-400"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password" className="text-white">
                    Senha
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`h-11 bg-red-800/50 border-red-700 text-white placeholder:text-gray-400 ${
                      errorField === "password" ? "border-yellow-500 ring-2 ring-yellow-500" : ""
                    }`}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="repeat-password" className="text-white">
                    Repetir Senha
                  </Label>
                  <Input
                    id="repeat-password"
                    type="password"
                    required
                    value={repeatPassword}
                    onChange={(e) => setRepeatPassword(e.target.value)}
                    className={`h-11 bg-red-800/50 border-red-700 text-white placeholder:text-gray-400 ${
                      errorField === "password" ? "border-yellow-500 ring-2 ring-yellow-500" : ""
                    }`}
                  />
                </div>
                {error && (
                  <div className="p-4 bg-yellow-900/30 border-2 border-yellow-500 rounded-lg animate-pulse">
                    <p className="text-sm font-semibold text-yellow-200">⚠️ {error}</p>
                    {error.includes("email") && (
                      <p className="text-xs text-yellow-300 mt-2">
                        💡 Dica: Tente um email diferente ou{" "}
                        <Link href="/auth/login" className="underline font-semibold">
                          faça login aqui
                        </Link>
                      </p>
                    )}
                  </div>
                )}
                <Button
                  type="submit"
                  className="w-full h-11 text-base shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Flame className="w-4 h-4 mr-2 animate-spin" />
                      Criando conta...
                    </>
                  ) : (
                    <>
                      <Flame className="w-4 h-4 mr-2" />
                      Cadastrar
                    </>
                  )}
                </Button>
              </div>
              <div className="mt-6 text-center text-sm">
                <span className="text-gray-300">Já tem uma conta? </span>
                <Link
                  href="/auth/login"
                  className="underline underline-offset-4 text-yellow-400 font-semibold hover:text-yellow-300 transition-colors"
                >
                  Entrar aqui 🔥
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Link href="/" className="text-sm text-gray-300 hover:text-white transition-colors">
            ← Voltar para o site
          </Link>
        </div>
      </div>
    </div>
  )
}
