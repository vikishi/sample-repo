import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { userService } from '../services/user.service';
import { requireAuth, requireAdmin } from '../middleware/auth';

const router = Router();

const CreateUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(100),
  role: z.enum(['admin', 'user']).default('user'),
});

const UpdateUserSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  role: z.enum(['admin', 'user']).optional(),
});

// GET /users — list all users
router.get('/', requireAuth, (req: Request, res: Response) => {
  const result = userService.listUsers();
  if (!result.ok) {
    res.status(500).json({ error: result.error.message });
    return;
  }
  res.json(result.value);
});

// GET /users/:id — get a single user
router.get('/:id', requireAuth, (req: Request, res: Response) => {
  const result = userService.getUser(req.params.id);
  if (!result.ok) {
    res.status(404).json({ error: result.error.message });
    return;
  }
  res.json(result.value);
});

// POST /users — create a user
router.post('/', requireAuth, (req: Request, res: Response) => {
  const parsed = CreateUserSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
    return;
  }

  const result = userService.createUser(parsed.data);
  if (!result.ok) {
    res.status(409).json({ error: result.error.message });
    return;
  }
  res.status(201).json(result.value);
});

// PATCH /users/:id — update a user
router.patch('/:id', requireAuth, (req: Request, res: Response) => {
  const parsed = UpdateUserSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
    return;
  }

  const result = userService.updateUser(req.params.id, parsed.data);
  if (!result.ok) {
    res.status(404).json({ error: result.error.message });
    return;
  }
  res.json(result.value);
});

// DELETE /users/:id — admin only
router.delete('/:id', requireAuth, requireAdmin, (req: Request, res: Response) => {
  const result = userService.deleteUser(req.params.id);
  if (!result.ok) {
    res.status(404).json({ error: result.error.message });
    return;
  }
  res.status(204).send();
});

export default router;
