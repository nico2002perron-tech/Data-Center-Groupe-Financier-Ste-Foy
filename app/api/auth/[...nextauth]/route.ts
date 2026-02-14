import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { compare } from "bcryptjs"
import { supabase } from "@/lib/supabase"
import type { NextAuthOptions } from "next-auth"

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null

                // Fetch user
                const { data: users, error } = await supabase
                    .from("users")
                    .select("*")
                    .eq("email", credentials.email)
                    .limit(1)

                if (error || !users || users.length === 0) return null
                const user = users[0]

                // Verify password
                const isValid = await compare(credentials.password, user.password_hash)
                if (!isValid) return null

                // Check status (Block if pending or revoked)
                if (user.status !== 'active') {
                    throw new Error("Account not active")
                }

                // Return user object
                return {
                    id: user.id,
                    name: `${user.first_name} ${user.last_name}`,
                    email: user.email,
                    role: user.role,
                    status: user.status
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role
                token.status = user.status
                token.id = user.id
            }
            return token
        },
        async session({ session, token }) {
            if (token) {
                session.user.role = token.role
                session.user.status = token.status
                session.user.id = token.id
            }
            return session
        }
    },
    pages: {
        signIn: '/login',
    },
    session: {
        strategy: "jwt",
    }
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
