import { CONFIG } from 'src/config-global';
import ApplyJobForm from 'src/sections/_career/details/apply-job-form';


// ----------------------------------------------------------------------

export const metadata = { title: `Apply Job | ${CONFIG.appName}` };

export default function Page() {
    return (
        <ApplyJobForm />
    );
}
