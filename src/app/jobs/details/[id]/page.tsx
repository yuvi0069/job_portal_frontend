'use client';

import { useParams } from 'next/navigation';

import { _jobs } from 'src/_mock';
import { CONFIG } from 'src/config-global';

import { CareerJobView } from 'src/sections/_career/view/career-job-view';

// ----------------------------------------------------------------------

// export const metadata = { title: `Job details | Career - ${CONFIG.appName}` };

export default function Page() {
  const params = useParams();

  const { id } = params;
  return (
    <CareerJobView id={`${id}`}/>
  );
}
