import React from "react";
import { Box, Typography } from "@mui/material";
import AccountSettings from "../view/settingstab/accountsettings";
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';

export default function JobseekerSettingsView() {

    const layoutQuery: Breakpoint = 'md';

    return (
        <>
            <Box sx={{
                overflowX: 'hidden', maxWidth: '100%', px: 2, borderRadius: '5px',
                padding: '30px',
                bgcolor: 'white'
            }}>
                <Typography variant="h4">Settings</Typography>
                <Box sx={{ width: '100%', mt: 2, overflowX: 'hidden' }}>
                    <Box sx={{ mt: 3 }}>
                        <AccountSettings />
                    </Box>
                </Box>
            </Box>

            <Dashboardfooter layoutQuery={layoutQuery} />
        </>
    );
}
