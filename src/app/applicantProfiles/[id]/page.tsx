'use client';

import { Applicantprofileview } from 'src/sections/employer/view/applicant-profile-view';
import withAuth from 'src/utils/auth';
import { useParams } from 'next/navigation';

// ----------------------------------------------------------------------
const Page = () => {
    const params = useParams();

    const { id } = params;
    return (
        <Applicantprofileview  id={`${id}`} />
    )
};

export default withAuth(Page, { allowedRoles: ['Employer'] });