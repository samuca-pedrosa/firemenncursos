const MOCK_STUDENTS: any[] = [
  {
    id: "student-mock-001",
    user_id: "student-001",
    enrollment_number: "202401",
    course_name: "Bombeiro Profissional (18-48 anos)",
    start_date: "2024-01-15",
    status: "active",
    created_at: "2024-01-15T00:00:00Z",
    profiles: {
      id: "student-001",
      full_name: "João Silva",
      email: "aluno@firemen.com",
      cpf: "123.456.789-00",
      phone: "(11) 98765-4321",
      role: "student",
    },
  },
  {
    id: "student-mock-002",
    user_id: "student-002",
    enrollment_number: "202402",
    course_name: "Bombeiro Aprendiz e Juvenil (6-17 anos)",
    start_date: "2024-02-20",
    status: "active",
    created_at: "2024-02-20T00:00:00Z",
    profiles: {
      id: "student-002",
      full_name: "Maria Santos",
      email: "maria@example.com",
      cpf: "987.654.321-00",
      phone: "(11) 91234-5678",
      role: "student",
    },
  },
]

const MOCK_PROFILES: any[] = [
  {
    id: "admin-001",
    full_name: "Administrador",
    email: "admin@firemen.com",
    role: "admin",
  },
  {
    id: "student-001",
    full_name: "João Silva",
    email: "aluno@firemen.com",
    cpf: "123.456.789-00",
    phone: "(11) 98765-4321",
    role: "student",
  },
  {
    id: "samuel-001",
    full_name: "Samuel Pedrosa",
    email: "samuelpedrosaoficial@gmail.com",
    role: "admin",
  },
]

const MOCK_USERS = [
  {
    id: "admin-001",
    email: "admin@firemen.com",
    password: "admin123",
    role: "admin",
    name: "Administrador",
  },
  {
    id: "student-001",
    email: "aluno@firemen.com",
    password: "aluno123",
    role: "student",
    name: "Aluno Teste",
  },
  {
    id: "samuel-001",
    email: "samuelpedrosaoficial@gmail.com",
    password: "Hjklmno123",
    role: "admin",
    name: "Samuel Pedrosa",
  },
]

const MOCK_GRADES: any[] = [
  {
    id: "grade-1",
    student_id: "student-mock-001",
    subject: "Combate a Incêndio",
    grade: 9.5,
    exam_date: "2024-03-15",
    notes: "Excelente desempenho prático",
    created_at: "2024-03-15T00:00:00Z",
  },
  {
    id: "grade-2",
    student_id: "student-mock-001",
    subject: "Primeiros Socorros",
    grade: 8.7,
    exam_date: "2024-03-20",
    notes: null,
    created_at: "2024-03-20T00:00:00Z",
  },
]

const MOCK_PAYMENTS: any[] = [
  {
    id: "payment-1",
    student_id: "student-mock-001",
    amount: 500.0,
    due_date: "2024-02-01",
    status: "paid",
    paid_date: "2024-01-28",
    created_at: "2024-01-15T00:00:00Z",
  },
  {
    id: "payment-2",
    student_id: "student-mock-001",
    amount: 500.0,
    due_date: "2024-03-01",
    status: "pending",
    paid_date: null,
    created_at: "2024-01-15T00:00:00Z",
  },
]

const MOCK_SUBJECTS: any[] = [
  {
    id: "subject-1",
    name: "Combate a Incêndio",
    description: "Técnicas de combate a incêndio",
    created_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "subject-2",
    name: "Primeiros Socorros",
    description: "Atendimento pré-hospitalar",
    created_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "subject-3",
    name: "Prevenção de Incêndio",
    description: "Medidas preventivas",
    created_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "subject-4",
    name: "Salvamento em Altura",
    description: "Técnicas de resgate",
    created_at: "2024-01-01T00:00:00Z",
  },
]

export function createClient() {
  return {
    auth: {
      signInWithPassword: async (credentials: { email: string; password: string }) => {
        console.log("[v0] Mock Supabase: signInWithPassword called", credentials)

        const user = MOCK_USERS.find((u) => u.email === credentials.email && u.password === credentials.password)

        if (!user) {
          return {
            data: { user: null, session: null },
            error: { message: "Email ou senha inválidos" },
          }
        }

        if (typeof window !== "undefined") {
          const userData = JSON.stringify(user)
          localStorage.setItem("mock_user", userData)
          document.cookie = `mock_user=${encodeURIComponent(userData)}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`
          console.log("[v0] Mock Supabase: Cookie salvo para", user.email)
        }

        console.log("[v0] Mock Supabase: Login bem-sucedido para", user.email)

        return {
          data: {
            user: {
              id: user.id,
              email: user.email,
              user_metadata: { name: user.name },
            },
            session: {
              access_token: "mock-token",
              refresh_token: "mock-refresh",
            },
          },
          error: null,
        }
      },

      signUp: async (credentials: { email: string; password: string; options?: any }) => {
        console.log("[v0] Mock Supabase: signUp called", credentials)

        const existingUser = MOCK_USERS.find((u) => u.email === credentials.email)
        if (existingUser) {
          return {
            data: { user: null, session: null },
            error: { message: "Este email já está cadastrado" },
          }
        }

        const isAdmin = credentials.email.toLowerCase().includes("admin")

        const newUser = {
          id: `user-${Date.now()}`,
          email: credentials.email,
          password: credentials.password,
          role: isAdmin ? "admin" : "student",
          name: credentials.options?.data?.full_name || credentials.email.split("@")[0],
          phone: credentials.options?.data?.phone || "",
        }

        MOCK_USERS.push(newUser)

        const newProfile = {
          id: newUser.id,
          full_name: newUser.name,
          email: newUser.email,
          phone: newUser.phone,
          role: newUser.role,
        }
        MOCK_PROFILES.push(newProfile)

        console.log("[v0] Mock Supabase: Cadastro bem-sucedido para", newUser.email, "com role:", newUser.role)
        console.log("[v0] Mock Supabase: Profile criado para", newUser.email)

        return {
          data: {
            user: {
              id: newUser.id,
              email: newUser.email,
              user_metadata: {
                name: newUser.name,
                full_name: newUser.name,
                phone: newUser.phone,
              },
            },
          },
          error: null,
        }
      },

      getUser: async () => {
        console.log("[v0] Mock Supabase: getUser called")

        if (typeof window !== "undefined") {
          const storedUser = localStorage.getItem("mock_user")
          if (storedUser) {
            const user = JSON.parse(storedUser)
            return {
              data: {
                user: {
                  id: user.id,
                  email: user.email,
                  user_metadata: { name: user.name },
                },
              },
              error: null,
            }
          }
        }

        return { data: { user: null }, error: null }
      },

      signOut: async () => {
        console.log("[v0] Mock Supabase: signOut called")

        if (typeof window !== "undefined") {
          localStorage.removeItem("mock_user")
          document.cookie = "mock_user=; path=/; max-age=0"
          console.log("[v0] Mock Supabase: Cookie removido")
        }

        return { error: null }
      },
    },

    from: (table: string) => ({
      select: (columns?: string) => ({
        eq: (column: string, value: any) => ({
          single: async () => {
            console.log("[v0] Mock Supabase: select from", table, "where", column, "=", value)

            if (table === "profiles") {
              const profile = MOCK_PROFILES.find((p) => p.id === value)
              if (profile) {
                return { data: profile, error: null }
              }

              if (typeof window !== "undefined") {
                const storedUser = localStorage.getItem("mock_user")
                if (storedUser) {
                  const user = JSON.parse(storedUser)
                  if (user.id === value) {
                    return {
                      data: {
                        id: user.id,
                        role: user.role,
                        full_name: user.name,
                        email: user.email,
                        phone: user.phone || "",
                      },
                      error: null,
                    }
                  }
                }
              }
            }

            if (table === "students") {
              const student = MOCK_STUDENTS.find((s) => s.id === value || s.user_id === value)
              return { data: student || null, error: null }
            }

            if (table === "grades") {
              const grade = MOCK_GRADES.find((g) => g.id === value)
              return { data: grade || null, error: null }
            }

            if (table === "payments") {
              const payment = MOCK_PAYMENTS.find((p) => p.id === value)
              return { data: payment || null, error: null }
            }

            if (table === "subjects") {
              const subject = MOCK_SUBJECTS.find((s) => s.id === value)
              return { data: subject || null, error: null }
            }

            return { data: null, error: null }
          },
        }),
        order: (column: string, options?: any) => ({
          limit: async (count: number) => {
            console.log("[v0] Mock Supabase: select from", table, "order by", column)

            if (table === "students") {
              return { data: MOCK_STUDENTS, error: null }
            }

            if (table === "grades") {
              return { data: MOCK_GRADES, error: null }
            }

            if (table === "payments") {
              return { data: MOCK_PAYMENTS, error: null }
            }

            if (table === "subjects") {
              return { data: MOCK_SUBJECTS, error: null }
            }

            return { data: [], error: null }
          },
        }),
      }),
      insert: async (data: any) => {
        console.log("[CLIENT] Mock Supabase: insert into", table, data)

        if (table === "students") {
          const newStudent = {
            id: `student-${Date.now()}`,
            ...data,
            created_at: new Date().toISOString(),
          }

          const profile = MOCK_PROFILES.find((p) => p.id === data.user_id)
          if (profile) {
            newStudent.profiles = profile
          }

          MOCK_STUDENTS.push(newStudent)
          console.log("[CLIENT] Mock Supabase: Student added to mock database", newStudent)

          return { data: newStudent, error: null }
        }

        if (table === "profiles") {
          const newProfile = {
            id: data.id || `profile-${Date.now()}`,
            ...data,
          }
          MOCK_PROFILES.push(newProfile)
          console.log("[CLIENT] Mock Supabase: Profile added to mock database", newProfile)
          return { data: newProfile, error: null }
        }

        if (table === "grades") {
          const newGrade = {
            id: `grade-${Date.now()}`,
            ...data,
            created_at: new Date().toISOString(),
          }
          MOCK_GRADES.push(newGrade)
          console.log("[CLIENT] Mock Supabase: Grade added to mock database", newGrade)
          return { data: newGrade, error: null }
        }

        if (table === "payments") {
          const newPayment = {
            id: `payment-${Date.now()}`,
            ...data,
            created_at: new Date().toISOString(),
          }
          MOCK_PAYMENTS.push(newPayment)
          console.log("[CLIENT] Mock Supabase: Payment added to mock database", newPayment)
          return { data: newPayment, error: null }
        }

        if (table === "subjects") {
          const newSubject = {
            id: `subject-${Date.now()}`,
            ...data,
            created_at: new Date().toISOString(),
          }
          MOCK_SUBJECTS.push(newSubject)
          console.log("[CLIENT] Mock Supabase: Subject added to mock database", newSubject)
          return { data: newSubject, error: null }
        }

        return {
          data: { id: Date.now().toString(), ...data },
          error: null,
        }
      },
      update: async (data: any) => {
        console.log("[v0] Mock Supabase: update", table, data)
        return { data, error: null }
      },
      delete: async () => {
        console.log("[v0] Mock Supabase: delete from", table)
        return { data: null, error: null }
      },
    }),
  } as any
}

export { MOCK_STUDENTS, MOCK_PROFILES, MOCK_USERS, MOCK_GRADES, MOCK_PAYMENTS, MOCK_SUBJECTS }
