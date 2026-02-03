import { CONFIG } from 'src/config-global';
import { NotificationLandingView } from 'src/sections/employer/view/notification-landing-view';

export const metadata = { title: `Notifications | ${CONFIG.appName}` };

export default function Page() {
    return <NotificationLandingView/>
}