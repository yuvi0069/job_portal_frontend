'use client';
import Sidebar from "src/sections/employer/dashboard/sidebar";
import { Box } from "@mui/material";
import Applicantprofile from "src/sections/employer/applicantprofile/applicantprofile";


type ViewProps = {
    id: any;
};


export function Applicantprofileview({ id }: ViewProps) {
    return (
        <>
            <Box sx={styles.container}>
                <Box sx={styles.sidebar}>
                    <Sidebar />
                </Box>
                <Box sx={styles.content}>
                    <Applicantprofile id={id} />
                </Box>
            </Box>
        </>
    );
}

const styles = {
    container: {
        display: "flex",
        height: "100vh",
        overflow: "hidden",
    },
    sidebar: {
        height: "100vh",
        overflow: "hidden",
        width: "250px",
    },
    content: {
        flex: 1,
        overflowY: "auto",
        padding: 2,
        '&::-webkit-scrollbar': { display: 'none' },
        scrollbarWidth: 'none',
    },
};
