"use client";

import React, { useEffect, useState } from "react";
import { Box, List, ListItem, ListItemButton, ListItemText, Divider } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { paths } from "src/routes/paths";

const Sidebar = () => {
    const [selectedSection, setSelectedSection] = useState<string>("");
    const pathname = usePathname();

    useEffect(() => {
        const currentPath = pathname.replace(/\/$/, "");

        if (currentPath === "/dashboard") {
            setSelectedSection("dashboard");
        } else if (currentPath === "/profileSetting") {
            setSelectedSection("profileSetting");
        } else if (currentPath === "/appliedJobs") {
            setSelectedSection("appliedJobs");
        } else if (currentPath === "/favoriteJobs") {
            setSelectedSection("favoriteJobs");
        } else if (currentPath === "/jobsAlerts") {
            setSelectedSection("jobsAlerts");
        } else if (currentPath === "/jobseekerSetting") {
            setSelectedSection("jobseekerSetting");
        }
        else {
            setSelectedSection("");
        }
    }, [pathname]);

    const handleSectionClick = (section: string) => {
        setSelectedSection(section);
    };

    return (
        <Box sx={styles.sidebarWrapper}>
            <Box sx={{ ...styles.sidebar, width: 280 }}>
                <List dense sx={{ mt: 2 }} disablePadding>
                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }}>
                            <Link
                                href="/dashboard"
                                style={{ textDecoration: "none", color: "black" }}
                            >
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "dashboard" && styles.selected),
                                    }}
                                >
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="14" cy="4" r="3" stroke="#767F8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <circle cx="4" cy="14" r="3" stroke="#767F8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M11 11H17V16C17 16.5523 16.5523 17 16 17H12C11.4477 17 11 16.5523 11 16V11Z" stroke="#767F8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M1 1H7V6C7 6.55228 6.55228 7 6 7H2C1.44772 7 1 6.55228 1 6V1Z" stroke="#767F8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>

                                    <ListItemText
                                        primary="Dashboard"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "dashboard" && styles.selectedText),
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }} onClick={() => handleSectionClick("profileSetting")}>
                            <Link href="/profileSetting" style={{ textDecoration: "none", color: "black" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "profileSetting" && styles.selected),
                                    }}
                                >
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 15C1 12.7909 2.79086 11 5 11H13C15.2091 11 17 12.7909 17 15V15C17 16.1046 16.1046 17 15 17H3C1.89543 17 1 16.1046 1 15V15Z" stroke="#767F8C" stroke-width="2" stroke-linejoin="round" />
                                        <circle cx="9" cy="4" r="3" stroke="#767F8C" stroke-width="2" />
                                    </svg>
                                    <ListItemText
                                        primary="Profile"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "profileSetting" && styles.selectedText),
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }} onClick={() => handleSectionClick("appliedJobs")}>
                            <Link href={paths.appliedJobs} style={{ textDecoration: "none", color: "inherit" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "appliedJobs" && styles.selected),
                                    }}
                                >
                                    <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 14H16V17C16 18.1046 15.1046 19 14 19H4C2.89543 19 2 18.1046 2 17V14Z" stroke="#767F8C" stroke-width="2" stroke-linejoin="round" />
                                        <path d="M1 5H17V12C17 13.1046 16.1046 14 15 14H3C1.89543 14 1 13.1046 1 12V5Z" stroke="#767F8C" stroke-width="2" stroke-linejoin="round" />
                                        <path d="M6 3C6 1.89543 6.89543 1 8 1H10C11.1046 1 12 1.89543 12 3V5H6V3Z" stroke="#767F8C" stroke-width="2" stroke-linejoin="round" />
                                    </svg>
                                    <ListItemText
                                        primary="Applied Job"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "appliedJobs" && styles.selectedText),
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }}>
                            <Link href="/favoriteJobs" style={{ textDecoration: "none", color: "inherit" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "favoriteJobs" && styles.selected),
                                    }}
                                >
                                    <svg width="20" height="17" viewBox="0 0 20 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M16.6066 9.53553L10.9497 15.1924C10.1687 15.9734 8.90237 15.9734 8.12132 15.1924L2.46447 9.53553C0.511845 7.58291 0.511845 4.41709 2.46447 2.46447C4.41709 0.511845 7.58291 0.511845 9.53553 2.46447C11.4882 0.511845 14.654 0.511845 16.6066 2.46447C18.5592 4.41709 18.5592 7.58291 16.6066 9.53553Z" stroke="#767F8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                    <ListItemText
                                        primary="Favourite Job"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "favoriteJobs" && styles.selectedText),
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%", }} onClick={() => handleSectionClick("jobsAlerts")}>
                            <Link href={paths.jobsAlerts} style={{ textDecoration: "none", color: "inherit" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "jobsAlerts" && styles.selected),
                                    }}
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" style={{ marginLeft: -2.5 }} fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M7 19V10C7 6.68629 9.68629 4 13 4V4C16.3137 4 19 6.68629 19 10V19M7 19H19M7 19H5M19 19H21" stroke="#767F8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M12 22L14 22" stroke="#767F8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <circle cx="13" cy="3" r="1" stroke="#767F8C" stroke-width="2" />
                                    </svg>

                                    <ListItemText
                                        primary="Jobs Alert"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "jobsAlerts" && styles.selectedText),
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }} onClick={() => handleSectionClick("jobseekerSetting")}>
                            <Link href={paths.jobseekerSetting} style={{ textDecoration: "none", color: "inherit" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "jobseekerSetting" && styles.selected),
                                    }}
                                >
                                    <svg width="28" height="28" viewBox="0 0 28 28" style={{ marginLeft: -2.5 }} fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="13.8101" cy="13.7882" r="2" stroke="#767F8C" stroke-width="2" />
                                        <path d="M6.31566 6.70055C5.24678 7.85261 4.47063 9.2198 4.01871 10.6845L6.30632 12.0053C7.63965 12.7751 7.63965 14.6996 6.30632 15.4694L4.01674 16.7913C4.24117 17.5156 4.54923 18.2264 4.94437 18.9108C5.33949 19.5952 5.80099 20.2173 6.31604 20.7738L8.60566 19.4519C9.93899 18.6821 11.6057 19.6444 11.6057 21.184L11.6057 23.8255C13.1001 24.1665 14.6722 24.178 16.2044 23.8283L16.2044 21.1841C16.2044 19.6444 17.871 18.6822 19.2044 19.452L21.4944 20.7741C22.5633 19.6221 23.3394 18.2549 23.7914 16.7901L21.5037 15.4693C20.1703 14.6995 20.1703 12.775 21.5037 12.0052L23.7933 10.6833C23.5689 9.95903 23.2608 9.24828 22.8657 8.5639C22.4706 7.87951 22.009 7.25733 21.494 6.70081L19.2044 8.02271C17.871 8.79251 16.2044 7.83026 16.2044 6.29066L16.2044 3.64913C14.7099 3.30814 13.1378 3.29672 11.6057 3.64636L11.6057 6.29063C11.6057 7.83023 9.93899 8.79248 8.60566 8.02268L6.31566 6.70055Z" stroke="#767F8C" stroke-width="2" stroke-linejoin="round" />
                                    </svg>

                                    <ListItemText
                                        primary="Settings"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "jobseekerSetting" && styles.selectedText),
                                            ml: 1.5
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>
                </List>

                <Divider />
            </Box>
        </Box>
    );
};

const styles = {
    sidebarWrapper: {
        display: "flex",
        height: "100vh",
    },
    sidebar: {
        p: 2,
        borderRight: "1px solid #ddd",
        overflowX: "hidden",
    },
    listItem: {
        width: "100%",
        p: 1,
        fontSize: "1.2rem",
        height: "40px",
        borderRadius: "5px",
        color: "#767F8C",
        display: "flex",
        alignItems: "center",
        "&:hover": {
            backgroundColor: "rgb(241, 86, 37)",
            color: "#fff",
            "& svg path, & svg circle": {
                stroke: "#fff",
            },
            "& .listItemText": { // Ensure the hover effect applies to the text
                color: "#fff",
            },
        },
    },
    listItemText: {
        fontSize: "1.2rem",
        ml: 2,
        "&.selected": {
            fontWeight: "bold",
            color: "#F15625",
        },
    },
    selected: {
        backgroundColor: "#F156251A",
        color: "#F15625",
        "& svg path, & svg circle": {
            stroke: "#F15625",
        },
        "&:hover": {
            backgroundColor: "rgb(241, 86, 37)",
            color: "#fff",
            "& svg path, & svg circle": {
                stroke: "#fff",
            },
            "& .listItemText": { // Hover effect for text in selected items
                color: "#fff",
            },
        },
    },
    selectedText: {
        fontWeight: "bold",
        color: "#F15625",
        "&:hover": {
            color: "#fff",
        },
    },
    myJobsIcon: {
        "&.selected": {
            "& svg circle": {
                fill: "#fff",
            },
            "& svg path, & svg circle": {
                stroke: "#F15625",
                fill: '#fff'
            },
        },
    },
};


export default Sidebar;
