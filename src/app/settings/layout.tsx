// import { SimpleLayout } from 'src/layouts/simple';
import Dashboardnavbar from 'src/sections/employer/dashboardnavbar/dashboardnavbar';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    const layoutQuery: Breakpoint = 'md';
    return (
        <div>

            <Dashboardnavbar>{children}</Dashboardnavbar>
            <Dashboardfooter layoutQuery={layoutQuery} />
        </div>
    );
};

export default MainLayout;

