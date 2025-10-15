import { useState } from "react";

import {
    Box,
    Card,
    CardContent,
    Typography,
    TextField,
    MenuItem,
    Button,
    InputAdornment,
    IconButton,
} from "@mui/material";

import {
    Email as EmailIcon,
    Lock,
    Visibility,
    VisibilityOff,
} from "@mui/icons-material";

import { ULB_OPTIONS, DEPARTMENT_OPTIONS } from "./options.js";

export default function Account() {
    const firstULB = Object.keys(ULB_OPTIONS)[0] || "";
    const firstDepartment = Object.keys(DEPARTMENT_OPTIONS)[0] || "";

    const [ulb, setUlb] = useState(firstULB);
    const [department, setDepartment] = useState(firstDepartment);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleTogglePassword = () => {
        setShowPassword(!showPassword);
    };

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: 2,
            }}
        >
            <Card
                variant="outlined"
                sx={{
                    width: 500,
                    maxWidth: "100%",
                    borderRadius: 4,
                    p: 2,
                }}
            >
                <CardContent>
                    <Typography
                        variant="h6"
                        gutterBottom
                        sx={{ fontWeight: "bold", mb: 4 }}
                    >
                        Account Details
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1,
                        }}
                    >
                        <TextField
                            size="small"
                            select
                            label="ULB"
                            value={ulb}
                            onChange={(e) => setUlb(e.target.value)}
                            fullWidth
                            sx={{ mb: 1 }}
                        >
                            {Object.entries(ULB_OPTIONS).map(
                                ([value, label]) => (
                                    <MenuItem key={value} value={value}>
                                        {label}
                                    </MenuItem>
                                )
                            )}
                        </TextField>

                        <TextField
                            size="small"
                            select
                            label="Department"
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            fullWidth
                            sx={{ mb: 3 }}
                        >
                            {Object.entries(DEPARTMENT_OPTIONS).map(
                                ([value, label]) => (
                                    <MenuItem key={value} value={value}>
                                        {label}
                                    </MenuItem>
                                )
                            )}
                        </TextField>

                        <TextField
                            size="small"
                            type="email"
                            label="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            fullWidth
                            sx={{ mb: 1 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            size="small"
                            type={showPassword ? "text" : "password"}
                            label="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            fullWidth
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={handleTogglePassword}
                                            edge="end"
                                            size="small"
                                        >
                                            {showPassword ? (
                                                <VisibilityOff />
                                            ) : (
                                                <Visibility />
                                            )}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Box>

                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        size="large"
                        sx={{
                            mt: 4,
                            textTransform: "none",
                            borderRadius: 5,
                            boxShadow: 0,
                        }}
                        /*disabled={!ulb || !department || !email || !password}*/
                    >
                        Login
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
}
