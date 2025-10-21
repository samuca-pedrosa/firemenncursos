import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Flame } from "lucide-react"
import Link from "next/link"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-red-950">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 text-9xl opacity-10">🔥</div>
        <div className="absolute bottom-20 left-10 text-9xl opacity-10">✅</div>
        <div className="absolute top-1/2 left-1/4 text-7xl opacity-10">👨‍🚒</div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
              <Flame className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">🔥 Firemen Cursos</h1>
            </div>
          </Link>
        </div>

        <Card className="hover:shadow-lg transition-shadow border-2 border-red-800 bg-red-900/50 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center animate-pulse">
                <CheckCircle className="w-10 h-10 text-green-400" />
              </div>
            </div>
            <CardTitle className="text-2xl text-white">✅ Cadastro Realizado!</CardTitle>
            <CardDescription className="text-gray-300">Verifique seu email para confirmar</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-sm text-gray-300">
              📧 Enviamos um email de confirmação para você. Por favor, verifique sua caixa de entrada e clique no link
              para ativar sua conta.
            </p>
            <p className="text-sm text-gray-300">
              🔓 Após confirmar seu email, você poderá fazer login e acessar a área do aluno.
            </p>
            <Link href="/auth/login">
              <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-md">
                🚀 Ir para Login
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
