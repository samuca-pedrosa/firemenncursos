import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Shield,
  Award,
  Users,
  Clock,
  CheckCircle,
  MapPin,
  Flame,
  ArrowRight,
  GraduationCap,
  Star,
  Calendar,
  DollarSign,
} from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-red-950">
      <header className="bg-red-900/95 border-b border-red-800 sticky top-0 z-50 backdrop-blur-sm shadow-lg">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between max-w-7xl">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-all overflow-hidden p-1 border-2 border-yellow-400">
              <Image
                src="/logo-firemen.jpeg"
                alt="Firemen Logo"
                width={56}
                height={56}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Firemen Cursos</h1>
              <p className="text-xs text-yellow-300 font-medium">Bombeiro Civil Profissional</p>
            </div>
          </Link>
          <nav className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost" className="text-white hover:bg-red-800 font-medium">
                Entrar
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button className="bg-yellow-500 hover:bg-yellow-400 text-red-950 shadow-md font-semibold">
                Começar Agora
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-red-600 to-red-700">
        <div className="absolute inset-0 z-0 opacity-10">
          <Image src="/firemen-logo-glow.jpg" alt="Firemen background" fill className="object-cover" />
        </div>

        <div className="container mx-auto px-6 py-24 md:py-32 max-w-7xl relative z-10">
          <div className="max-w-4xl space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium text-white">
              <MapPin className="w-4 h-4" />
              Escola Estadual Atheneu - Próximo à Praça Cívica
            </div>

            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Torne-se um
              <br />
              <span className="text-white">Bombeiro Civil</span>
              <br />
              <span className="text-yellow-300 drop-shadow-lg">Profissional</span>
            </h2>

            <p className="text-xl md:text-2xl text-white/90 max-w-2xl leading-relaxed">
              Formação presencial completa com certificação reconhecida. Acompanhe suas notas e mensalidades online.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/auth/sign-up">
                <Button
                  size="lg"
                  className="text-base px-8 h-14 bg-white hover:bg-gray-50 text-primary shadow-xl font-semibold"
                >
                  Matricular-se Agora
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="#cursos">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base px-8 h-14 border-2 border-white/30 text-white hover:bg-white/10 font-semibold bg-transparent"
                >
                  Ver Cursos
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 max-w-2xl pt-8">
              {[
                { number: "500+", label: "Alunos Formados" },
                { number: "98%", label: "Taxa de Aprovação" },
                { number: "15+", label: "Anos de Experiência" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-sm text-white/80 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-red-800" id="cursos">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/20 border border-yellow-400/30 rounded-full text-sm font-semibold text-yellow-300 mb-4">
              <GraduationCap className="w-4 h-4" />
              Nossos Cursos
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-4 text-white">Escolha seu curso</h3>
            <p className="text-lg text-red-100 leading-relaxed">
              Formação completa para todas as idades com certificação reconhecida
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Bombeiro Aprendiz e Juvenil */}
            <Card className="border-2 border-red-700 hover:border-yellow-400 hover:shadow-2xl transition-all duration-300 hover-lift overflow-hidden bg-red-900/50 backdrop-blur-sm flex flex-col">
              <CardHeader className="bg-gradient-to-br from-primary to-red-600 text-white p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold text-white">Bombeiro Aprendiz e Juvenil</CardTitle>
                    <p className="text-white/90 text-sm font-medium">De 6 a 17 anos</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6 space-y-6 flex-grow flex flex-col">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <DollarSign className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-white mb-1">Investimento</p>
                      <p className="text-sm text-red-100">
                        Inscrição: <span className="text-yellow-300 font-semibold">R$ 110,00</span>
                      </p>
                      <p className="text-sm text-red-100">
                        Mensalidade: <span className="text-yellow-300 font-semibold">R$ 90,00</span>
                      </p>
                      <p className="text-xs text-red-200 italic mt-1">(início 30 dias após inscrição)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-white mb-1">Duração</p>
                      <p className="text-sm text-red-100">
                        <span className="text-yellow-300 font-semibold">12 meses</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-white mb-1">Horários</p>
                      <p className="text-sm text-red-100">
                        6 a 10 anos: <span className="text-yellow-300 font-semibold">07h40 às 12h00</span>
                      </p>
                      <p className="text-sm text-red-100">
                        11 a 17 anos: <span className="text-yellow-300 font-semibold">07h40 às 15h00</span>
                      </p>
                      <p className="text-sm text-yellow-300 font-semibold mt-1">Aulas somente aos sábados</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <p className="font-semibold text-green-400">Certificado incluso</p>
                  </div>
                </div>

                <Link href="/auth/sign-up" className="block mt-auto">
                  <Button className="w-full bg-yellow-500 hover:bg-yellow-400 text-red-950 h-12 font-semibold shadow-md">
                    Matricular Agora
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Bombeiro Profissional */}
            <Card className="border-2 border-red-700 hover:border-yellow-400 hover:shadow-2xl transition-all duration-300 hover-lift overflow-hidden bg-red-900/50 backdrop-blur-sm flex flex-col">
              <CardHeader className="bg-gradient-to-br from-orange-500 to-yellow-500 text-white p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold text-white">Bombeiro Profissional</CardTitle>
                    <p className="text-white/90 text-sm font-medium">Curso Profissionalizante</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6 space-y-6 flex-grow flex flex-col">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <DollarSign className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-white mb-1">Investimento</p>
                      <p className="text-sm text-red-100">
                        Inscrição: <span className="text-yellow-300 font-semibold">R$ 110,00</span>
                      </p>
                      <p className="text-sm text-red-100">
                        Mensalidade: <span className="text-yellow-300 font-semibold">R$ 160,00</span>
                      </p>
                      <p className="text-xs text-red-200 italic mt-1">(início 30 dias após inscrição)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-white mb-1">Duração</p>
                      <p className="text-sm text-red-100">
                        <span className="text-yellow-300 font-semibold">10 meses</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-white mb-1">Idade</p>
                      <p className="text-sm text-red-100">
                        <span className="text-yellow-300 font-semibold">De 18 a 48 anos</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-white mb-1">Horário</p>
                      <p className="text-sm text-red-100">
                        <span className="text-yellow-300 font-semibold">07h40 às 12h00</span>
                      </p>
                      <p className="text-sm text-yellow-300 font-semibold mt-1">Aulas somente aos sábados</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <p className="font-semibold text-green-400">Certificado incluso</p>
                  </div>
                </div>

                <Link href="/auth/sign-up" className="block mt-auto">
                  <Button className="w-full bg-yellow-500 hover:bg-yellow-400 text-red-950 h-12 font-semibold shadow-md">
                    Matricular Agora
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Card className="inline-block border border-red-700 bg-red-900/50 backdrop-blur-sm shadow-lg">
              <CardContent className="p-4">
                <p className="text-sm font-medium text-red-100">
                  Fardamento: <span className="text-yellow-300 font-semibold">Camisa – R$ 55,00</span>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-red-950">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/20 border border-yellow-400/30 rounded-full text-sm font-semibold text-yellow-300 mb-4">
              <Star className="w-4 h-4" />
              Diferenciais
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-4 text-white">Por que escolher a Firemen?</h3>
            <p className="text-lg text-red-100 leading-relaxed">Formação presencial com gestão digital facilitada</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: MapPin,
                title: "Aulas Presenciais",
                description: "Treinamento 100% presencial com prática real e equipamentos profissionais",
              },
              {
                icon: Award,
                title: "Certificação Reconhecida",
                description: "Certificado válido em todo território nacional e reconhecido pelo mercado",
              },
              {
                icon: Users,
                title: "Instrutores Experientes",
                description: "Profissionais com anos de experiência em combate a incêndios",
              },
              {
                icon: Clock,
                title: "Portal do Aluno",
                description: "Acesse suas notas e mensalidades online a qualquer momento",
              },
              {
                icon: Shield,
                title: "Prática Intensiva",
                description: "Simulações reais de combate a incêndio e primeiros socorros",
              },
              {
                icon: CheckCircle,
                title: "Suporte Direto",
                description: "Contato via WhatsApp para dúvidas e suporte",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="border border-red-700 hover:border-yellow-400 hover:shadow-2xl transition-all duration-300 hover-lift bg-red-900/50 backdrop-blur-sm"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-yellow-400" />
                  </div>
                  <h4 className="text-lg font-semibold mb-2 text-white">{feature.title}</h4>
                  <p className="text-sm text-red-100 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6 overflow-hidden bg-gradient-to-br from-primary to-red-700">
        <div className="absolute inset-0 z-0 opacity-10">
          <Image src="/firemen-logo-glow.jpg" alt="Firemen background" fill className="object-cover" />
        </div>

        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="text-center text-white space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium text-white">
              <Flame className="w-4 h-4" />
              Vagas Limitadas
            </div>
            <h3 className="text-4xl md:text-5xl font-bold leading-tight">Pronto para começar sua carreira?</h3>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Cadastre-se agora e tenha acesso ao portal do aluno para acompanhar suas notas e mensalidades
            </p>
            <Link href="/auth/sign-up">
              <Button
                size="lg"
                className="text-base px-10 h-14 font-semibold bg-white hover:bg-gray-50 text-primary shadow-xl mt-4"
              >
                Matricular-se Agora
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-red-800 py-8 px-6 bg-red-900">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden p-1 border-2 border-yellow-400 shadow-sm">
                <Image
                  src="/logo-firemen.jpeg"
                  alt="Firemen Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-semibold text-white">Firemen Cursos</span>
                <p className="text-xs text-yellow-300">Bombeiro Civil Profissional</p>
              </div>
            </div>
            <p className="text-sm text-red-100">© 2025 Firemen Cursos. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
