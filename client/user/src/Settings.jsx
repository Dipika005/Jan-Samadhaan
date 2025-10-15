import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Card,
    Typography,
    Button,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
} from "@mui/material";
import Swal from "sweetalert2";

function Settings({ setUser }) {
    const navigate = useNavigate();
    const [language, setLanguage] = useState("en");

    const handleLanguageChange = (event) => {
        setLanguage(event.target.value);

        Swal.fire({
            toast: true,
            position: "top-end",
            icon: "success",
            title: `Language set to ${language}!`,
            showConfirmButton: false,
            timer: 5000,
            timerProgressBar: true,
        });
    };

    const handleLogout = () => {
        setUser("NOTFOUND");

        Swal.fire({
            toast: true,
            position: "top-end",
            icon: "success",
            title: "Logged out successfully!",
            showConfirmButton: false,
            timer: 5000,
            timerProgressBar: true,
        });

        navigate("/login");
    };

    return (
        <Box
            sx={{
                width: "100%",
                p: 2,
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                background:
                    "linear-gradient(to bottom right, #f9f9f9, #fbc2eb)",
                backgroundAttachment: "fixed",
            }}
        >
            <Card
                sx={{
                    width: "100%",
                    maxWidth: 400,
                    p: 4,
                    borderRadius: 4,
                    background: "rgba(255, 255, 255, 0.3)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                }}
            >
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                    Settings
                </Typography>

                <Button
                    variant="contained"
                    fullWidth
                    onClick={() => navigate("/edit-profile")}
                    sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: "bold",
                        py: 1.5,
                    }}
                >
                    Edit Profile
                </Button>

                <FormControl fullWidth>
                    <InputLabel id="lang-select-label">Language</InputLabel>
                    <Select
                        labelId="lang-select-label"
                        value={language}
                        label="Language"
                        onChange={handleLanguageChange}
                        sx={{
                            borderRadius: 2,
                            minHeight: 48,
                        }}
                    >
                        <MenuItem value="en">English</MenuItem>
                        <MenuItem value="hi">हिंदी</MenuItem>
                    </Select>
                </FormControl>

                <Button
                    variant="outlined"
                    fullWidth
                    color="secondary"
                    onClick={handleLogout}
                    sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: "bold",
                        py: 1.5,
                    }}
                >
                    Logout
                </Button>
            </Card>
        </Box>
    );
}

export default Settings;
