"use client";
import React from "react";
import { Grid, Typography, List, ListItem, ListItemAvatar, ListItemText, Divider, Box, } from "@mui/material";
import { styled } from "@mui/material/styles";
import { LoadingButton } from "@mui/lab";
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';

const Demo = styled("div")(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
}));

export default function NotificationView() {
    const layoutQuery: Breakpoint = 'md';
    const notifications = [
        {
            id: 1,
            title: "New jobs matching your profiles have been posted!",
            buttonLabel: 'View Jobs',
            link: '/jobs'
        },
        {
            id: 2,
            title: "Your application for Hair Stylist has been shortlisted!",
            buttonLabel: 'View Status',
            link: '/appliedJobs'
        },
        {
            id: 3,
            title: "The job you saved for Salon Manager is expiring soon!",
            buttonLabel: 'Update Profile',
            link: '/profileSetting'
        },
        {
            id: 4,
            title: "Your profiles completeness is at 80%. Complete it for better visibility.",
            buttonLabel: 'View Status',
            link: '/appliedJobs'
        },
        {
            id: 5,
            title: "New jobs matching your profiles have been posted!",
            buttonLabel: 'View Status',
            link: '/appliedJobs'
        },
        {
            id: 6,
            title: "Your application for Hair Stylist has been shortlisted!",
            buttonLabel: 'View Jobs',
            link: '/jobs'
        },
        {
            id: 7,
            title: "The job you saved for Salon Manager is expiring soon!",
            buttonLabel: 'Update Profile',
            link: '/profileSetting'
        },
        {
            id: 8,
            title: "Your profiles completeness is at 80%. Complete it for better visibility.",
            buttonLabel: 'View Status',
            link: '/appliedJobs'
        },
        {
            id: 9,
            title: "New jobs matching your profiles have been posted!",
            buttonLabel: 'View Status',
            link: '/appliedJobs'
        },
        {
            id: 10,
            title: "Your application for Hair Stylist has been shortlisted!",
            buttonLabel: 'View Jobs',
            link: '/jobs'
        },
    ];

    return (
        <>
            <Grid item xs={12} md={6}
                sx={{ backgroundColor: 'white', padding: '30px', borderRadius: '5px' }}>
                <Typography
                    variant="h5"
                    fontWeight="bold"
                    sx={{ paddingBottom: "10px", paddingLeft: "15px" }}
                >
                    Notifications
                </Typography>
                <Demo>
                    <List>
                        {notifications.map((notification, index) => (
                            <React.Fragment key={notification.id}>
                                <ListItem
                                    sx={{ paddingBlock: "20px" }}
                                    secondaryAction={
                                        <Box>
                                            <LoadingButton
                                                type="submit"
                                                variant="contained"
                                                sx={{
                                                    background: 'rgba(241, 86, 37, 0.1)',
                                                    color: '#F15625',
                                                    width: "150px",
                                                    '&:hover': {
                                                        backgroundColor: '#FA541C',
                                                        color: '#FFFFFF',
                                                    },
                                                }}
                                                onClick={() => window.location.href = notification.link || '/default-link'}
                                            >
                                                {notification.buttonLabel}
                                            </LoadingButton>
                                        </Box>
                                    }
                                >
                                    <ListItemAvatar>
                                        <img
                                            src="/assets/images/notificationIcon/notificationIcon.svg"
                                            alt="Notification Icon"
                                        />
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={
                                            <Typography variant="body1" fontWeight="medium" sx={{ paddingLeft: '25px' }}>
                                                {notification.title}
                                            </Typography>
                                        }
                                    />
                                </ListItem>
                                {index < notifications.length - 1 && <Divider />}
                            </React.Fragment>
                        ))}
                    </List>
                </Demo>
            </Grid>

            <Dashboardfooter layoutQuery={layoutQuery} />
        </>
    );
}
