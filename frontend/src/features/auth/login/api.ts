import { apiClient } from '../../../shared/api/client';
import type { User } from '../../../shared/types/user';

type LoginRequest = {
    email: string
    password: string
}

type LoginResponse = {
    user: User
    accessToken: string
}

export function login(data: LoginRequest) {
    return apiClient<LoginResponse>('/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
}