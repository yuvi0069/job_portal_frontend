import type { IJobProps } from 'src/types/job';
import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { CareerJobItem } from './career-job-item';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { api_route } from 'src/api/api';
import { Typography } from '@mui/material';
import { CandidateItem } from './candidate-item';

// ----------------------------------------------------------------------

type Props = BoxProps & {
  candidateData?: any;
  currentPage: number;
  pagination?: any;
  logo?: any;
  onPageChange: (event: React.ChangeEvent<unknown>, page: number) => void;
  onSaveCandidate: (id: number) => void,
  onRemoveSaveCandidate: (id: number) => void,
};

export function CandidateJobList({ logo, pagination, 
  onSaveCandidate,
  onRemoveSaveCandidate, 
  candidateData, sx, currentPage, onPageChange, ...other }: Props) {

  return (
    <>
      {Array.isArray(candidateData) && candidateData.length > 0 ? (
        <Box
          columnGap={4}
          display="grid"
          rowGap={{ xs: 4, md: 5 }}
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
          sx={sx}
          {...other}
        >
          {candidateData.map((candidate: any) => {
            return <CandidateItem key={candidate.id} logoURL={logo} candidate={candidate} 
            onSaveCandidate={onSaveCandidate}
            onRemoveSaveCandidate={onRemoveSaveCandidate}
               />;
          })}
        </Box>
      ) : (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            textAlign: 'center',
          }}
        >
          <Typography variant="h5" color="textSecondary">
            No Candidates Found
          </Typography>
        </Box>
      )}

      <Pagination
        count={pagination?.totalPages}
        page={currentPage}
        onChange={onPageChange}
        sx={{
          mt: 5,
          mb: 12,
          [`& .${paginationClasses.ul}`]: {
            justifyContent: 'center',
          },
          '& .MuiPaginationItem-root': {
            backgroundColor: '#f7f7f7',
            '&:hover': {
              backgroundColor: '#eaeaea',
            },
          },
          '& .MuiPaginationItem-root.Mui-selected': {
            backgroundColor: '#F15625',
            color: '#fff',
            '&:hover': {
              backgroundColor: '#d04d20',
            },
          },
          '& .MuiPaginationItem-previousNext': {
            backgroundColor: '#f7f7f7',
            color: '#F15625',
            '&:hover': {
              backgroundColor: '#eaeaea',
            },
          },
          '& .MuiPaginationItem-previousNext.Mui-selected': {
            backgroundColor: '#F15625',
            color: '#fff',
            '&:hover': {
              backgroundColor: '#d04d20',
            },
          },
        }}
      />
    </>
  );
}
