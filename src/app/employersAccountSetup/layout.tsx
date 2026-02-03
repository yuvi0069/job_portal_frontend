
import type { Breakpoint } from '@mui/material/styles';
import AccountNavbar from 'src/sections/employer/employeraccount/accountnavbar';
import { AccountFooter } from 'src/sections/employer/employeraccount/accountfooter';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    const layoutQuery: Breakpoint = 'md';
    return (
        <div>

            <AccountNavbar>{children}</AccountNavbar>
            <AccountFooter layoutQuery={layoutQuery} />
        </div>
    );
};

export default MainLayout;