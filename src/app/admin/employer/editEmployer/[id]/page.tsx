'use client';

import { useParams } from "next/navigation";
import { EditEmployerLandingView } from "src/sections/admin/view/editemployer-landing-page";

import withAuth from 'src/utils/auth'; 

const Page = () => {
  const params = useParams();

  const { id } = params;
  return <EditEmployerLandingView id={`${id}`}/>;
};

export default withAuth(Page, { allowedRoles: ['Admin','Super Admin'] });
