import { z } from 'zod'

export const signUpSchema = z
  .object({
    login: z.email().min(3).max(50),
    password: z.string().min(8).max(24),
    confirmPassword: z.string().min(8).max(24),
  })
  .refine(
    ({ password, confirmPassword }) => password === confirmPassword,
    {
      message: 'Пароли не совпадают',
      path: ['confirmPassword'],
    }
  )

export type SignUpFormValues = z.infer<typeof signUpSchema>
