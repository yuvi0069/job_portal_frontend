'use client';

import React from "react";
import { Container, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { Stack } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import Link from "next/link";
import { paths } from "src/routes/paths";

export default function CompleteMembership() {

    return (
        <Container
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "80vh",
                textAlign: "center",
            }}
        >
            <Stack direction="column" spacing={3} alignItems="center"
                sx={{ width: '60%' }}>
                <Box>
                    <img
                        src={"/assets/images/employeraccount/profilecreated.svg"}
                        alt="Profile completed"
                        style={{ width: 100, height: 100 }}
                    />
                </Box>
                <Box>
                    <Typography variant="h4">
                        Congratulations, Your payment is successfull!
                    </Typography>
                </Box>
                <Box>
                    <Typography variant="body1">
                        You're all set to post jobs and connect with the best talent in the industry! Showcase your opportunities, attract skilled professionals, and grow your team effortlessly. Start building your dream workforce today!
                    </Typography>
                </Box>
                <Stack
                    direction="row"
                    sx={{ paddingBlock: "20px" }}
                    gap={3}
                    justifyContent="center"
                >
                    <Link href={paths.membershipPlan}>
                        <LoadingButton
                            type="submit"
                            variant="contained"
                            sx={{
                                backgroundColor: "rgba(241, 86, 37, 0.1)",
                                color: "#F15625",
                                width: "150px",
                                '&:hover': {
                                    backgroundColor: '#FA541C',
                                    color: '#FFFFFF',
                                },
                            }}
                        >
                            View Membership
                        </LoadingButton>
                    </Link>
                    <LoadingButton
                        href="/postaJobs"
                        type="submit"
                        variant="contained"
                        sx={{
                            backgroundColor: "#F15625",
                            color: "white",
                            width: "150px",
                            '&:hover': {
                                background: 'rgba(241, 86, 37, 0.1)',
                                color: '#F15625',
                            }
                        }}
                    >
                        Post Job
                    </LoadingButton>
                </Stack>
            </Stack>
        </Container>
    );
}
