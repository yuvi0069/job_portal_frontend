'use client';

import { Box } from "@mui/material";
import Sidebar from "../sidebar/sidebar";
import EditEmployer from "../editEmployer";
import EditJobseeker from "../editJobseeker";

type ViewProps = {
    id: any;
  };

export function EditJobseekerLandingView({ id }: ViewProps) {
    return (
        <Box sx={styles.container}>
            <Box sx={styles.sidebar}>
                <Sidebar />
            </Box>
            <Box sx={styles.content}>
                <EditJobseeker id={id}/>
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
    },
};