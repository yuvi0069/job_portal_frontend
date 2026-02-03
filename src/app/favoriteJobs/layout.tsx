import Dashboardnavbar from 'src/sections/employer/dashboardnavbar/dashboardnavbar';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <>
            <Dashboardnavbar>{children}</Dashboardnavbar>
            
        </>
    );
};

export default MainLayout;
