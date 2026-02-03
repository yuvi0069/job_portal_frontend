'use client';

import { SettingsLandingView } from 'src/sections/employer/view/settings-landing-view';
import withAuth from 'src/utils/auth';

// export const metadata = { title: `Employer Dashboard | Career - ${CONFIG.appName}` };

const Page = () => {
    return (
        <SettingsLandingView />
    )
};

export default withAuth(Page, { allowedRoles: ['Employer'] });