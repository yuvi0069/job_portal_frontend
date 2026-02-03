
import React, { useEffect, useState } from 'react';
import Header from './view/header';
import Description from './view/description';
import { api_route } from 'src/api/api';
import axios from 'axios';
import { LoadingScreen } from 'src/components/loading-screen';

type ViewProps = {
  id: any;
};


const CompanyProfile = ({ id }: ViewProps) => {

  const [profile, setProfile] = useState()
  const [loading, setLoading] = useState(false);

  useEffect(() => {

    GetCompanyProfile(id);
  }, [id]);

  const GetCompanyProfile = async (id: any) => {
    setLoading(true);
    try {
      const response = await axios.post(api_route.getGlobalCompanyProfile, { user_uuid: id }, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      console.log(response.data.company_profile)
      setProfile(response.data.company_profile)
      setLoading(false);
    } catch (error) {
      console.error(
        'API error:',
        error.response ? error.response.data : error.message
      );
    }
  };

  return (
    <>
      {loading ? (
        <LoadingScreen />
      ) : (
        <>
          <Header profile={profile} />
          <Description profile={profile} />
        </>
      )
      }
    </>
  );
};

export default CompanyProfile;
