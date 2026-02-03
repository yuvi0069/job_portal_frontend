'use client';

import Sidebar from "src/sections/employer/dashboard/sidebar";
import { Box } from "@mui/material";
import Jobapplications from "../jobapplications/jobapplications";


type ViewProps = {
    id: any;
};

export function Jobapplicationview({ id }: ViewProps) {
    return (
        <>
            <Box sx={styles.container}>
                <Box sx={styles.sidebar}>
                    <Sidebar />
                </Box>
                <Box sx={styles.content}>
                    <Jobapplications id={`${id}`} />
                </Box>
            </Box>
        </>
    );
}

const styles = {
    container: {
        display: "flex",
        height: {
            md: "84vh",
            lg: "86.8vh",
            xl: "89.5vh",
        },
        overflow: "hidden",
    },
    sidebar: {
        height: "91vh",
        overflow: "hidden",
        width: "250px",
    },
    content: {
        flex: 1,
        overflowY: "auto",
        padding: 3,
        backgroundColor: '#f9f9f9',
        '&::-webkit-scrollbar': { display: 'none' },
        scrollbarWidth: 'none',
    },
};
