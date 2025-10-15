import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Card, Typography } from "@mui/material";
import axios from "axios";
import Swal from "sweetalert2";

const api = import.meta.env.VITE_API_URL;

function Login({ setUser }) {
    const navigate = useNavigate();

    useEffect(() => {
        const script = document.createElement("script");

        script.src = "https://www.phone.email/sign_in_button_v1.js";
        script.async = true;

        document.querySelector(".pe_signin_button").appendChild(script);

        window.phoneEmailListener = async (phoneUser) => {
            try {
                const response = await axios.post(`${api}/login-user/`, {
                    phone: phoneUser.user_phone_number,
                    countryCode: phoneUser.user_country_code,
                });

                if (response.data.user.newUser) {
                    navigate("/edit-profile");

                    Swal.fire({
                        toast: true,
                        position: "top-end",
                        icon: "info",
                        title: "Edit profile to continue!",
                        showConfirmButton: false,
                        timer: 5000,
                        timerProgressBar: true,
                    });
                } else {
                    navigate("/create-issue");

                    Swal.fire({
                        toast: true,
                        position: "top-end",
                        icon: "success",
                        title: "Logged in successfully!",
                        showConfirmButton: false,
                        timer: 5000,
                        timerProgressBar: true,
                    });
                }

                setUser(response.data.user);

                console.log(response.data);
            } catch (error) {
                Swal.fire({
                    toast: true,
                    position: "top-end",
                    icon: "error",
                    title: `Error logging in: ${
                        error.response?.data?.message || error.message
                    }`,
                    showConfirmButton: false,
                    timer: 5000,
                    timerProgressBar: true,
                });

                console.log(error);
            }
        };

        return () => {
            window.phoneEmailListener = null;
        };
    }, []);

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
                }}
            >
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                    Welcome to JanSamadhaan!
                </Typography>

                <Typography variant="body1" color="text.secondary" mb={2}>
                    Sign in quickly and securely using your verified phone
                    number.
                </Typography>

                <Box
                    className="pe_signin_button"
                    data-client-id="13378391579876730687"
                    sx={{
                        display: "flex",
                        alignSelf: "center",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 3,
                        backgroundColor: "white",
                        boxShadow: 2,
                    }}
                />
            </Card>
        </Box>
    );
}

export default Login;
