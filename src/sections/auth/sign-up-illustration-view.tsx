'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { paths } from 'src/routes/paths';

import { Form } from 'src/components/hook-form';

import { FormHead } from './components/form-head';
import { SignUpSchema } from './components/schema';
import { SignUpForm } from './components/sign-up-form';
// import { FormDivider } from './components/form-divider';
// import { FormSocials } from './components/form-socials';
// import { SignUpTerms } from './components/sign-up-terms';

import type { SignUpSchemaType } from './components/schema';

export function SignUpIllustrationView() {
  const defaultValues = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  const methods = useForm<SignUpSchemaType>({
    resolver: zodResolver(SignUpSchema),
    defaultValues,
  });

  const { reset, handleSubmit } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      console.log('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <>
      <FormHead
        variant="register"
        title="Register"
        href={paths.signIn('JobSeeker')}
        sx={{
          mb: 3,
          textAlign: { xs: 'center', md: 'left' },
        }}
      />

      <Form methods={methods} onSubmit={onSubmit}>
        <SignUpForm />
      </Form>

      {/* <SignUpTerms /> */}
      {/* Signup with goggle functionality */}
      {/* <FormDivider label="or continue with" />

      <FormSocials /> */}
    </>
  );
}
