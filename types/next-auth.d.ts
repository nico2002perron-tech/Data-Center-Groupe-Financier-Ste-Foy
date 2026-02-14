import { DefaultSession, DefaultUser } from "next-auth"
import { JWT, DefaultJWT } from "next-auth/jwt"
import { UserRole, UserStatus } from "./index"

declare module "next-auth" {
    interface Session {
        user: {
            id: string
            role: UserRole
            status: UserStatus
        } & DefaultSession["user"]
    }

    interface User extends DefaultUser {
        role: UserRole
        status: UserStatus
    }
}

declare module "next-auth/jwt" {
    interface JWT extends DefaultJWT {
        id: string
        role: UserRole
        status: UserStatus
    }
}
