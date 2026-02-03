import React from 'react'
import type { CardProps } from '@mui/material/Card';
import type { Theme, SxProps } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';

import { Iconify } from 'src/components/iconify';

type Props = CardProps & {
    profile: any;
};

const CompanyDetailInfo = ({ sx, profile, ...other }: Props) => {


    function formatDate(data: any) {
        const date = new Date(data);

        const day = String(date.getDate()).padStart(2, '0');
        const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
        const year = date.getFullYear();

        return `${day} ${month} ${year}`;
    }

    return (
        <Card
            sx={{
                p: 3,
                gap: 2,
                display: 'flex',
                flexDirection: 'column',
                ...sx,
            }}
            {...other}
        >
            <Item icon="solar:calendar-mark-outline" label="Year of Establishment" value={formatDate(profile?.company_founded_year)} />

            <Item icon="solar:user-rounded-outline" label="Team Size" value={profile?.company_size} />

        </Card>
    )
}

export default CompanyDetailInfo


type ItemProps = {
    icon: string;
    label: string;
    value: string | null;
    sx?: SxProps<Theme>;
};

function Item({ icon, label, value, sx }: ItemProps) {
    return (
        <Box gap={2} display="flex" sx={{ typography: 'subtitle2' }}>
            <Iconify width={24} icon={icon} />
            <div>
                {label}
                <Box
                    component="span"
                    sx={{
                        display: 'block',
                        typography: 'body2',
                        color: 'text.secondary',
                        ...sx,
                    }}
                >
                    {value || '-'}
                </Box>
            </div>
        </Box>
    );
}