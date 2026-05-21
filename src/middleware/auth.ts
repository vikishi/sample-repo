import { Request, Response, NextFunction } from 'express';

// Intentionally simplified for course exercises — not production auth
const VALID_API_KEYS = new Set(['dev-key-123', 'test-key-456']);

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey || typeof apiKey !== 'string') {
    res.status(401).json({ error: 'Missing API key' });
    return;
  }

  if (!VALID_API_KEYS.has(apiKey)) {
    res.status(403).json({ error: 'Invalid API key' });
    return;
  }

  next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  // TODO: implement role checking — this is a bug to find with /auto-code-review
  next();
}
