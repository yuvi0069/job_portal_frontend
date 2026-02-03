import { CONFIG } from 'src/config-global';

import { CareerPostsView } from 'src/sections/_career/view/career-posts-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Post list | ${CONFIG.appName}` };

export default function Page() {
  return <CareerPostsView />;
}
