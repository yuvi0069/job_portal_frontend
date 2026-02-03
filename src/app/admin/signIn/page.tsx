'use client';

import { useParams } from 'next/navigation';
import { CONFIG } from 'src/config-global';

import { SignInCenteredView } from 'src/sections/auth/sign-in-centered-view';

// import { SignInIllustrationView } from 'src/sections/auth/sign-in-illustration-view';

// export const metadata = { title: `Log In - ${CONFIG.appName}` };

export default function Page() {
  const params = useParams();

  const { useRole } = params;
  return <SignInCenteredView />;
}
