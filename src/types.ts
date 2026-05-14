export interface UserType {
    id: string;
    name: string;
    email: string;
    isActive: boolean;
    role: "user" | "editor" | "admin";
}