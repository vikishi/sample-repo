import { randomUUID } from 'crypto';
import { User, CreateUserInput, UpdateUserInput } from '../types/user';

// In-memory store — no database setup required for the course exercises
const store = new Map<string, User>();

export const userRepository = {
  findAll(): User[] {
    return Array.from(store.values());
  },

  findById(id: string): User | undefined {
    return store.get(id);
  },

  findByEmail(email: string): User | undefined {
    return Array.from(store.values()).find((u) => u.email === email);
  },

  create(input: CreateUserInput): User {
    const now = new Date();
    const user: User = {
      id: randomUUID(),
      ...input,
      createdAt: now,
      updatedAt: now,
    };
    store.set(user.id, user);
    return user;
  },

  update(id: string, input: UpdateUserInput): User | undefined {
    const existing = store.get(id);
    if (!existing) return undefined;
    const updated: User = { ...existing, ...input, updatedAt: new Date() };
    store.set(id, updated);
    return updated;
  },

  delete(id: string): boolean {
    return store.delete(id);
  },

  clear(): void {
    store.clear();
  },
};
