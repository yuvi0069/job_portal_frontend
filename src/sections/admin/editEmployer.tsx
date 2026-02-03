'use client';

import React, { useEffect, useState } from "react";
import { Container, Box, Tabs, Tab, Typography } from "@mui/material";
import CompanySettings from "./editEmployer/companysettings";
import FoundingSettings from "./editEmployer/foundingsettings";
import SocialMediaSettings from "./editEmployer/socialmediasettings";
import AccountSettings from "./editEmployer/accountsettings";
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import axios from "axios";
import { api_route } from "src/api/api";
import { LoadingScreen, SplashScreen } from "src/components/loading-screen";

type ViewProps = {
    id: any;
};

export default function EditEmployer({ id }: ViewProps) {
    const layoutQuery: Breakpoint = 'md';
    const token = localStorage.getItem('Admin Token');
    const [activeTab, setActiveTab] = useState(0);
    const [loading, setLoading] = useState(false);
    const [deleteLinkId, setDeleteLinkId] = useState<any>()
    const [formData, setFormData] = useState({
        companyInfo: {
            logo: '',
            banner: '',
            companyname: "",
            aboutus: "",
        },
        foundingInfo: {
            companylocation: '',
            industrytype: '',
            teamsize: '',
            establishment: '',
            companywebsite: '',
            companyvision: ''
        },
        socialMediaProfile: [],
        contact: {
            contactPersonName: '',
            designation: '',
            phoneno: '',
            email: '',
        },
    });

    const handleTabChange = (event: any, newValue: any) => {
        setActiveTab(newValue);
    };

    const updateFormData = (key: string, data: any) => {
        setFormData((prevData) => {
            const updatedData = {
                ...prevData,
                [key]: data,
            };
            console.log(updatedData);
            // submitData(updatedData);
            return updatedData;
        });
    };

    const submitDataBasic = async (updatedData: any, onSuccess?: () => void) => {
        console.log(updatedData);

        const profile = new FormData();
        if (updatedData.company_social_media_id_delete) {
            profile.append('company_social_media_id_delete', updatedData.company_social_media_id_delete);
        } else {
            profile.append('company_name', updatedData?.companyInfo?.companyname);
            profile.append('company_description', updatedData?.companyInfo?.aboutus);
            profile.append('company_logo', updatedData?.companyInfo?.logoupload);
            profile.append('company_banner', updatedData?.companyInfo?.bannerupload);

        }

        try {
            const response = await axios.post(api_route.AddCompanyBasicByAdmin, profile, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                    'user_uuid': id
                },
            });
            CompanyProfile(id);
            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            console.error('API error:', error.response ? error.response.data : error.message);
        }
    };

    const submitDataFounding = async (updatedData: any, onSuccess?: () => void) => {
        console.log(updatedData);

        const profile = new FormData();
        if (updatedData.company_social_media_id_delete) {
            profile.append('company_social_media_id_delete', updatedData.company_social_media_id_delete);
        } else {
            profile.append('company_location', updatedData?.foundingInfo?.companylocation);
            profile.append('company_industry', updatedData?.foundingInfo?.industrytype);
            profile.append('company_size', updatedData?.foundingInfo?.teamsize);
            profile.append('company_website', updatedData?.foundingInfo?.companywebsite);
            profile.append('company_founded_year', updatedData?.foundingInfo?.establishment);
            profile.append('company_vision', updatedData?.foundingInfo?.companyvision);
        }

        try {
            const response = await axios.post(api_route.AddCompanyFoundingByAdmin, profile, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                    'user_uuid': id
                },
            });
            console.log(response.data)
            CompanyProfile(id);
            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            console.error('API error:', error.response ? error.response.data : error.message);
        }
    };

    const submitDataSocial = async (updatedData: any, onSuccess?: () => void) => {
        console.log(updatedData);

        const profile = new FormData();
        if (updatedData?.socialMediaProfile && updatedData?.socialMediaProfile.length > 0) {
            const filteredSocialMediaProfiles = updatedData?.socialMediaProfile.filter((profile: any) => !profile.id);
            profile.append('company_social_media', JSON.stringify(filteredSocialMediaProfiles));
        }

        try {
            const response = await axios.post(api_route.AddCompanySocialByAdmin, profile, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                    'user_uuid': id
                },
            });
            console.log(response.data)
            CompanyProfile(id);
            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            console.error('API error:', error.response ? error.response.data : error.message);
        }
    };


    const CompanyProfile = async (id: any) => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetCompanyProfileByAdmin, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                    'user_uuid': id
                },
            });
            console.log(response)
            const apiData = response.data.company_profile;
            console.log("apiData", apiData);
            setFormData((prevData: any) => ({
                ...prevData,
                foundingInfo: {
                    companylocation: apiData?.company_location || "",
                    industrytype: apiData?.company_industry || "",
                    teamsize: apiData?.company_size || "",
                    establishment: apiData?.company_founded_year || "",
                    companywebsite: apiData?.company_website || "",
                    companyvision: apiData?.company_vision || "",
                },
                companyInfo: {
                    logoupload: apiData?.company_logo || '',
                    bannerupload: apiData?.company_banner || '',
                    companyname: apiData?.company_name || "",
                    aboutus: apiData?.company_description || "",
                },
                contact: {
                    contactPersonName: apiData?.fullName || '',
                    designation: apiData?.designation || '',
                    // location: apiData?.company_location || '',
                    phoneno: apiData?.mobile_number || '',
                    email: apiData?.email || '',
                },
                socialMediaProfile: apiData?.company_social_media_link || '',
            }));
            setLoading(false);
            localStorage.setItem('CompanyName', apiData?.company_name);
            localStorage.setItem("Profile Completion", apiData?.profile_completion ? apiData?.profile_completion : 0);


        } catch (error) {
            console.error('API error:', error.response ? error.response.data : error.message);
        }
    };

    useEffect(() => {
        CompanyProfile(id);
    }, []);

    const handleRemoveLink = async (linkID: string) => {
        try {
            const response = await axios.delete(
                `${api_route.DeleteCompanySocialByAdmin}?company_social_media_id_delete=${linkID}`,
                {
                    headers: {
                        'x-auth-token': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                        'user_uuid': id
                    },
                });
            console.log(response.data)
            CompanyProfile(id);
        } catch (error) {
            console.error('API error:', error.response ? error.response.data : error.message);
        }
    };

    return (
        loading ? (
            <LoadingScreen />
        ) : (

            <>
                <Box sx={{
                    borderRadius: '5px',
                    padding: '30px',
                    bgcolor: 'white'
                }}>
                    <Typography variant="h4">
                        Edit Employer Profile
                    </Typography>
                    <Box sx={{ width: "100%", mt: 2 }}>
                        <Tabs
                            value={activeTab}
                            onChange={handleTabChange}
                            TabIndicatorProps={{
                                style: { backgroundColor: "#F15625" },
                            }}
                            sx={{
                                "& .MuiTab-root": {
                                    color: "#757575 !important",
                                    fontWeight: 500,
                                    textTransform: "none",
                                },
                                "& .Mui-selected": {
                                    color: "#F15625 !important",
                                },
                            }}
                        >
                            <Tab
                                icon={
                                    <img
                                        src={activeTab === 0
                                            ? "/assets/images/employeraccount/companyinfoicon-orange.svg"
                                            : "/assets/images/employeraccount/companyinfoicon-gray.svg"}
                                        alt="Salon Icon"
                                        style={{ width: 15, height: 15 }}
                                    />
                                }
                                iconPosition="start"
                                label="Salon Info"
                            />
                            <Tab
                                icon={
                                    <img
                                        src={activeTab === 1
                                            ? "/assets/images/employeraccount/foundinginfoicon-orange.svg"
                                            : "/assets/images/employeraccount/foundinginfoicon-gray.svg"}
                                        alt="Founding Icon"
                                        style={{ width: 15, height: 15 }}
                                    />
                                }
                                iconPosition="start"
                                label="Founding Info"
                            />
                            <Tab
                                icon={
                                    <img
                                        src={activeTab === 2
                                            ? "/assets/images/employeraccount/socialmediaicon-orange.svg"
                                            : "/assets/images/employeraccount/socialmediaicon-gray.svg"}
                                        alt="Social Media Icon"
                                        style={{ width: 15, height: 15 }}
                                    />
                                }
                                iconPosition="start"
                                label="Social Media Profile"
                            />
                            <Tab
                                icon={
                                    <img
                                        src={activeTab === 3
                                            ? "/assets/images/employeraccount/accountsettingicon-orange.svg"
                                            : "/assets/images/employeraccount/accountsettingicon-gray.svg"}
                                        alt="Contact Icon"
                                        style={{ width: 18, height: 18 }}
                                    />
                                }
                                iconPosition="start"
                                label="Account Setting"
                            />
                        </Tabs>
                        <Box sx={{ mt: 3, display: activeTab === 0 ? "block" : "none" }}>
                            <CompanySettings
                                data={formData.companyInfo}
                                onSave={(data: any) => {
                                    updateFormData("companyInfo", data);
                                    submitDataBasic({ ...formData, companyInfo: data }, () => setActiveTab(1));
                                }} />
                        </Box>
                        <Box sx={{ mt: 3, display: activeTab === 1 ? "block" : "none" }}>
                            <FoundingSettings
                                data={formData.foundingInfo}
                                onSave={(data: any) => {
                                    updateFormData("foundingInfo", data);
                                    submitDataFounding({ ...formData, foundingInfo: data }, () => setActiveTab(2));
                                }} />
                        </Box>
                        <Box sx={{ mt: 3, display: activeTab === 2 ? "block" : "none" }}>
                            <SocialMediaSettings
                                data={formData.socialMediaProfile}
                                onSave={(data: any) => {
                                    updateFormData("socialMediaProfile", data);
                                    submitDataSocial({ ...formData, socialMediaProfile: data }, () => setActiveTab(3));
                                }}
                                onRemoveLink={handleRemoveLink}
                            />
                        </Box>
                        <Box sx={{ mt: 3, display: activeTab === 3 ? "block" : "none" }}>
                            <AccountSettings
                                data={formData.contact}
                                onSave={(data: any) => {
                                    updateFormData("contact", data);
                                }}
                                id={id} />
                        </Box>
                    </Box>
                </Box>
                <Dashboardfooter layoutQuery={layoutQuery} />
            </>
        )
    );
}