import { AuthCenteredLayout } from 'src/layouts/auth/centered';
import { AuthIllustrationLayout } from 'src/layouts/auth/illustration';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return <AuthCenteredLayout>{children}</AuthCenteredLayout>;
}
