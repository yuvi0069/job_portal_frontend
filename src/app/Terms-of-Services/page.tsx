import { CONFIG } from 'src/config-global';

import { TermsofServicesView } from 'src/sections/Terms-of-Services/view/terms-of-services-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Terms of Services | ${CONFIG.appName}` };

export default function Page() {
  return <TermsofServicesView />;
}
