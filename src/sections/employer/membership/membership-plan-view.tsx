"use client"

import { useEffect, useState } from "react"
import { Box, Container, Typography, Grid, Switch, FormControlLabel, useMediaQuery, useTheme, Divider, Link } from "@mui/material"
import axios from "axios"
import { api_route } from "src/api/api"
import PlanView from "../plan/plan-view"
import { IoMdArrowDropdown } from "react-icons/io";
import { paths } from "src/routes/paths"


export default function MembershipPlanView() {

    const rawPlan = localStorage.getItem("PlanName");
    const selectedPlan = rawPlan ? rawPlan.charAt(0).toUpperCase() + rawPlan.slice(1) : "No";
    const [date, setDate] = useState("");

    useEffect(() => {
        const dateStr = localStorage.getItem("PlanExpiry");
        if (dateStr) {
            const dateObj = new Date(dateStr);
            const formattedDate = `${dateObj.getDate()} ${dateObj.toLocaleString("default", {
                month: "long",
            })}, ${dateObj.getFullYear()}`;
            setDate(formattedDate);
        } else {
            setDate("No expiry date");
        }
    }, []);

    return (
        <>
            {/* <PlanView /> */}
            <Box
                sx={{
                    minHeight: '75vh',
                    overflowY: 'hidden',
                    borderRadius: '5px',
                    padding: '30px',
                    bgcolor: 'white'
                }}>
                <Box
                >
                    <Typography variant="h4" sx={{ mb: 3, }}>
                        Membership Plan
                    </Typography>
                    <Box sx={{
                        border: '1px solid black',
                        borderRadius: 1,
                        height: '150px',
                        display: 'flex'
                    }}>
                        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', paddingLeft: 5, gap: 0.4 }}>
                            <Typography variant="subtitle1">
                                {selectedPlan} Plan
                            </Typography>
                            <Typography sx={{ fontSize: '26px' }}>
                                {rawPlan === 'monthly' ? '₹99.99 / month' : '₹999.99 / year'}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                {rawPlan !== 'yearly' && (
                                    <>
                                        <Typography variant="subtitle1" sx={{ color: "#FF5722", paddingRight: '5px' }}>
                                            <Link href={paths.plan}>
                                                Upgrade your plan
                                            </Link>

                                        </Typography>
                                        <IoMdArrowDropdown size={20} style={{ color: "#FF5722" }} />
                                    </>
                                )}
                            </Box>
                        </Box>
                        <Divider orientation="vertical" flexItem sx={{ borderRightWidth: '3px' }} />
                        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', paddingLeft: 5, gap: 0.4 }}>
                            <Typography variant="subtitle1" >
                                Renewal Date
                            </Typography>
                            <Typography sx={{ fontSize: '26px' }}>
                                {date}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Typography variant="subtitle1" sx={{ color: "#FF5722", paddingRight: '5px' }}>
                                    Renew your current plan
                                </Typography>
                                <IoMdArrowDropdown size={20} style={{ color: "#FF5722" }} />
                            </Box>
                        </Box>
                        <Divider orientation="vertical" flexItem sx={{ borderRightWidth: '3px' }} />
                        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', paddingLeft: 5, gap: 0.4 }}>
                            <Typography variant="subtitle1">
                                Manage
                            </Typography>
                            <Typography sx={{ fontSize: '26px' }}>
                                Membership
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Typography variant="subtitle1" sx={{ color: "#FF5722", paddingRight: '5px' }}>
                                    Cancel Membership
                                </Typography>
                                <IoMdArrowDropdown size={20} style={{ color: "#FF5722" }} />
                            </Box>
                        </Box>

                    </Box>
                </Box>
            </Box>
        </>
    )
}