"use server"
import { cookies } from "next/headers"
import { signupSchema, loginSchema } from "./utils/zodSchemas"
import { redirect } from "next/navigation"


const API_URL = process.env.API_URL || 'http://localhost:5001'

export async function handleSignup(values) {
    // compares the data form data to the schema
    const result = signupSchema.safeParse(values)

    if (!result.success) {
        return {
            status: 'error',
            message: result.error.message
        }
    }

    // simulate a delay
    // await new Promise((resolve) => setTimeout(resolve, 3000))
    // data look
    //     { 
    // "name": "ali",
    //  "email": "ali@gmail.com", 
    // "password": "123456q!",
    //  "confirm_password": "123456q!"
    //  }
    try {
        const datatoSend = {
            name: values.name,
            email: values.email,
            password: values.password,
            confirm_password: values.confirmPassword
        }
        console.log(datatoSend)
        const response = await fetch(`${API_URL}/signup/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datatoSend),
        });
        console.log(response)

        if (!response.ok) {
            return {
                status: 'error signing up',
                message: response.error
            }
        }
    } catch (error) {

    }
    return {
        status: 'success',
        message: 'Signup successful'
    }
}

export async function handleLogin(values) {

    // compares the data form data to the schema
    const result = loginSchema.safeParse(values)

    if (!result.success) {
        return {
            status: 'error',
            message: result.error.message
        }
    }

    try {
        const response = await fetch(`${API_URL}/login/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(result.data),
        });


        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ message: 'Login failed' }));
            return {
                status: 'error',
                message: errorData.message || 'Invalid email or password'
            }
        }


        const data = await response.json();

        // Store the JWT token in cookies
        if (data.access && data.refresh) {
            const cookieStore = await cookies()

            // Store access token
            cookieStore.set('access_token', data.access, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7, // 1 week
                path: '/',
            });

            // Store refresh token
            cookieStore.set('refresh_token', data.refresh, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 30, // 30 days
                path: '/',
            });

            // Store user data in a non-httpOnly cookie for client-side access
            cookieStore.set('user_data', JSON.stringify({
                user_id: data.user_id,
                name: data.name,
                email: data.email
            }), {
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7, // 1 week
                path: '/',
            });

        }

        return {
            status: 'success',
            message: data.message || 'Login successful!',
            user: {
                user_id: data.user_id,
                name: data.name,
                email: data.email
            }
        }
    } catch (error) {
        console.error('Login error:', error);
        return {
            status: 'error',
            message: 'Network error. Please try again.'
        }
    }
}

// logout action
export async function handleLogout() {
    const cookieStore = await cookies()
    cookieStore.delete('access_token')
    cookieStore.delete('refresh_token')
    cookieStore.delete('user_data')
    // refresh the page
    redirect('/login')
}

