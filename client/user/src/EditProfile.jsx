import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Card, Typography, TextField, Button } from "@mui/material";
import axios from "axios";
import Swal from "sweetalert2";

const api = import.meta.env.VITE_API_URL;

function EditProfile({ user, setUser, setLoading }) {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        try {
            setLoading(true);

            const response = await axios.put(`${api}/edit-profile`, {
                id: user.id,
                updates: {
                    name: formData.name,
                    email: formData.email,
                },
            });

            navigate("/create-issue");

            Swal.fire({
                toast: true,
                position: "top-end",
                icon: "success",
                title: "Profile saved successfully!",
                showConfirmButton: false,
                timer: 5000,
                timerProgressBar: true,
            });

            setUser(response.data.user);
        } catch (error) {
            Swal.fire({
                toast: true,
                position: "top-end",
                icon: "error",
                title: `Error saving profile: ${
                    error.response?.data?.message || error.message
                }`,
                showConfirmButton: false,
                timer: 5000,
                timerProgressBar: true,
            });

            console.log(error);
        } finally {
            setLoading(false);
        }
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
                    gap: 1,
                }}
            >
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                    Edit Profile
                </Typography>

                <TextField
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    fullWidth
                    sx={{
                        mb: 1,
                    }}
                />

                <TextField
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    fullWidth
                />

                <Button
                    variant="contained"
                    onClick={handleSave}
                    size="large"
                    sx={{
                        mt: 2,
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: "bold",
                    }}
                >
                    Save
                </Button>

                <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => navigate("/settings")}
                    size="large"
                    sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: "bold",
                    }}
                >
                    Cancel
                </Button>
            </Card>
        </Box>
    );
}

export default EditProfile;
