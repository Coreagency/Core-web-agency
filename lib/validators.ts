import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().max(20).optional().or(z.literal("")),
  company: z.string().max(120).optional().or(z.literal("")),
  projectType: z.string().min(2).max(80),
  budgetRange: z.string().min(2).max(80),
  timeline: z.string().min(2).max(80),
  goal: z.string().min(4).max(200),
  message: z.string().min(10).max(1200)
});

export const authSignInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export const authSignUpSchema = z
  .object({
    email: z.string().email(),
    password: z.string().min(6),
    confirmPassword: z.string().min(6)
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email()
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type SignInValues = z.infer<typeof authSignInSchema>;
export type SignUpValues = z.infer<typeof authSignUpSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
