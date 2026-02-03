import { z as zod } from 'zod';

// ----------------------------------------------------------------------
// Reusable validation schemas
const emailSchema = zod
  .string()
  .min(1, { message: 'Email is required!' })
  .email({ message: 'Email must be a valid email address!' });

const passwordSchema = zod
  .string()
  .min(1, { message: 'Password is required!' })
  .min(6, { message: 'Password must be at least 6 characters!' });

const confirmPasswordSchema = passwordSchema.min(1, { message: 'Confirm password is required!' });

// ----------------------------------------------------------------------
// Sign In Schema
export type SignInSchemaType = zod.infer<typeof SignInSchema>;
export const SignInSchema = zod.object({
  email: emailSchema,
  password: passwordSchema,
});

// ----------------------------------------------------------------------
// Sign Up Schema
export type SignUpSchemaType = zod.infer<typeof SignUpSchema>;
export const SignUpSchema = zod
  .object({
    fullName: zod.string().min(1, { message: 'Full name is required!' }),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match!',
    path: ['confirmPassword'],
  });

// ----------------------------------------------------------------------
// Reset Password Schema
export type ResetPasswordSchemaType = zod.infer<typeof ResetPasswordSchema>;
export const ResetPasswordSchema = zod.object({
  email: emailSchema,
});

// ----------------------------------------------------------------------
// Update Password Schema
export type UpdatePasswordSchemaType = zod.infer<typeof UpdatePasswordSchema>;
export const UpdatePasswordSchema = zod
  .object({
    code: zod.string().min(1, { message: 'Code is required!' }).min(6, { message: 'Code must be at least 6 characters!' }),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match!',
    path: ['confirmPassword'],
  });

// ----------------------------------------------------------------------
// Verify Schema
export type VerifySchemaType = zod.infer<typeof VerifySchema>;
export const VerifySchema = zod.object({
  code: zod.string().min(1, { message: 'Code is required!' }).min(6, { message: 'Code must be at least 6 characters!' }),
});
