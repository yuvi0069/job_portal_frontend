'use client';

import { Box } from "@mui/material";
import AppliedJobsView from "src/sections/jobseeker/dashboard/applied-jobs-view";
import Sidebar from "src/sections/jobseeker/dashboard/sidebar";

export function AppliedjobLandingView() {
    return (
        <Box sx={styles.container}>
            <Box sx={styles.sidebar}>
                <Sidebar />
            </Box>
            <Box sx={styles.content}>
                <AppliedJobsView />
            </Box>
        </Box>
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