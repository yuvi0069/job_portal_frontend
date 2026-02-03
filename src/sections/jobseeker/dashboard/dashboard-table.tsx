import React from 'react';
import type { IJobProps } from 'src/types/job';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Tooltip } from '@mui/material';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import { Image } from 'src/components/image';
import { _jobs } from 'src/_mock';
import Link from 'next/link';
import { paths } from 'src/routes/paths';
import { fCurrency } from 'src/utils/format-number';
import { Iconify } from 'src/components/iconify';

type Props = {
    link: any;
    data?: any;
    date?: any;
    status: any;
};

export default function DashboardTable({ status, link,data, date }: Props) {

    return (
        <TableContainer component={Paper}>
            <Table aria-label="simple table">
                <TableHead>
                    <TableRow sx={{ backgroundColor: '#EDF4FB' }}>
                        <TableCell sx={{ width: '35%', backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Job</TableCell>
                        <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B', paddingLeft: '90px' }}>Date Applied</TableCell>
                        <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Status</TableCell>
                        <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B', justifyContent: 'center', display: 'flex' }}>Action</TableCell>
                        <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}></TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {data && Array.isArray(data) && data.length > 0 ? (
                        data.slice(0, 4).map((jobs: any, index: number) => {
                            console.log(`Index: ${index}`);
                            const appliedDate = jobs?.jobApplications[0]?.appiled_at
                                ? new Date(jobs?.jobApplications[0]?.appiled_at)
                                : null;
                            const isOlderThan5Days = appliedDate
                                ? (new Date().getTime() - appliedDate.getTime()) / (1000 * 60 * 60 * 24) >= 10
                                : false;
                            return (
                                <TableRow key={jobs.id} sx={{ height: 100 }}>
                                    <TableCell>
                                        <div style={{ display: 'flex' }}>
                                            <Link href={paths.job(jobs?.id)} ><Image
                                                alt={jobs?.company_name}
                                                src={link + jobs?.company_logo}
                                                sx={{ width: 40, height: 40, borderRadius: 1 }}
                                            /></Link>
                                            <Stack direction="column" sx={{ paddingLeft: '20px' }}>
                                                <Stack direction="row" sx={{ display: 'flex', justifyContent: 'space-between', width: '250px' }}>
                                                    <Box sx={{
                                                        display: 'flex', justifyContent: 'center', alignItems: 'center'

                                                    }}>
                                                        <Link href={paths.job(jobs?.id)} style={{
                                                            textDecoration: 'none',
                                                            color: 'inherit',
                                                        }}
                                                        ><Box sx={{
                                                            paddingRight: "10px", '&:hover': {
                                                                textDecoration: 'underline',
                                                            },
                                                        }}>{jobs?.company_name}</Box></Link>
                                                        <Box
                                                            sx={{
                                                                fontWeight: '600',
                                                                fontSize: '12px',
                                                                color: jobs?.job_type === 'Full-Time' ? '#26AA43' : (jobs?.job_type === 'Part-Time' ? '#2676D2' : '#9314C6'),
                                                                backgroundColor: jobs?.job_type == 'Full-Time' ? '#26AA431A' : (jobs?.job_type === 'Part-Time' ? '#E7F0FA' : '#F4E8F9'),
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                borderRadius: '20px',
                                                                width: '70px',
                                                            }}
                                                        >
                                                            {jobs?.job_type}
                                                        </Box>
                                                    </Box>
                                                </Stack>
                                                <Box sx={{ color: '#4D4D4D', marginRight: '0px' }}>{jobs?.job_description.slice(0, 20)}...</Box>
                                                <Box sx={{ marginLeft: '0px', color: '#4D4D4D' }}>
                                                    <span style={{ paddingRight: '5px' }}>₹</span>{fCurrency(jobs?.max_salary)} - {fCurrency(jobs?.min_salary)}/month
                                                </Box>
                                            </Stack>
                                        </div>
                                    </TableCell>
                                    <TableCell sx={{ color: '#666666', paddingLeft: '90px' }}>
                                        {jobs?.jobApplications[0]?.appiled_at ? new Date(jobs?.jobApplications[0]?.appiled_at).toLocaleDateString("en-GB", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                        }) : ''}
                                    </TableCell>
                                    <TableCell>
                                        <Box
                                            sx={{
                                                backgroundColor:
                                                    jobs?.jobApplications[0].application_status === 'Progress'
                                                        ? '#fff4ed'
                                                        : jobs?.jobApplications[0].application_status === 'Reject'
                                                            ? '#E051511A'
                                                            : jobs?.jobApplications[0].application_status === 'Shortlist'
                                                                ? '#e7f0fa'
                                                                : jobs?.jobApplications[0].application_status === 'Finalize'
                                                                    ? '#26AA431A'
                                                                    : 'transparent',
                                                color:
                                                    jobs?.jobApplications[0].application_status === 'Progress'
                                                        ? '#FD9047'
                                                        : jobs?.jobApplications[0].application_status === 'Reject'
                                                            ? '#E05151'
                                                            : jobs?.jobApplications[0].application_status === 'Shortlist'
                                                                ? '#2676d2'
                                                                : jobs?.jobApplications[0].application_status === 'Finalize'
                                                                    ? '#26AA43'
                                                                    : '#000',
                                                fontWeight: '700',
                                                display: 'flex',
                                                justifyContent: 'center',
                                                borderRadius: '20px',
                                                width: '75px',
                                                padding: '1px'
                                            }}
                                        >
                                            {jobs?.jobApplications[0].application_status}
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', justifyContent: 'end', paddingLeft: '25px' }}>
                                            <Link href={paths.job(jobs?.id)}>
                                                <Button
                                                    variant="contained"
                                                    sx={{
                                                        background: 'rgba(241, 86, 37, 0.1)',
                                                        color: '#F15625',
                                                        mx: 1,
                                                        width: '90%',
                                                        '&:hover': {
                                                            background: '#F15625',
                                                            color: 'white',
                                                        },
                                                    }}
                                                >
                                                    View Details
                                                </Button>
                                            </Link>
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        {isOlderThan5Days ? (
                                            <Tooltip
                                                title="It has been over 10 days since you applied for this job. Consider exploring other opportunities." arrow>
                                                <Iconify icon="mdi:alert-circle" color="red" style={{ cursor: 'pointer', marginLeft: '8px' }} />
                                            </Tooltip>
                                        ) : null
                                        }
                                    </TableCell>

                                </TableRow>
                            );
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

                    {/* {_jobs.slice(0, 4).map((jobs) => (
                        <TableRow key={jobs.company.logo} sx={{ height: 100 }}>
                            <TableCell>
                                <div style={{ display: 'flex' }}>
                                    <Image
                                        alt={jobs.company.name}
                                        src={jobs.company.logo}
                                        sx={{ width: 40, height: 40, borderRadius: 1 }}
                                    />
                                    <Stack
                                        direction="column"
                                        sx={{ paddingLeft: '20px' }}
                                    >
                                        <Stack direction="row" sx={{ display: 'flex', justifyContent: 'space-between', width: '250px' }}>
                                            <Box sx={{ fontSize: '16px' }}>{jobs.company.name}</Box>
                                            <Box><Button
                                                size='small'
                                                sx={{
                                                    borderRadius: '10px',
                                                    color: '#2676D2',
                                                    background: '#EDF4FB',
                                                    fontWeight: '200px',
                                                    fontSize: '10px',
                                                    height: "22px",
                                                }}
                                            >{jobs.type}</Button></Box>
                                        </Stack>
                                        <Stack direction="row" sx={{ display: 'flex', justifyContent: 'space-between', width: '250px' }}>
                                            <Box sx={{ color: '#4D4D4D' }}>{jobs.location}</Box>
                                            <Box sx={{ marginLeft: '10px', color: '#4D4D4D' }}><span style={{ paddingRight: '5px' }}>₹</span>{jobs.salary}/month</Box>
                                        </Stack>
                                    </Stack>
                                </div>
                            </TableCell>
                            <TableCell sx={{ color: '#666666', paddingLeft: '90px' }}>04-11-2024 12:28</TableCell>
                            <TableCell><Box
                                sx={{
                                    color: jobs.status === 'Active' ? '#26AA43' : '#E05151',
                                    fontWeight: '700',
                                    backgroundColor: jobs.status === 'Active' ? '#26AA431A' : '#E051511A',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    borderRadius: '20px',
                                    width: '75px',
                                    padding: '1px'
                                }}
                            >
                                {jobs.status}
                            </Box></TableCell>
                            <TableCell>
                                <Box sx={{ display: 'flex', justifyContent: 'center', paddingLeft: '25px' }}>
                                    <Link href={paths.jobs} style={{ textDecoration: 'none' }}>
                                        <Button
                                            variant="contained"
                                            sx={{
                                                background: 'rgba(241, 86, 37, 0.1)',
                                                color: '#F15625',
                                                mx: 1,
                                                width: '90%',
                                                '&:hover': {
                                                    background: '#F15625',
                                                    color: 'white',
                                                },
                                            }}
                                        >
                                            View Details
                                        </Button>
                                    </Link>
                                </Box>
                            </TableCell>
                        </TableRow>
                    ))} */}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
