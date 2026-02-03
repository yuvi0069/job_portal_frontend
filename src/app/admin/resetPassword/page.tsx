import { CONFIG } from 'src/config-global';
import { AdminResetPassword } from 'src/sections/auth/admin-reset-password-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Reset password - ${CONFIG.appName}` };

export default function Page() {
  return <AdminResetPassword />;
}
