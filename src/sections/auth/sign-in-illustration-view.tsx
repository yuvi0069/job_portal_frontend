'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { paths } from 'src/routes/paths';

import { Form } from 'src/components/hook-form';

import { FormHead } from './components/form-head';
import { SignInSchema } from './components/schema';
import { SignInForm } from './components/sign-in-form';
// import { FormSocials } from './components/form-socials';
// import { FormDivider } from './components/form-divider';

import type { SignInSchemaType } from './components/schema';


type ViewProps = {
  useRole: any;
};

export function SignInIllustrationView({ useRole }: ViewProps) {
  const defaultValues = {
    email: '',
    password: '',
  };

  const methods = useForm<SignInSchemaType>({
    resolver: zodResolver(SignInSchema),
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
        variant="sign-in"
        title="Log In"
        href={paths.signUp}
        sx={{
          mb: 3,
          textAlign: { xs: 'center', md: 'left' },
        }}
      />

      <Form methods={methods} onSubmit={onSubmit}>
        <SignInForm useRole={useRole}/>
      </Form>
      {/* Signin with goggle functionality */}
      {/* <FormDivider label="or continue with" /> */}

      {/* <FormSocials /> */}
    </>
  );
}
