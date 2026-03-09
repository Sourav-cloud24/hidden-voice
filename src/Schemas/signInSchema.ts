import z from "zod";

export const signupSchema = z.object({
    userName: z.string(),
    password: z.string()
})