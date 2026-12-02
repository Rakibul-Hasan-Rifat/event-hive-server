export interface IUser {
    id: number,
    name: string,
    role: Role,
    email: string,
    password: string,
    created_at: Date,
    updated_at: Date
}

export type Role = "organizer" | "attendee"