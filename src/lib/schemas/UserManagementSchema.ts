/* eslint-disable @typescript-eslint/no-unused-vars*/
import { z } from 'zod';

const passwordScema = z
	.string()
	.min(8, { message: 'Password must be 8 or more characters in length' });

export const AuthRequestSchema = z.object({
	username: z.string().min(3),
	password: z.string().min(3)
});
