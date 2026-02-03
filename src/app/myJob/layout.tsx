// import { SimpleLayout } from 'src/layouts/simple';
import Dashboardnavbar from 'src/sections/employer/dashboardnavbar/dashboardnavbar';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <div>

            <Dashboardnavbar>{children}</Dashboardnavbar>
        </div>
    );
};

export default MainLayout;

