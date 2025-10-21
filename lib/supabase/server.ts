import { cookies } from "next/headers"
import { MOCK_STUDENTS, MOCK_PROFILES, MOCK_GRADES, MOCK_PAYMENTS, MOCK_SUBJECTS } from "./client"

export async function createClient() {
  return {
    auth: {
      getUser: async () => {
        console.log("[SERVER] Mock Supabase Server: getUser called")

        try {
          const cookieStore = await cookies()
          const userCookie = cookieStore.get("mock_user")

          if (userCookie) {
            const user = JSON.parse(decodeURIComponent(userCookie.value))
            console.log("[SERVER] Mock Supabase Server: Usuário encontrado no cookie:", user.email)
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
        } catch (error) {
          console.log("[SERVER] Mock Supabase Server: Erro ao ler cookie:", error)
        }

        console.log("[SERVER] Mock Supabase Server: Nenhum usuário autenticado")
        return { data: { user: null }, error: null }
      },
      signOut: async () => {
        console.log("[SERVER] Mock Supabase Server: signOut called")
        return { error: null }
      },
    },
    from: (table: string) => ({
      select: (columns?: string) => ({
        eq: (column: string, value: any) => ({
          single: async () => {
            console.log("[SERVER] Mock Supabase Server: select from", table, "where", column, "=", value)

            if (table === "profiles") {
              const profile = MOCK_PROFILES.find((p) => p.id === value)
              if (profile) {
                return { data: profile, error: null }
              }

              try {
                const cookieStore = await cookies()
                const userCookie = cookieStore.get("mock_user")

                if (userCookie) {
                  const user = JSON.parse(decodeURIComponent(userCookie.value))
                  if (user.id === value) {
                    return {
                      data: {
                        id: user.id,
                        role: user.role,
                        name: user.name,
                        email: user.email,
                      },
                      error: null,
                    }
                  }
                }
              } catch (error) {
                console.log("[SERVER] Mock Supabase Server: Erro ao ler cookie:", error)
              }
            }

            if (table === "students") {
              const student = MOCK_STUDENTS.find((s) => s.id === value || s.user_id === value)
              return { data: student || null, error: null }
            }

            if (table === "grades") {
              const grades = MOCK_GRADES.filter((g) => g[column] === value)
              return { data: grades, error: null }
            }

            if (table === "payments") {
              const payments = MOCK_PAYMENTS.filter((p) => p[column] === value)
              return { data: payments, error: null }
            }

            if (table === "subjects") {
              const subject = MOCK_SUBJECTS.find((s) => s.id === value)
              return { data: subject || null, error: null }
            }

            return { data: null, error: null }
          },
          order: (column: string, options?: any) => ({
            limit: async (count: number) => {
              console.log("[SERVER] Mock Supabase Server: select from", table, "order by", column)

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
        order: (column: string, options?: any) => ({
          limit: async (count: number) => {
            console.log("[SERVER] Mock Supabase Server: select from", table, "order by", column)

            if (table === "students") {
              console.log(
                "[SERVER] Mock Supabase Server: Returning",
                MOCK_STUDENTS.length,
                "students from shared array",
              )
              return {
                data: MOCK_STUDENTS,
                error: null,
              }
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
        limit: async (count: number) => {
          console.log("[SERVER] Mock Supabase Server: select from", table)

          if (table === "subjects") {
            return { data: MOCK_SUBJECTS, error: null }
          }

          return { data: [], error: null }
        },
      }),
      insert: async (data: any) => {
        console.log("[SERVER] Mock Supabase Server: insert into", table, data)
        return {
          data: { id: Date.now().toString(), ...data },
          error: null,
        }
      },
      update: async (data: any) => {
        console.log("[SERVER] Mock Supabase Server: update", table, data)
        return { data, error: null }
      },
      delete: async () => {
        console.log("[SERVER] Mock Supabase Server: delete from", table)
        return { data: null, error: null }
      },
    }),
  } as any
}
