"use client"

import type React from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Flame, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (signInError) throw signInError

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) throw new Error("Usuário não encontrado")

      const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()

      if (profile?.role === "admin") {
        window.location.href = "/admin"
      } else {
        window.location.href = "/dashboard"
      }
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Erro ao fazer login")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-red-950 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <Link href="/" className="flex items-center justify-center gap-3 mb-12 group">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-105">
            <Flame className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Firemen</h1>
            <p className="text-xs text-gray-300 uppercase tracking-wider">Área do Aluno</p>
          </div>
        </Link>

        <Card className="border-2 border-red-800 shadow-2xl backdrop-blur-sm bg-red-900/50">
          <CardHeader className="space-y-2 pb-6 text-center">
            <CardTitle className="text-3xl font-serif font-bold text-white">Entrar</CardTitle>
            <CardDescription className="text-base text-gray-300">
              Digite suas credenciais para acessar sua conta
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="email" className="text-sm font-medium text-white">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 text-base border-2 bg-red-800/50 border-red-700 text-white placeholder:text-gray-400"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="password" className="text-sm font-medium text-white">
                    Senha
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 text-base border-2 bg-red-800/50 border-red-700 text-white placeholder:text-gray-400"
                  />
                </div>
                {error && (
                  <div className="p-4 bg-red-800/50 border-2 border-red-600 rounded-xl">
                    <p className="text-sm text-red-200 font-medium">{error}</p>
                  </div>
                )}
                <Button
                  type="submit"
                  className="w-full h-12 text-base font-medium shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Flame className="w-4 h-4 mr-2 animate-spin" />
                      Entrando...
                    </>
                  ) : (
                    "Entrar"
                  )}
                </Button>
              </div>
              <div className="mt-8 text-center text-sm">
                <span className="text-gray-300">Não tem uma conta? </span>
                <Link
                  href="/auth/sign-up"
                  className="font-semibold text-yellow-400 hover:text-yellow-300 transition-colors"
                >
                  Cadastre-se aqui
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        <Link
          href="/"
          className="flex items-center justify-center gap-2 mt-8 text-sm text-gray-300 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Voltar para o site
        </Link>
      </div>
    </div>
  )
}
