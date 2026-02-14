export type UserRole = 'admin' | 'conseiller';
export type UserStatus = 'pending' | 'active' | 'revoked';

export interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    team_id?: string;
    created_at: string;
    // password_hash and activation_key are not exposed in this type for security, 
    // but might be needed internally.
}

export interface Team {
    id: string;
    name: string;
    created_at: string;
}

export interface AuthError {
    message: string;
}
