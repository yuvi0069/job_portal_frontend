import { Controller, useFormContext, Control } from "react-hook-form";
import { Button, Typography, Box } from "@mui/material";

type Props = {
    name: string;
    label?: string;
    typography?: string;
    typography1?: string;
    para?: string;
    helperText?: string;
    error?: boolean;
    width?: string | number;
    height?: string | number;
    control: Control<any>;
};

export function RHFFileUpload({ name, label, helperText, error, typography, typography1, para, width, height }: Props) {
    const { control } = useFormContext();

    return (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        width: "100%",
                    }}
                >
                    {label && (
                        <Typography variant="subtitle1" sx={{ color: "#303030" }}>
                            {label}
                        </Typography>
                    )}
                    <input
                        id={name}
                        type="file"
                        style={{ display: "none" }}
                        accept=".pdf" // Restrict file types
                        onChange={(event) => {
                            const file = event.target.files?.[0];
                            field.onChange(file);
                        }}
                    />
                    <label htmlFor={name}>
                        <Button
                            variant="outlined"
                            component="span"
                            sx={{
                                mb: 1,
                                padding: "20px",
                                height: height || "300px",
                                width: width || "100%",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                color: "rgba(0, 0, 0, 0.38)",
                                border: "2px dashed gray",
                            }}
                        >
                            <Box sx={{ paddingBottom: "10px" }}>
                                <img src="/assets/images/employeraccount/upload.svg" alt="upload icon" />
                            </Box>
                            <Typography
                                variant="subtitle1"
                                sx={{ paddingBottom: "10px", color: "black", textAlign: "center" }}
                            >
                                {typography} <span style={{ color: "#52565E" }}>{typography1}</span>
                            </Typography>
                            <Typography variant="body1" sx={{ textAlign: "center" }}>
                                {para}
                            </Typography>
                            {field.value && (
                                <Typography variant="body2" sx={{ mt: 1 }}>
                                    Selected File: {field.value.name}
                                </Typography>
                            )}
                        </Button>
                    </label>
                    {error && (
                        <Typography variant="caption" color="error">
                            {helperText}
                        </Typography>
                    )}
                </Box>
            )}
        />
    );
}
