import { CONFIG } from 'src/config-global';

import { CareerLandingView } from 'src/sections/_career/view/career-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Home | ${CONFIG.appName}` };

export default function Page() {
  return <CareerLandingView />;
}
