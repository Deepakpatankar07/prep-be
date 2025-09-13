import {z} from "zod"

export const SignupSchema = z.object(
    {
        username: z.string().nonempty("username is required").min(2, "username must be at least 2 characters long"),
        email: z.email("Invalid email format").nonempty("email is required"),
        password: z.string().nonempty("password is required").min(8, "password must be at least 8 characters long")
    }
)

export const LoginSchema = z.object(
    {
        email: z.email("Invalid email format").nonempty("email is required"),
        password: z.string().nonempty("password is required").min(8, "password must be at least 8 characters long")
    }
)