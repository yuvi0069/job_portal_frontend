import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import Grid from '@mui/material/Grid';
import { MenuItem, Typography, Box, Divider, Button, Card, CardContent, DialogActions, IconButton, Dialog, DialogTitle, DialogContent, DialogContentText, Autocomplete, TextField } from '@mui/material';
import { useEffect, useState } from 'react';
import { Field, RHFSelect, RHFTextField } from 'src/components/hook-form';
import { LoadingButton } from '@mui/lab';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { AiOutlineDelete } from 'react-icons/ai';
import { FiEdit3 } from 'react-icons/fi';
import { api_route } from 'src/api/api';
import axios from 'axios';

const skillsSchema = Yup.object().shape({
    skill: Yup.string().required('Skill name is required'),
    level: Yup.string().required('Skill level is required'),
});

interface Skill {
    skill_uuid: number;
    skill_name: string;
    skill_level: string;
}

type Props = {
    skills: any;
    id: any;
    fetchSkill: () => Promise<void>;
};

const Skills = (
    { skills, fetchSkill, id }: Props
) => {
    const [openSkillsDialog, setOpenSkillsDialog] = useState(false);
    const [selectedSkill, setSelectedSkill] = useState<any>(null);
    const [fetchedSkill, setFetchedSkill] = useState<Skill[]>([]);
    const [dialogMode, setDialogMode] = useState<'add' | 'edit'>('add');
    const [selectedSkillData, setSelectedSkillData] = useState<Skill | null>(null);
    const [alertDialogOpen, setAlertDialogOpen] = useState(false);
    const [deleteSkill, setDeleteSkill] = useState<Skill | null>(null);

    const addskillMethod = useForm({
        resolver: yupResolver(skillsSchema),
        defaultValues: {
            skill: '',
            level: '',
        },
    });


    const { control, handleSubmit, reset, formState: { isSubmitting, errors } } = addskillMethod

    const handleSkillsOpen = (mode: 'add' | 'edit', skill?: Skill) => {
        setDialogMode(mode);
        setSelectedSkillData(skill || null);
        console.log(skill);
        if (mode === 'edit' && skill) {
            reset({
                skill: skill.skill_name || '',
                level: skill.skill_level || '',
            });
        } else {
            reset({
                skill: '',
                level: ''
            });
        }
        setOpenSkillsDialog(true);
    };

    const handleSkillsClose = () => {
        setOpenSkillsDialog(false);
        setSelectedSkillData(null);
        reset();
    };


    const handleAddSkillsSubmit = async (data: any) => {

        try {
            const token = localStorage.getItem('Admin Token');
            const skillData = {
                skill_name: data.skill,
                skill_level: data.level,
            };

            if (dialogMode === 'add') {
                const response = await axios.post(api_route.AddSkillByAdmin, skillData, {
                    headers: {
                        'x-auth-token': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                        'user_uuid': id
                    },
                });

                setFetchedSkill((prevSkills) => [
                    ...prevSkills,
                    { ...data, id: response.data.id },
                ]);

                console.log('Skill added successfully:', response.data.message);
                handleSkillsClose();
                fetchSkill();
            } else if (dialogMode === 'edit' && selectedSkillData?.skill_uuid) {
                const editPayload = {
                    ...skillData,
                    skill_uuid: selectedSkillData.skill_uuid,
                };

                const response = await axios.put(api_route.UpdateSkillByAdmin, editPayload, {
                    headers: {
                        'x-auth-token': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                        'user_uuid': id
                    },
                });
                setFetchedSkill((prevSkills) => [
                    ...prevSkills,
                    { ...data, id: response.data.id },
                ]);
                handleSkillsClose();
                fetchSkill();
            }
        } catch (error: any) {
            console.error('API Error:', error.response?.data || error.message);
        }
    };

    const hadleOpenDelete = (data: any) => {
        setDeleteSkill(data)
        console.log(data);
        setAlertDialogOpen(true);
        // handleFormSubmit(data)
    }

    const handleDelete = async (skill: any) => {
        setDeleteSkill(skill)
        try {
            const token = localStorage.getItem('Admin Token');

            const response = await axios.delete(
                `${api_route.DeleteSkillByAdmin}?skill_uuid=${deleteSkill?.skill_uuid}`,
                {
                    headers: {
                        'x-auth-token': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                        'user_uuid': id
                    },
                }
            );

            fetchSkill();
        } catch (error: any) {
            console.error('API Error:', error.response ? error.response.data : error.message);
        }
    }

    const Skills = [
        "3D nail Art",
        "Advanced hair Duo",
        "Airbrush",
        "Acrylic art",
        "Bleach",
        "Blow dryer",
        "Bob/Pixie cut",
        "Body Polishing",
        "Body Treatment",
        "Botox",
        "Bridal",
        "Bridal hair duo",
        "Cleanup",
        "Cleanup",
        "Client handling",
        "Communication",
        "Computer knowledge",
        "Consultation",
        "Engagement makeup",
        "Eye lash extension",
        "Facial",
        "Facials",
        "French art",
        "Groom Makeup",
        "Hair Cut",
        "Hair color",
        "Hair cut Keratin",
        "Hair message",
        "Hair spa",
        "Hair wash",
        "Hairstyling",
        "Keratin",
        "Manicure",
        "Mehndi",
        "Men’s Hairdresser",
        "Nail Art",
        "Nail Artist",
        "Nail Extension",
        "Nail Gel polish",
        "Nail Removal",
        "Nonoplastia",
        "Open hair Duo",
        "Party Makeup",
        "Pedicure",
        "Perming",
        "Rebounding",
        "Shaving",
        "Smoothening",
        "Threading",
        "Traditional bridal makeup HD Makeup",
        "Upselling",
        "Waxing",
    ];


    return (
        <>
            <Box mb={3} sx={{ mt: 2 }}>
                <Typography variant="h5" gutterBottom>
                    <img src='/assets/images/employer/skills.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '60px', height: '40px', marginRight: '8px', marginTop: '-9px' }} />
                    Skills
                </Typography>
                <Button
                    variant="contained"
                    size="small"
                    sx={{
                        float: 'right', textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mt: -4,
                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                    }}
                    onClick={() => handleSkillsOpen('add')}
                >
                    Add Skills
                </Button>
                <Divider sx={{ mb: 2, mt: 4 }} />
                <Grid container spacing={2} sx={{ mt: 3 }}>
                    {skills?.length > 0 && (

                        skills.map((skill: any, index: any) => (
                            <Grid item xs={12} key={index}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>{skill.skill_name}</Typography>
                                        <Typography variant="body2" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>
                                            {skill.skill_level}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: "flex", alignItems: 'baseline' }}>
                                        <IconButton onClick={() => handleSkillsOpen('edit', skill)}>
                                            <FiEdit3 color="#F15625" />
                                        </IconButton>
                                        <IconButton onClick={() => hadleOpenDelete(skill)}>
                                            <AiOutlineDelete color="#F15625" />
                                        </IconButton>
                                    </Box>
                                </Box>
                            </Grid>
                        ))
                    )}
                </Grid>
            </Box>

            <Dialog open={openSkillsDialog} onClose={handleSkillsClose} maxWidth="sm" fullWidth>
                <DialogTitle>
                    <img
                        src="/assets/images/jobseekersettings/close.svg"
                        alt="closeicon"
                        style={{ cursor: 'pointer', width: '10px', height: '10px', position: 'absolute', top: '30px', right: '20px' }}
                        onClick={handleSkillsClose}
                    />
                    {dialogMode === 'add' ? 'Add Skill' : 'Edit Skill'}

                </DialogTitle>
                <DialogContent
                >
                    <form onSubmit={handleSubmit(handleAddSkillsSubmit)}>
                        <Controller
                            name="skill"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                                <Autocomplete
                                    {...field}
                                    id="free-solo-demo"
                                    freeSolo
                                    options={Skills}
                                    value={field.value || ''}
                                    onChange={(_, newValue) => field.onChange(newValue)}
                                    onInputChange={(_, newInputValue) => field.onChange(newInputValue)}
                                    renderInput={(params) =>
                                        <TextField
                                            {...params}
                                            label="Skill"
                                            error={!!error}
                                            helperText={error?.message}
                                            sx={{ mb: 2 }}
                                        />}
                                />
                            )}
                        />
                        {/* <RHFTextField
                            control={control}
                            name="skill"
                            label="Skill"
                            defaultValue={selectedSkill ? selectedSkill.skill : ''}
                            sx={{ mb: 2 }}
                        /> */}
                        <RHFSelect
                            control={control}
                            name="level"
                            label="Skill Level"
                            defaultValue={selectedSkill ? selectedSkill.level : ''}
                            sx={{ mb: 2 }}
                        >
                            <MenuItem value="Beginner">Beginner</MenuItem>
                            <MenuItem value="Intermediate">Intermediate</MenuItem>
                            <MenuItem value="Expert">Expert</MenuItem>
                        </RHFSelect>

                        <DialogActions
                            sx={{
                                padding: '16px 0px',
                                background: 'white',
                                justifyContent: 'space-between',
                            }}
                        >
                            <LoadingButton onClick={handleSkillsClose}
                                sx={{
                                    textTransform: 'none',
                                    backgroundColor: '#F156251A',
                                    color: '#F15625',
                                    "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                }}
                            >
                                Cancel
                            </LoadingButton>
                            <LoadingButton type="submit" variant="contained" color="primary" loading={isSubmitting}>
                                {dialogMode === 'add' ? 'Save' : 'Save Changes'}
                            </LoadingButton>
                        </DialogActions>
                    </form>

                </DialogContent>
            </Dialog>


            <Dialog open={alertDialogOpen} PaperProps={{
                style: { width: '500px' },
            }} onClose={() => setAlertDialogOpen(false)}>
                <DialogTitle>Delete Skill
                    <IconButton
                        aria-label="close"
                        onClick={() => setAlertDialogOpen(false)}
                        sx={{
                            position: 'absolute',
                            right: 25,
                            top: 18,
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: 'bold',
                        }}
                    >
                        X
                    </IconButton>
                </DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete your Skill?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setAlertDialogOpen(false)} color="inherit">Cancel</Button>
                    <Button
                        onClick={handleDelete}
                        color="primary">Yes</Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default Skills;
