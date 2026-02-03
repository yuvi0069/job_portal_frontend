import React, { useEffect, useState } from "react";
import { Box, List, ListItem, ListItemButton, ListItemText, Divider, Collapse } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TbUserPlus } from "react-icons/tb";
import { MdOutlineAdminPanelSettings, MdOutlinePeopleAlt, MdOutlinePersonSearch } from "react-icons/md";
import PersonSearchOutlinedIcon from '@mui/icons-material/PersonSearchOutlined';
import { IoPeopleOutline } from "react-icons/io5";

const Sidebar = () => {
    const [selectedSection, setSelectedSection] = useState<string>("");

    const pathname = usePathname();

    useEffect(() => {
        const currentPath = pathname.replace(/\/$/, "");
        // Set selected section based on the current URL path
        if (currentPath === "/admin/dashboard") {
            setSelectedSection("dashboard");
        } else if (currentPath === "/admin/employer") {
            setSelectedSection("list");
        } else if (currentPath === "/admin/jobSeeker") {
            setSelectedSection("jobSeeker");
        } else if (currentPath === "/admin/createNew") {
            setSelectedSection("create");
        } else if (currentPath === "/admin/profile") {
            setSelectedSection("profile");
        } else {
            setSelectedSection("");
        }
    }, [pathname]);


    return (
        <Box sx={styles.sidebarWrapper}>
            <Box sx={{ ...styles.sidebar, width: 280 }}>
                <List dense sx={{ mt: 2 }} disablePadding>
                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }}>
                            <Link href="/admin/dashboard" style={{ textDecoration: "none", color: "black" }}>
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
                        <Box sx={{ width: "100%" }}>

                            <Link href="/admin/employer" style={{ textDecoration: "none", color: "black" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "list" && styles.selected),
                                    }}
                                >

                                    <MdOutlinePersonSearch size={25} />

                                    <ListItemText
                                        primary="Employer"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "list" && styles.selectedText),
                                            ml: 1.3
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }}>
                            <Link href='/admin/jobSeeker' style={{ textDecoration: "none", color: "inherit" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "jobSeeker" && styles.selected),
                                    }}
                                >
                                    {/* <IoPeopleOutline size={25} /> */}
                                    <MdOutlinePeopleAlt size={23} />
                                    <ListItemText
                                        primary="Job Seeker"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "jobSeeker" && styles.selectedText),
                                            ml: 1.5
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }}>
                            <Link href='/admin/createNew' style={{ textDecoration: "none", color: "inherit" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "create" && styles.selected),
                                    }}
                                >
                                    <TbUserPlus size={22} style={{ marginLeft: -1.5 }} />
                                    <ListItemText
                                        primary="Create User"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "create" && styles.selectedText),
                                            ml: 1.7
                                        }}
                                    />
                                </ListItemButton>
                            </Link>
                        </Box>
                    </ListItem>

                    <ListItem disablePadding>
                        <Box sx={{ width: "100%" }}>
                            <Link href='/admin/profile' style={{ textDecoration: "none", color: "inherit" }}>
                                <ListItemButton
                                    sx={{
                                        ...styles.listItem,
                                        ...(selectedSection === "profile" && styles.selected),
                                    }}
                                >
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 15C1 12.7909 2.79086 11 5 11H13C15.2091 11 17 12.7909 17 15V15C17 16.1046 16.1046 17 15 17H3C1.89543 17 1 16.1046 1 15V15Z" stroke="#767F8C" strokeWidth="2" strokeLinejoin="round" />
                                        <circle cx="9" cy="4" r="3" stroke="#767F8C" strokeWidth="2" />
                                    </svg>
                                    {/* <TbUserPlus size={22} style={{ marginLeft: -1.5}} /> */}
                                    <ListItemText
                                        primary="Profile"
                                        className="listItemText"
                                        sx={{
                                            ...styles.listItemText,
                                            ...(selectedSection === "profile" && styles.selectedText),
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
            "& .listItemText": {
                color: "#fff",
            },
        },
    },
    listItemText: {
        fontSize: "1.2rem",
        ml: 2,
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
    },
};

export default Sidebar;
