import { Box, List, ListItem, ListItemIcon } from '@mui/material'
import { Typography } from '@mui/material'
import Link from 'next/link'
import React from 'react'
import { paths } from 'src/routes/paths'

import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

export function Terms() {
    return (
        <>
            <Box mb={3} mt={3} >
                <Typography>
                    These Terms apply to your use of the Service. By setting up an account or accessing and using the Service:
                </Typography>
                <Typography mb={2}>
                    <br /> (a) You agree to these Terms.
                    <br /> (b) where your access and use is on behalf of another person (e.g., a salon business or employee), you confirm that you are authorized to, and do in fact, agree to these Terms on that person’s behalf and that, by agreeing to these Terms on that person’s behalf, that person is bound by these Terms.
                </Typography>
                <Typography mb={2}>If you do not agree to these Terms, you are not authorized to access and use the Service, and you must immediately stop doing so.</Typography>
            </Box>

            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    CHANGES
                </Typography>
                <Typography mb={2}>
                    We may change these Terms at any time by notifying you of the change by email or by posting a notice on the Website; and unless stated otherwise, any change takes effect from the date set out in the notice.

                </Typography>
                <Typography mb={2}>
                    You are responsible for ensuring you are familiar with the latest Terms.
                </Typography>
                <Typography mb={2}>
                    If a change to these Terms is detrimental to you, you may terminate these Terms and your right to access and use the Service with no less than 10 days' notice, provided the notice is received by us before the date that the change takes effect.
                </Typography>
                <Typography mb={2}>
                    If you give notice under this clause, the previous version of the Terms will apply to your access to and use of the Service during the notice period. If you do not exercise your termination right under this clause, and you continue to access and use the Service from the date on which the Terms are changed, you agree to be bound by the changed Terms.
                </Typography>
            </Box>

            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    INTERPRETATION
                </Typography>
                <Typography variant="subtitle1" mb={2}>
                    In these Terms:
                </Typography>
                <Typography mb={2}>
                    Confidential Information means any information that is not public knowledge and that is obtained from the other party in the course of, or in connection with, the provision and use of the Service. Our Confidential Information includes Intellectual Property owned by us (or our licensors), including the Software. Your Confidential Information includes the Data.
                </Typography>
                <Typography mb={2}>
                    Data means all data, content, and information (including personal information) owned, held, used, or created by you or on your behalf that is stored using, or inputted into, the Service.
                </Typography>
                <Typography mb={2}>
                    Fees means the applicable fees set out on the Website or agreed otherwise in writing between you and us, as may be updated from time to time.
                </Typography>
                <Typography mb={2}>
                    Intellectual Property Rights includes copyright and all rights existing anywhere in the world conferred under statute, common law, or equity relating to inventions, trademarks, designs, confidential information, and all other rights resulting from intellectual activity.
                </Typography>
                <Typography mb={2}>
                    Service means the services provided through the Website, including salon listings, appointment booking, beauty treatments, and other related offerings.
                </Typography>
                <Typography mb={2}>
                    Website means the internet site at [Salon Website Name], or such other site notified to you by us. You or your means you or both you and the other person on whose behalf you are acting.
                </Typography>
            </Box>

            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    PROVISION OF THE SERVICE
                </Typography>
                <Typography variant="subtitle1" mb={2}>
                    We must use reasonable efforts to provide the Service:
                </Typography>
                <Typography>
                    You agree to:
                    <List sx={{ pl: 3 }}>
                        {[
                            'in accordance with these Terms and applicable laws;',
                            'exercising reasonable care, skill, and diligence; and',
                            'using suitably skilled, experienced, and qualified personnel.'
                        ].map((text, index) => (
                            <ListItem key={index}>
                                <ListItemIcon sx={{ minWidth: '20px' }}>
                                    <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                                </ListItemIcon>

                                {text}
                            </ListItem>
                        ))}
                    </List>
                </Typography>
                <Typography mb={2}>
                    Our provision of the Service to you is non-exclusive. Nothing in these Terms prevents us from providing the Service to any other person.
                </Typography>
                <Typography mb={2}>
                    We will use reasonable efforts to ensure the Service is available during standard operating hours. However, on occasion, the Service may be unavailable for maintenance or other necessary updates. We will notify users in advance where possible.
                </Typography>
                <Typography mb={2}>
                    Through the use of web services and APIs, the Service may interoperate with third-party service features. We do not make any warranty or representation on the availability of those features. If a third-party provider ceases to provide a feature, we may cease to make that feature available to you.
                </Typography>
            </Box>

            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    YOUR OBLIGATIONS
                </Typography>
                <Typography variant="subtitle1">You and your personnel must use the Service in accordance with these Terms solely for:
                </Typography>
                <Typography mb={2}>
                    <br /> (a) personal or business purposes related to salon services and not for any other or unrelated business purposes; and
                    <br /> (b) lawful purposes, ensuring compliance with all applicable laws and regulations.
                </Typography>
                <Typography mb={2}>You must not:</Typography>
                <List sx={{ pl: 3 }}>
                    {[
                        'Resell or make available the Service to any third party.',
                        'Attempt to decipher, decompile, disassemble, or reverse-engineer any part of the Website or Service.',
                        'Impersonate another person or misrepresent authorization to act on behalf of others or us.',
                        'Attempt to undermine the security or integrity of the Service.',
                        'Use the Service in any way that may impair the ability of other users to access it.',
                        'Input or store any data that breaches third-party rights (including Intellectual Property Rights and privacy rights) or is objectionable, false, or misleading.',
                        'You are responsible for ensuring all information and data provided by you is accurate and up to date.'
                    ].map((text, index) => (
                        <ListItem key={index}>
                            <ListItemIcon sx={{ minWidth: '20px' }}>
                                <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                            </ListItemIcon>

                            {text}
                        </ListItem>
                    ))}
                </List>
            </Box>

            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    BOOKINGS, PAYMENTS, AND CANCELLATIONS
                </Typography>
                <Typography >
                    <List sx={{ pl: 3 }}>
                        {[
                            'Clients may book salon services through the Website, subject to availability.',
                            'Payments may be processed through third-party payment providers, and we are not responsible for payment disputes.',
                            'Salons and beauty professionals set their own cancellation and refund policies, which clients should review before booking.',
                            'No-shows or last-minute cancellations may be subject to penalties as per the salon’s policies.',
                        ].map((text, index) => (
                            <ListItem key={index}>
                                <ListItemIcon sx={{ minWidth: '20px' }}>
                                    <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                                </ListItemIcon>

                                {text}
                            </ListItem>
                        ))}
                    </List>
                </Typography>
            </Box>

            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    USER CONTENT AND REVIEWS
                </Typography>
                <Typography>
                    <List sx={{ pl: 3 }}>
                        {[
                            'Users may submit reviews and feedback, which must be truthful and respectful.',
                            'We reserve the right to remove any content that violates these Terms.',
                            'By submitting content, you grant us a non-exclusive license to use it for marketing and promotional purposes.',
                        ].map((text, index) => (
                            <ListItem key={index}>
                                <ListItemIcon sx={{ minWidth: '20px' }}>
                                    <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                                </ListItemIcon>

                                {text}
                            </ListItem>
                        ))}
                    </List>
                </Typography>
            </Box>

            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    SALON AND BEAUTY PROFESSIONAL RESPONSIBILITIES
                </Typography>
                <Typography>
                    <List sx={{ pl: 3 }}>
                        {[
                            'Salons must ensure their business details, services, and pricing are accurate and up to date.',
                            'Beauty professionals are responsible for maintaining appropriate licenses and qualifications as per local regulations.',
                            'Service quality and customer satisfaction are the sole responsibility of the salon or beauty professional providing the service.',
                        ].map((text, index) => (
                            <ListItem key={index}>
                                <ListItemIcon sx={{ minWidth: '20px' }}>
                                    <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                                </ListItemIcon>

                                {text}
                            </ListItem>
                        ))}
                    </List>
                </Typography>
            </Box>
            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    INTELLECTUAL PROPERTY
                </Typography>
                <Typography>
                    <List sx={{ pl: 3 }}>
                        {[
                            'All intellectual property on the Website, including text, images, and software, belongs to us or our licensors.',
                            'You may not use our trademarks or copyrighted material without permission.',
                        ].map((text, index) => (
                            <ListItem key={index}>
                                <ListItemIcon sx={{ minWidth: '20px' }}>
                                    <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                                </ListItemIcon>

                                {text}
                            </ListItem>
                        ))}
                    </List>
                </Typography>
            </Box>
            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    LIMITATION OF LIABILITY
                </Typography>
                <Typography >
                    <List sx={{ pl: 3 }}>
                        {[
                            'We are not responsible for the quality of services provided by salon professionals.',
                            'We are not liable for any direct, indirect, incidental, or consequential damages arising from your use of the Website.',
                        ].map((text, index) => (
                            <ListItem key={index}>
                                <ListItemIcon sx={{ minWidth: '20px' }}>
                                    <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                                </ListItemIcon>

                                {text}
                            </ListItem>
                        ))}
                    </List>
                </Typography>
            </Box>
            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    INDEMNIFICATION
                </Typography>
                <Typography>
                    You agree to indemnify and hold harmless{" "}
                    <Typography component="span" sx={{ color: "#ff5722", fontWeight: "bold" }}>
                        TRESSTALENT
                    </Typography>{" "}
                    from any claims, damages, or expenses arising from your violation of these Terms.
                </Typography>
            </Box>
            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    TERMINATION
                </Typography>
                <Typography>
                    <List sx={{ pl: 3 }}>
                        {[
                            'We may terminate your access to the Service if you violate these Terms.',
                            'Users may deactivate their accounts at any time.',
                        ].map((text, index) => (
                            <ListItem key={index}>
                                <ListItemIcon sx={{ minWidth: '20px' }}>
                                    <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                                </ListItemIcon>

                                {text}
                            </ListItem>
                        ))}
                    </List>
                </Typography>
            </Box>


            <Box mb={3} mt={6}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    CONTACT INFORMATION
                </Typography>
                <Typography mb={2}>
                    For any questions regarding these Terms, please contact us at{' '}
                    <Link
                        href={paths.contact}
                        style={{ fontWeight: 'bold', color: 'primary.main', textDecoration: 'none' }}
                    >
                        here
                    </Link>
                    .
                </Typography>

                <Typography mb={2}>
                    By using {" "} 
                    <Typography component="span" sx={{fontWeight: "bold" }}>
                         Tresstalent
                    </Typography>{" "} you acknowledge that you have read, understood, and agreed to these Terms of Use.
                </Typography>
            </Box>
        </>
    )
}
