import * as Yup from 'yup';

// @define schema
export const RegisterSchema = Yup.object({
  username: Yup.string().min(6, {
    message: 'Username must be at least 6 characters',
  }),
  email: Yup.string().email({message: 'Invalid email'}),
  password: Yup.string().min(6, {
    message: 'Password must be at least 6 characters',
  }),
  confirmPassword: Yup.string().min(6, {
    message: 'Password must be at least 6 characters',
  }),
});

export const LoginScheme = RegisterSchema.omit(['username', 'confirmPassword']);

// @define type
export type RegisterForm = Yup.InferType<typeof RegisterSchema>;
export type LoginForm = Yup.InferType<typeof LoginScheme>;
