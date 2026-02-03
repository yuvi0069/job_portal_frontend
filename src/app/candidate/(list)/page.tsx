import { _jobs } from 'src/_mock';
import { CONFIG } from 'src/config-global';
import { CareerCandidateView } from 'src/sections/_career/view/career-candidate-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Candidate | ${CONFIG.appName}` };

export default function Page() {
  return <CareerCandidateView />;
}
