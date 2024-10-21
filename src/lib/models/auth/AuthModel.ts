import type { AuthRequestSchema } from '$lib/schemas/UserManagementSchema';
import { z } from 'zod';

export type AuthRequest = z.infer<typeof AuthRequestSchema>;

export interface AuthResponseJson {
	jwttoken: string;
}

export interface JwtPayload {
	organisation_id?: string;
	user_id: string;
	roles: string[];
	sub?: string;
	iat?: string;
	exp?: number;
}
