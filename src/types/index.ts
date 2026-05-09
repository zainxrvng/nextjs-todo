// Shared TypeScript interfaces — Hachiman owns
// Per brief: no `any` types allowed anywhere

export type Priority = "LOW" | "MED" | "HIGH";
export type Status = "PENDING" | "IN_PROGRESS" | "DONE";

export interface IUser {
  _id: string;
  name: string;
  email: string;
  bio?: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITodo {
  _id: string;
  userId: string;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Standard server-action return shape (per brief: every action returns this)
export type ActionResult<T = unknown> =
  | { success: true; data: T }
  | { success: false; error: string };

// Filter shape for getAllTodos
export interface TodoFilters {
  status?: Status;
  priority?: Priority;
  search?: string;
  page?: number;
  limit?: number;
}
