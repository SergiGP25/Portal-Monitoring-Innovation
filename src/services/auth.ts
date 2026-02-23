/**
 * AuthService - Manejo de autenticación JWT y almacenamiento de tokens
 */

import { API_BASE_URL } from '@/constants/api'

const TOKEN_KEY = 'auth_token'

export interface TokenResponse {
    access_token: string
    token_type: string
}

export const authService = {
    /**
     * Guarda el token en localStorage
     */
    setToken(token: string): void {
        localStorage.setItem(TOKEN_KEY, token)
    },

    /**
     * Obtiene el token del localStorage
     */
    getToken(): string | null {
        return localStorage.getItem(TOKEN_KEY)
    },

    /**
     * Elimina el token del localStorage (Logout)
     */
    logout(): void {
        localStorage.removeItem(TOKEN_KEY)
    },

    /**
     * Verifica si el usuario está autenticado
     */
    isLoggedIn(): boolean {
        return !!this.getToken()
    },

    /**
     * Realiza el login enviando las credenciales en formato x-www-form-urlencoded
     * como requiere OAuth2PasswordBearer de FastAPI
     */
    async login(username: string, password: string): Promise<TokenResponse> {
        const formData = new URLSearchParams()
        formData.append('username', username)
        formData.append('password', password)

        const response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: formData.toString(),
        })

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}))
            throw new Error(errorData.detail || 'Credenciales inválidas')
        }

        const data: TokenResponse = await response.json()
        this.setToken(data.access_token)
        return data
    },

    /**
     * Registra un nuevo usuario
     */
    async register(username: string, email: string, password: string): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/api/v1/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, email, password }),
        })

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}))
            // FastAPI suele devolver el error en 'detail'
            throw new Error(errorData.detail || 'Error al registrar usuario')
        }
    }
}
