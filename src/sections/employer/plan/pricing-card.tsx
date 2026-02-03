"use client"

import {
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    Divider,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Typography,
} from "@mui/material"
import { Check } from "@mui/icons-material"
import { useEffect, useState } from "react"

interface PricingCardProps {
    plan: {
        title?: string
        price?: any
        period?: string
        description?: string
        disabled?: boolean
        features: string[]
        buttonText?: string
        buttonVariant?: string
        highlighted?: boolean
    }
    isMobile: boolean
    handlePayment: any
}

export default function PricingCard({ handlePayment, plan, isMobile }: PricingCardProps) {

    return (
        <Card
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: 2,
                boxShadow: plan.highlighted ? 8 : 2,
                position: "relative",
                overflow: "visible",
                border: plan.highlighted ? "2px solid" : "none",
                borderColor: "primary.main",
                transform: plan.highlighted ? { md: "scale(1.05)" } : "none",
                transition: "transform 0.3s ease",
                "&:hover": {
                    transform: { md: "translateY(-8px)" },
                    boxShadow: 10,
                },
            }}
        >
            {plan.highlighted && (
                <Box
                    sx={{
                        position: "absolute",
                        top: -12,
                        left: "50%",
                        transform: "translateX(-50%)",
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
                        py: 0.5,
                        px: 2,
                        borderRadius: 1,
                        fontWeight: "bold",
                        fontSize: "0.875rem",
                    }}
                >
                    Most Popular
                </Box>
            )}

            <CardContent sx={{ flexGrow: 1, p: { xs: 2, md: 3 } }}>
                <Typography variant="h5" component="h2" fontWeight="bold" gutterBottom>
                    {plan.title}
                </Typography>

                <Box sx={{ display: "flex", alignItems: "baseline", mb: 2 }}>
                    <Typography variant="h3" component="span" fontWeight="bold">
                        {plan.price === 'Free' ? "Free" : `₹${plan.price}`}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" ml={1}>
                        {plan.period}
                    </Typography>
                </Box>

                <Typography variant="body2" color="text.secondary" paragraph>
                    {plan.description}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <List sx={{ py: 0 }}>
                    {plan?.features.map((feature, index) => (
                        <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                                <Check color="primary" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText
                                primary={feature}
                                primaryTypographyProps={{
                                    variant: "body2",
                                    fontSize: isMobile ? "0.875rem" : "inherit",
                                }}
                            />
                        </ListItem>
                    ))}
                </List>
            </CardContent>

            <CardActions sx={{ p: { xs: 2, md: 3 }, pt: 0 }}>
                <Button
                    fullWidth
                    variant='contained'
                    color="primary"
                    size="large"
                    onClick={() => handlePayment(plan.title?.toLowerCase())}
                    disabled={ plan.disabled}
                    sx={{
                        py: 1.5,
                        fontWeight: "medium",
                        borderRadius: 1,
                    }}
                >
                    {plan.buttonText}
                </Button>
            </CardActions>
        </Card>
    )
}