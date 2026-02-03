'use client';

import { Box } from "@mui/material";
import Sidebar from "src/sections/jobseeker/dashboard/sidebar";
import FavouriteJobsView from "../dashboard/favourite-jobs-view";

export function FavouritejobLandingView() {
    return (
        <Box sx={styles.container}>
            <Box sx={styles.sidebar}>
                <Sidebar />
            </Box>
            <Box sx={styles.content}>
                <FavouriteJobsView />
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