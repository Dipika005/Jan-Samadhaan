import { AppBar, Toolbar, Typography, IconButton, Box } from "@mui/material";

import {
    SupervisorAccount,
    AccountCircle,
    Menu as MenuIcon,
} from "@mui/icons-material";

import { useApp } from "./AppContext";

function Header() {
    const { setMenuOpen } = useApp();

    return (
        <AppBar
            position="none"
            sx={{
                background: "#fff",
                boxShadow: 0,
                borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
            }}
        >
            <Toolbar>
                <SupervisorAccount
                    sx={{
                        color: "primary.main",
                        mr: 0.5,
                        mb: 0.5,
                        fontSize: 32,
                    }}
                />

                <Typography
                    variant="h6"
                    sx={{
                        color: "primary.main",
                        fontStyle: "italic",
                    }}
                >
                    JanSamadhaan
                </Typography>

                <Box
                    sx={{
                        ml: "auto",
                    }}
                >
                    <IconButton>
                        <AccountCircle
                            fontSize="large"
                            sx={{
                                color: "primary.main",
                            }}
                        />
                    </IconButton>

                    <IconButton
                        sx={{
                            display: {
                                xs: "inline-flex",
                                sm: "none",
                            },
                        }}
                        onClick={() => setMenuOpen(true)}
                    >
                        <MenuIcon
                            sx={{
                                color: "primary.main",
                            }}
                        />
                    </IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    );
}

export default Header;
