"use client"
import React from 'react';
import type { IJobProps } from 'src/types/job';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Box } from '@mui/material';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { _jobTitles } from 'src/_mock/assets';
import { paths } from 'src/routes/paths';
import Link from 'next/link';
import type { BoxProps } from '@mui/material/Box';


type Props = BoxProps & {
    jobsData?: any;
};

export default function EmployerDashboardTable({ jobsData }: Props) {
    const applications = [768, 185, 78, 75];
    const remainingDays = [24, 15, 7, 30, 2, 9, 14, 10];

    return (
        <TableContainer component={Paper}>
            <Table stickyHeader aria-label="simple table">
                <TableHead>
                    <TableRow sx={{ backgroundColor: 'white' }}>
                        <TableCell
                            sx={{ width: '30%', background: '#EDF4FB', color: '#0C1E5B', minWidth: '150px' }}
                        >
                            Job
                        </TableCell>
                        <TableCell
                            sx={{ background: '#EDF4FB', color: '#0C1E5B', pl: { xs: 1, md: 3 }, minWidth: '120px' }}
                        >
                            Applications
                        </TableCell>
                        <TableCell
                            sx={{ background: '#EDF4FB', color: '#0C1E5B', pl: { xs: 2, md: 13 }, minWidth: '120px' }}
                        >
                            Status
                        </TableCell>
                        <TableCell
                            sx={{ background: '#EDF4FB', color: '#0C1E5B', pl: { xs: '20px', md: '20px', lg: 2, xl: 5 }, minWidth: '150px' }}
                        >
                            Action
                        </TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {jobsData.length > 0 ? (
                        jobsData.slice(0, 4).map((jobTitle: any, index: number) => {
                            const isExpired = jobTitle?.status === 'Expired';
                            const isInactive = jobTitle?.status === 'InActive';
                            return (
                                <TableRow key={index}>
                                    <TableCell>
                                        <Stack direction="column">
                                            <Stack direction="row" alignItems="center" spacing={1}>
                                                <Typography variant="body1">{jobTitle?.job_title}</Typography>
                                                <Box
                                                    sx={{
                                                        fontWeight: '600',
                                                        fontSize: '12px',
                                                        color: jobTitle?.job_type === 'Full-Time' ? '#26AA43' : (jobTitle?.job_type === 'Part-Time' ? '#2676D2' : '#9314C6'),
                                                        backgroundColor: jobTitle?.job_type == 'Full-Time' ? '#26AA431A' : (jobTitle?.job_type === 'Part-Time' ? '#E7F0FA' : '#F4E8F9'),
                                                        display: 'flex',
                                                        justifyContent: 'center',
                                                        borderRadius: '20px',
                                                        width: '70px',
                                                    }}
                                                >
                                                    {jobTitle?.job_type}
                                                </Box>
                                                {/* <img
                                                src="/assets/images/employer/jobtype/fulltime.svg"
                                                alt="Full-Time"
                                                style={{ height: '24px' }}
                                            /> */}
                                            </Stack>
                                            <Typography variant="body2" color="text.secondary">
                                                {jobTitle?.job_type} · {jobTitle?.job_valid_days} days remaining
                                            </Typography>
                                        </Stack>
                                    </TableCell>
                                    <TableCell sx={{ pl: 3 }}>{jobTitle?.jobApplications?.length || 0} Applications</TableCell>
                                    <TableCell sx={{ pl: 12 }}><Box
                                        sx={{
                                            fontWeight: '700',
                                            color: isExpired ? '#E05151' : isInactive ? '#FD9047' : '#26AA43',
                                            backgroundColor: isExpired ? '#E051511A' : isInactive ? ' #FFF4ED' : '#E9F7EC',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            borderRadius: '20px',
                                            width: '75px',
                                            padding: '1px'
                                        }}
                                    >
                                        {jobTitle?.status}
                                    </Box></TableCell>
                                    <TableCell sx={{ ml: 8 }}>
                                        <Link href={paths.jobApplication(jobTitle?.id)}>
                                            <Button
                                                variant="contained"
                                                sx={{
                                                    background: '#F1562533',
                                                    color: '#FA541C',
                                                    mx: {
                                                        xs: 0,
                                                        md: 0,
                                                        xl: 3,
                                                    },
                                                    '&:hover': {
                                                        backgroundColor: '#FA541C',
                                                        color: '#FFFFFF',
                                                    },
                                                }}
                                            >
                                                View Applications
                                            </Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>

                            )
                        })
                    ) : (
                        <TableRow>
                            <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                                <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center' }}>
                                    No Records Found
                                </Typography>
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
