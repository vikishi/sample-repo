import { userService } from '../services/user.service';
import { userRepository } from '../repositories/user.repository';

beforeEach(() => {
  userRepository.clear();
});

describe('userService.createUser', () => {
  it('should create a user with valid input', () => {
    const result = userService.createUser({ email: 'alice@example.com', name: 'Alice', role: 'user' });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.email).toBe('alice@example.com');
      expect(result.value.id).toBeDefined();
    }
  });

  it('should return error when email is already in use', () => {
    userService.createUser({ email: 'alice@example.com', name: 'Alice', role: 'user' });
    const result = userService.createUser({ email: 'alice@example.com', name: 'Alice 2', role: 'user' });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.message).toMatch(/already in use/i);
    }
  });

  it('should return error for invalid email format', () => {
    const result = userService.createUser({ email: 'not-an-email', name: 'Bob', role: 'user' });
    expect(result.ok).toBe(false);
  });
});

describe('userService.getUser', () => {
  it('should return a user by id', () => {
    const created = userService.createUser({ email: 'bob@example.com', name: 'Bob', role: 'user' });
    if (!created.ok) throw new Error('setup failed');

    const result = userService.getUser(created.value.id);
    expect(result.ok).toBe(true);
  });

  it('should return error for unknown id', () => {
    const result = userService.getUser('nonexistent-id');
    expect(result.ok).toBe(false);
  });
});

// NOTE: updateUser and deleteUser are NOT tested yet.
// Use /generate-tests to write them — that's the exercise for Module 2!
