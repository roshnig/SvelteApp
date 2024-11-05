export interface UserData {
	id: string;
	username: string;
	roles: Role[];
}

export interface Role {
	id: string;
	displayName?: string;
	hasRole?: boolean;
	internalName?: string;
	description?: string;
	numUsers?: string;
}
