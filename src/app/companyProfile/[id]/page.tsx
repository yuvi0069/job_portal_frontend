'use client';

import { useParams } from 'next/navigation';

import { _jobs } from 'src/_mock';
import CompanyProfile from 'src/sections/_career/companyProfile/company-profile';

// ----------------------------------------------------------------------


export default function Page() {
  const params = useParams();

  const { id } = params;
  return (
    <CompanyProfile id={`${id}`}/>
  );
}
