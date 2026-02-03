import { CONFIG } from 'src/config-global';
import { SignUpIllustrationView } from 'src/sections/auth/sign-up-illustration-view';

export const metadata = { title: `Log In | ${CONFIG.appName}` };

export default function Page() {
  return <SignUpIllustrationView />;
}
