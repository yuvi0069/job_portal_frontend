'use client';

import { useParams } from 'next/navigation';
import VerifiedEmailView from 'src/sections/Verified-Email/view/verified-email-view';

// ----------------------------------------------------------------------



export default function Page() {
  const params = useParams();
  const { token } = params;
  return <VerifiedEmailView token={`${token}`}/>
}
