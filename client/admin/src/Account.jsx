import { useState } from "react";

import { useNavigate } from "react-router-dom";

import {
    Box,
    Button,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
    Card,
    CardContent,
    Typography,
} from "@mui/material";

import { ULB_OPTIONS, DEPARTMENT_OPTIONS } from "./options";

import Swal from "sweetalert2";

function Account({ setAccountUlb, setAccountDepartment }) {
    const navigate = useNavigate();

    const [ulb, setUlb] = useState("");
    const [department, setDepartment] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        setAccountUlb(ulb);
        setAccountDepartment(department);

        navigate("/dashboard");

        Swal.fire({
            toast: true,
            position: "top-end",
            icon: "success",
            title: "Account changed successfully!",
            showConfirmButton: false,
            timer: 5000,
            timerProgressBar: true,
        });
    };

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                p: 2,
                background:
                    "linear-gradient(to bottom right, #fdfff1, #c8fcef)",
                backgroundAttachment: "fixed",
                minHeight: "100vh",
            }}
        >
            <Card
                sx={{
                    width: "100%",
                    maxWidth: 400,
                    height: "auto",
                    borderRadius: 3,
                    background: "rgba(255, 255, 255, 0.3)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                }}
            >
                <CardContent sx={{ p: 4 }}>
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        mb={3}
                        textAlign="center"
                    >
                        Login
                    </Typography>

                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        display="flex"
                        flexDirection="column"
                        gap={1}
                    >
                        <FormControl fullWidth required>
                            <InputLabel size="small">ULB</InputLabel>
                            <Select
                                value={ulb}
                                label="ULB"
                                onChange={(e) => setUlb(e.target.value)}
                                sx={{ borderRadius: 2 }}
                                size="small"
                            >
                                {Object.entries(ULB_OPTIONS).map(
                                    ([value, label]) => (
                                        <MenuItem key={value} value={value}>
                                            {label}
                                        </MenuItem>
                                    )
                                )}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth required>
                            <InputLabel size="small">Department</InputLabel>
                            <Select
                                value={department}
                                label="Department"
                                onChange={(e) => setDepartment(e.target.value)}
                                sx={{ borderRadius: 2 }}
                                size="small"
                            >
                                {Object.entries(DEPARTMENT_OPTIONS).map(
                                    ([value, label]) => (
                                        <MenuItem key={value} value={value}>
                                            {label}
                                        </MenuItem>
                                    )
                                )}
                            </Select>
                        </FormControl>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            fullWidth
                            sx={{
                                mt: 2,
                                mb: 1,
                                borderRadius: 2,
                                fontWeight: "bold",
                                fontSize: "1rem",
                                background: "rgba(0, 122, 92, 0.7)",
                            }}
                        >
                            login
                        </Button>{" "}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}

export default Account;
