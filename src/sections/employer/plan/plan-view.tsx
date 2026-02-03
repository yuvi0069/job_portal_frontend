"use client"

import { useEffect, useState } from "react"
import { Box, Container, Typography, Grid, Switch, FormControlLabel, useMediaQuery, useTheme } from "@mui/material"
import PricingCard from "./pricing-card"
import axios from "axios"
import { api_route } from "src/api/api"
import CompleteMembership from "../membership/complete-membership"
import { paths } from "src/routes/paths"
import { useRouter } from "src/routes/hooks/use-router";
import { Snackbar } from "@mui/material"
import { Alert } from "@mui/material"
import { CircleLoadingScreen } from "src/components/loading-screen"


export default function PlanView() {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
    const token = localStorage.getItem('Token');
    const router = useRouter();
    const name = localStorage.getItem('Full Name')
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' as 'success' | 'error' | 'info' | 'warning',
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const selectedPlan = localStorage.getItem("PlanName");
    const plans = [
        {
            title: "Basic",
            price: "Free",
            description: "Ideal for solo stylists or freelancers",
            features: [
                "Post 2 jobs",
                "View 2 candidate details",
                "Save 5 Candidates",
                "View & download 2 candidate CV's",
            ],
            buttonText: "Current plan",
            buttonVariant: "outlined",
            highlighted: false,
            disabled: true,
        },
        {
            title: "Monthly",
            price: 99.99,
            period: "/month",
            description: "Perfect for growing salons with a small team",
            features: [
                "Post unlimited jobs",
                "View unlimited candidate profiles",
                "Save unlimited Candidates",
                "View & download unlimited candidate CV's",
                "Priority support",
            ],
            buttonText: "Choose monthly",
            buttonVariant: "contained",
            highlighted: selectedPlan === "monthly" ? false : true,
            disabled: selectedPlan === "monthly",
        },
        {
            title: "Yearly",
            price: 999.99,
            period: "/year",
            description: "For multi-location salons and franchises",
            features: [
                "Post unlimited jobs",
                "View unlimited candidate profiles",
                "Save unlimited Candidates",
                "View & download unlimited candidate CV's",
                "24/7 support",
            ],
            buttonText: "Choose yearly",
            buttonVariant: "outlined",
            highlighted: selectedPlan === "monthly" ? true : false,
        },
    ];

    const loadRazorpayScript = (): Promise<boolean> => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };
    useEffect(() => {
        loadRazorpayScript();
    }, []);

    const handlePayment = async (planName: string) => {
        try {
            const headers = {
                'x-auth-token': `Bearer ${token}`,
                'Content-Type': 'application/json',
            };

            const res = await axios.post((api_route.RazorPay),
                { plan_name: planName },
                { headers }
            );

            const { amount, currency, orderId, email } = res.data;

            const options = {
                key: 'rzp_test_6QXmsZWccs9VJh',
                amount,
                currency,
                name: 'Tress Talent',
                description: 'Test Transaction',
                order_id: orderId,
                handler: async (response: any) => {

                    setLoading(true);
                    const res = await axios.post(
                        (api_route.VerifyPayment),
                        {
                            ...response,
                            plan_name: planName,
                        },
                        { headers }
                    );
                    const { purchase_plan_uuid, purchased_plan_expiry } = res.data;
                    console.log(res.data)
                    console.log('purchase_plan_uuid', purchase_plan_uuid)
                    console.log('purchased_plan_expiry', purchased_plan_expiry)
                    await router.push(paths.CompleteMembership);
                    localStorage.setItem('PlanName', planName)
                    localStorage.setItem('PlanPurchaseUUID', purchase_plan_uuid)
                    localStorage.setItem('PlanExpiry', purchased_plan_expiry)
                },
                prefill: {
                    name: name,
                    email: email,
                },
                theme: {
                    color: '#528ff0',
                },
            };

            if (typeof window !== 'undefined' && (window as any).Razorpay) {
                const razor = new (window as any).Razorpay(options);
                razor.open();
            } else {
                console.error('Razorpay SDK not loaded');
                setSnackbar({
                    open: true,
                    message: 'Razorpay SDK not loaded',
                    severity: 'error',
                });
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
            console.error('Payment initiation failed:', error);
            setSnackbar({
                open: true,
                message: 'Payment initiation failed:',
                severity: 'error',
            });
        }
    };



    return (
        loading ? (
            <CircleLoadingScreen />
        ) :
            <Container maxWidth="lg" sx={{ py: { xs: 6, md: 3 } }}>
                <Box textAlign="center" mb={8}>
                    <Typography
                        variant="h2"
                        component="h1"
                        fontWeight="bold"
                        mb={2}
                        sx={{
                            fontSize: { xs: "2rem", md: "2.5rem" },
                        }}
                    >
                        Smart Pricing for Smart Salons
                    </Typography>
                    <Typography
                        variant="h5"
                        component="p"
                        color="text.secondary"
                        sx={{
                            maxWidth: "650px",
                            mx: "auto",
                            px: 2,
                            fontSize: { xs: "1rem", md: "1.25rem" },
                        }}
                    >
                        Pick the plan that works best for your team. Transparent, flexible, and built to scale.
                    </Typography>

                    {/* <Box mt={4}>
                    <FormControlLabel
                        control={<Switch checked={annually} onChange={handleBillingChange} color="primary" />}
                        label={
                            <Typography variant="body1">{annually ? "Annual Billing (Save 20%)" : "Monthly Billing"}</Typography>
                        }
                        labelPlacement="end"
                    />
                </Box> */}
                </Box>

                <Grid container spacing={4} justifyContent="center">
                    {plans.map((plan, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                            <PricingCard plan={plan} isMobile={isMobile} handlePayment={handlePayment} />
                        </Grid>
                    ))}
                </Grid>

                <Box textAlign="center" mt={8}>
                    <Typography variant="body2" color="text.secondary">
                        All plan starts with a 14-day free trial. No commitment. No credit card.
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={1}>
                        Need a custom plan?{" "}
                        <Typography component="span" color="primary" sx={{ cursor: "pointer" }}>
                            Contact us
                        </Typography>
                    </Typography>
                </Box>
                <Snackbar
                    open={snackbar.open}
                    autoHideDuration={4000}
                    onClose={handleSnackbarClose}
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                >
                    <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
                        {snackbar.message}
                    </Alert>
                </Snackbar>
            </Container>
    )
}