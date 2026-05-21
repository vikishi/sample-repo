import { userRepository } from '../repositories/user.repository';
import { User, CreateUserInput, UpdateUserInput, Result } from '../types/user';

export const userService = {
  listUsers(): Result<User[]> {
    return { ok: true, value: userRepository.findAll() };
  },

  getUser(id: string): Result<User> {
    const user = userRepository.findById(id);
    if (!user) {
      return { ok: false, error: new Error(`User ${id} not found`) };
    }
    return { ok: true, value: user };
  },

  createUser(input: CreateUserInput): Result<User> {
    if (!input.email || !input.name) {
      return { ok: false, error: new Error('email and name are required') };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.email)) {
      return { ok: false, error: new Error('Invalid email format') };
    }

    const existing = userRepository.findByEmail(input.email);
    if (existing) {
      return { ok: false, error: new Error('Email already in use') };
    }

    const user = userRepository.create(input);
    return { ok: true, value: user };
  },

  updateUser(id: string, input: UpdateUserInput): Result<User> {
    const existing = userRepository.findById(id);
    if (!existing) {
      return { ok: false, error: new Error(`User ${id} not found`) };
    }

    const updated = userRepository.update(id, input);
    if (!updated) {
      return { ok: false, error: new Error('Update failed') };
    }
    return { ok: true, value: updated };
  },

  deleteUser(id: string): Result<void> {
    const existing = userRepository.findById(id);
    if (!existing) {
      return { ok: false, error: new Error(`User ${id} not found`) };
    }
    userRepository.delete(id);
    return { ok: true, value: undefined };
  },
};
