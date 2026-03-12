import { email, z } from "zod";

export const useNameValidation = z
  .string()
  .min(2, "Name must be at least 2 characters")
  .max(20, "Name must be at most 20 characters")
  .regex(/^[a-zA-Z0-9]+$/, "Name can only contain letters and numbers");

export const signupSchema = z.object({
  username: useNameValidation,
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
export const signinSchema = z.object({
  identifier: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
