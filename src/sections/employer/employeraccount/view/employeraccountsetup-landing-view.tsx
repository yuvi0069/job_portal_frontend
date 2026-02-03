"use client";
import React, { useEffect, useState } from "react";
import { Container, Box, Tabs, Tab, Snackbar } from "@mui/material";
import CompanyInfo from "./companyinfo";
import FoundingInfo from "./foundinginfo";
import SocialMediaProfile from "./socialmediaprofile";
import Contact from "./contact";
import { Typography } from "@mui/material";
import axios from 'axios';
import { api_route } from 'src/api/api';
import { paths } from 'src/routes/paths';
import { useRouter } from "src/routes/hooks/use-router";
import { Alert } from "@mui/material";
import { SplashScreen } from "src/components/loading-screen";



export default function Settings() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState(0);
    const token = localStorage.getItem('Token');
    const [loading, setLoading] = useState(false);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' as 'success' | 'error' | 'info' | 'warning',
    });
    const [formData, setFormData] = useState({
        companyInfo: {
            logoupload: '',
            bannerupload: '',
            company_name: "",
            aboutus: "",
        },
        foundingInfo: {
            companylocation: "",
            industrytype: "",
            teamsize: '',
            establishment: '',
            companywebsite: "",
            companyvision: ""
        },
        socialMediaProfile: [],
        // contact: {
        //     location: "",
        //     phoneno: "",
        //     email: ""
        // },
    });

    const handleTabChange = (event: any, newValue: any) => {
        setActiveTab(newValue);
    };

    const updateFormData = async (key: string, data: any) => {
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

    const CompanyProfile = async () => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetCompanyProfile, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                },
            });

            const apiData = response.data.company_profile;
            console.log("apiData", apiData);
            setFormData((prevData) => ({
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
                    company_name: apiData?.company_name || "",
                    aboutus: apiData?.company_description || "",
                },
                socialMediaProfile: apiData?.company_social_media_link || ''

            }));
            setLoading(false);
            localStorage.setItem('CompanyName', apiData?.company_name);
            localStorage.setItem("Profile Completion", apiData?.profile_completion ? apiData?.profile_completion : 0);

        } catch (error) {
            console.error('API error:', error.response ? error.response.data : error.message);
        }
    };

    useEffect(() => {
        CompanyProfile();
    }, [token]);

    const submitDataBasic = async (updatedData: any, onSuccess?: () => void) => {
        console.log(updatedData);

        const profile = new FormData();
        if (updatedData.company_social_media_id_delete) {
            profile.append('company_social_media_id_delete', updatedData.company_social_media_id_delete);
        } else {
            profile.append('company_name', updatedData?.companyInfo?.company_name);
            profile.append('company_description', updatedData?.companyInfo?.aboutus);
            profile.append('company_logo', updatedData?.companyInfo?.logoupload);
            profile.append('company_banner', updatedData?.companyInfo?.bannerupload);

        }

        try {
            const response = await axios.post(api_route.AddCompanyBasic, profile, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });
            CompanyProfile();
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
            const response = await axios.post(api_route.AddCompanyFounding, profile, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });
            console.log(response.data)
            CompanyProfile();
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
            const response = await axios.post(api_route.AddCompanySocial, profile, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });
            console.log(response.data)
            if (activeTab === 2) {
                router.push(paths.profileComplete);
            }
            CompanyProfile();
            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            console.error('API error:', error.response ? error.response.data : error.message);
        }
    };

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleRemoveLink = async (linkID: string) => {
        try {
            const response = await axios.delete(
                `${api_route.DeleteCompanySocial}?company_social_media_id_delete=${linkID}`,
                {
                    headers: {
                        'x-auth-token': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                });
            console.log(response.data)
            CompanyProfile();
        } catch (error) {
            console.error('API error:', error.response ? error.response.data : error.message);
        }
    };

    return (
        loading ? (
            <SplashScreen />
        ) : (

            <>
                <Container>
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
                            {/* <Tab
                            icon={
                                <img
                                    src={activeTab === 3
                                        ? "/assets/images/employeraccount/contacticon-orange.svg"
                                        : "/assets/images/employeraccount/contacticon-gray.svg"}
                                    alt="Contact Icon"
                                    style={{ width: 15, height: 15 }}
                                />
                            }
                            iconPosition="start"
                            label="Contact"
                        /> */}
                        </Tabs>
                        <Box sx={{ mt: 3, display: activeTab === 0 ? "block" : "none" }}>
                            <CompanyInfo
                                data={formData.companyInfo}
                                onSave={(data: any) => {
                                    updateFormData("companyInfo", data);
                                    submitDataBasic({ ...formData, companyInfo: data }, () => setActiveTab(1));

                                }}
                            />
                        </Box>
                        <Box sx={{ mt: 3, display: activeTab === 1 ? "block" : "none" }}>
                            <FoundingInfo
                                data={formData.foundingInfo}
                                onSave={(data: any) => {
                                    updateFormData("foundingInfo", data);
                                    submitDataFounding({ ...formData, foundingInfo: data }, () => setActiveTab(2));
                                }}
                            />
                        </Box>
                        <Box sx={{ mt: 3, display: activeTab === 2 ? "block" : "none" }}>
                            <SocialMediaProfile
                                data={formData.socialMediaProfile}
                                onRemoveLink={handleRemoveLink}
                                onSave={(data: any) => {
                                    updateFormData("socialMediaProfile", data);
                                    submitDataSocial({ ...formData, socialMediaProfile: data }, () => setActiveTab(2));
                                }}
                            />
                        </Box>
                        {/* <Box sx={{ mt: 3, display: activeTab === 3 ? "block" : "none" }}>
                        <Contact
                            data={formData.contact}
                            onSave={(data: any) => {
                                updateFormData("contact", data);
                            }} />
                    </Box> */}
                    </Box>
                </Container>
                <Snackbar
                    open={snackbar.open}
                    autoHideDuration={2000}
                    onClose={handleSnackbarClose}
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                >
                    <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
                        {snackbar.message}
                    </Alert>
                </Snackbar>

            </>)
    );
}

