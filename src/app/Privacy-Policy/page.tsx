import { CONFIG } from 'src/config-global';

import { PrivacyPolicyView } from 'src/sections/Privacy-Policy/view/privacy-policy-view';


// ----------------------------------------------------------------------

export const metadata = { title: `Privacy Policy | ${CONFIG.appName}` };

export default function Page() {
  return <PrivacyPolicyView />;
}
