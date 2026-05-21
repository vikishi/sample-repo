export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  createdAt: Date;
  updatedAt: Date;
}

export type CreateUserInput = Pick<User, 'email' | 'name' | 'role'>;
export type UpdateUserInput = Partial<Pick<User, 'name' | 'role'>>;

export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };
