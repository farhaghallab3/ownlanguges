"use server"
import { z } from "zod"
import { signupSchema, loginSchema } from "./utils/zodSchemas"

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
    await new Promise((resolve) => setTimeout(resolve, 3000))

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

    // simulate a delay
    await new Promise((resolve) => setTimeout(resolve, 3000))

    console.log(values)
    return {
        status: 'success',
        message: 'Login successful'
    }
}
