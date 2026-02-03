"use client";

import React, { useEffect, useState } from "react";
import { Box, List, ListItem, ListItemButton, ListItemText, Divider } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { paths } from "src/routes/paths";
import { width } from "@mui/system";
import { color } from "framer-motion";
import { MdCardMembership } from "react-icons/md";


const Sidebar = () => {
    const [selectedSection, setSelectedSection] = useState<string>("");
    const pathname = usePathname();
    const rawPlan = localStorage.getItem("PlanName");

    useEffect(() => {
        const currentPath = pathname.replace(/\/$/, "");

        if (currentPath === "/employersDashboard") {
            setSelectedSection("employersDashboard");
        } else if (currentPath === "/myJob") {
            setSelectedSection("myJob");
        } else if (currentPath === "/postaJobs") {
            setSelectedSection("postaJobs");
        } else if (currentPath === "/savedCandidates") {
            setSelectedSection("savedCandidates");
        } else if (currentPath === "/employersProfile") {
            setSelectedSection("employersProfile");
        } else if (currentPath === "/membershipPlan") {
            setSelectedSection("membershipPlan");
        } else {
            setSelectedSection("");
        }
    }, [pathname]);

    const handleSectionClick = (section: string) => {
        setSelectedSection(section);
    };

    return (
        <Box sx={styles.sidebarWrapper}>
            <Box sx={{ ...styles.sidebar, width: 280 }}>
                <List dense sx={{ mt: 2, pl: 0 }} disablePadding>
                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }}>
                            <Link
                                href="/employersDashboard"
                                style={{ textDecoration: "none", color: "black" }}
                            >
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "employersDashboard" && styles.selected),
                                    }}
                                >
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 18 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <circle
                                            cx="14"
                                            cy="4"
                                            r="3"
                                            stroke={selectedSection === "employersDashboard" ? "#F15625" : "#767F8C"}
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <circle
                                            cx="4"
                                            cy="14"
                                            r="3"
                                            stroke={selectedSection === "employersDashboard" ? "#F15625" : "#767F8C"}
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M11 11H17V16C17 16.5523 16.5523 17 16 17H12C11.4477 17 11 16.5523 11 16V11Z"
                                            stroke={selectedSection === "employersDashboard" ? "#F15625" : "#767F8C"}
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M1 1H7V6C7 6.55228 6.55228 7 6 7H2C1.44772 7 1 6.55228 1 6V1Z"
                                            stroke={selectedSection === "employersDashboard" ? "#F15625" : "#767F8C"}
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    <ListItemText
                                        primary="Dashboard"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "employersDashboard" && styles.selectedText),
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }} onClick={() => handleSectionClick("employersProfile")}>
                            <Link href={paths.employersProfile} style={{ textDecoration: "none", color: "inherit" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "employersProfile" && styles.selected),
                                    }}
                                >
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 18 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M1 15C1 12.7909 2.79086 11 5 11H13C15.2091 11 17 12.7909 17 15V15C17 16.1046 16.1046 17 15 17H3C1.89543 17 1 16.1046 1 15V15Z"
                                            stroke={selectedSection === "employersProfile" ? "#F15625" : "#767F8C"}
                                            strokeWidth="2"
                                            strokeLinejoin="round"
                                        />
                                        <circle
                                            cx="9"
                                            cy="4"
                                            r="3"
                                            stroke={selectedSection === "employersProfile" ? "#F15625" : "#767F8C"}
                                            strokeWidth="2"
                                        />
                                    </svg>
                                    <ListItemText
                                        primary="Profile"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "employersProfile" && styles.selectedText),
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }} onClick={() => handleSectionClick("postaJobs")}>
                            <Link href={paths.postaJobs} style={{ textDecoration: "none", color: "inherit" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "postaJobs" && styles.selected),
                                    }}
                                >
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle
                                            cx="10"
                                            cy="10"
                                            r="9"
                                            stroke={selectedSection === "postaJobs" ? "#F15625" : "#767F8C"}
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />

                                        <path d="M10 7.00098V13.001" stroke={selectedSection === "postaJobs" ? "#F15625" : "#767F8C"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M7 10.001H13" stroke={selectedSection === "postaJobs" ? "#F15625" : "#767F8C"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <ListItemText
                                        primary="Post a Jobs"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "postaJobs" && styles.selectedText),
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }}>
                            <Link href="/myJob" style={{ textDecoration: "none", color: "inherit" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "myJob" && styles.selected),
                                    }}
                                >
                                    <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 14H16V17C16 18.1046 15.1046 19 14 19H4C2.89543 19 2 18.1046 2 17V14Z" stroke={selectedSection === "myJob" ? "#F15625" : "#767F8C"} stroke-width="2" stroke-linejoin="round" />
                                        <path d="M1 5H17V12C17 13.1046 16.1046 14 15 14H3C1.89543 14 1 13.1046 1 12V5Z" stroke={selectedSection === "myJob" ? "#F15625" : "#767F8C"} stroke-width="2" stroke-linejoin="round" />
                                        <path d="M6 3C6 1.89543 6.89543 1 8 1H10C11.1046 1 12 1.89543 12 3V5H6V3Z" stroke={selectedSection === "myJob" ? "#F15625" : "#767F8C"} stroke-width="2" stroke-linejoin="round" />
                                    </svg>
                                    <ListItemText
                                        primary="My Jobs"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "myJob" && styles.selectedText),
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }} onClick={() => handleSectionClick("savedCandidate")}>
                            <Link href="/savedCandidates" style={{ textDecoration: "none", color: "inherit" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "savedCandidates" && styles.selected),
                                    }}
                                >
                                    <svg width="14" height="20" style={{ marginLeft: "2px" }} viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M11 1H3C1.89543 1 1 1.89543 1 3V19L7 16L13 19V3C13 1.89543 12.1046 1 11 1Z" stroke={selectedSection === "savedCandidate" ? "#F15625" : "#767F8C"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <ListItemText
                                        primary="Saved Candidates"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "savedCandidates" && styles.selectedText),
                                            pl: -2
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    {rawPlan !== 'null' && (
                        <ListItem disablePadding>
                            <Box sx={{ width: "100%" }} onClick={() => handleSectionClick("membershipPlan")}>
                                <Link href="/membershipPlan" style={{ textDecoration: "none", color: "inherit" }}>
                                    <ListItemButton
                                        sx={{
                                            ...styles.listItem,
                                            ...(selectedSection === "membershipPlan" && styles.selected),
                                        }}
                                    >
                                        <MdCardMembership style={{ width: '22px', height: '40px' }} />
                                        <ListItemText
                                            primary="Membership Plan"
                                            className="listItemText"
                                            sx={{
                                                ...styles.listItemText,
                                                ...(selectedSection === "membershipPlan" && styles.selectedText),
                                                ml: -0.01,
                                                pl: 1.5
                                            }}
                                        />
                                    </ListItemButton>
                                </Link>
                            </Box>
                        </ListItem>
                    )}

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
            "& .listItemText": {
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
            "& .listItemText": {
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
