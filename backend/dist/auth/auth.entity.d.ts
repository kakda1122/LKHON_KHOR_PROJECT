export type UserRole = 'user' | 'admin' | 'superadmin';
export declare class User {
    id: number;
    email: string;
    password: string;
    name: string;
    role: UserRole;
    created_at: Date;
}
