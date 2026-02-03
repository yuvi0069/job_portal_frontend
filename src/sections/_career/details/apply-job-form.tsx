import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function ApplyJobForm() {

    return (
        <Box
            sx={{
                padding: '30px',
                borderRadius: '5px',
                backgroundColor: '#fcfcfc'
            }}
        >
            <Typography variant="h4" sx={{ paddingBottom: '10px' }}>
                Recent Applied Jobs
            </Typography>
            {/* <DashboardTable /> */}
            <Typography
                variant="body1"
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    paddingBlock: '10px',
                    paddingInline: '10px',
                }}
            >
                View All
            </Typography>
        </Box>
    );
}
