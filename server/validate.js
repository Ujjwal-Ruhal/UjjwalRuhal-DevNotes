// What this file does: Defines trusted input checks shared by account routes. Why we need it: Browser checks can be bypassed, so the server must validate every value. How it connects: auth routes parse request bodies with these schemas.
import { z } from 'zod'

const commonPasswords = new Set(['password123', 'password1234', 'password12345', 'qwerty12345', 'qwertyuiop', 'letmein1234', '1234567890', '12345678901', 'iloveyou1234', 'welcome1234', 'admin123456', 'abc123456789', 'p@ssw0rd123', 'changeme1234', 'monkey12345'])
export const signupSchema = z.object({ name: z.string().trim().min(1).max(80), email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()), password: z.string().min(10).max(128).refine((value) => !commonPasswords.has(value.toLowerCase()), 'Choose a less common password') }).strict()
export const loginSchema = z.object({ email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()), password: z.string().min(1).max(128) }).strict()
