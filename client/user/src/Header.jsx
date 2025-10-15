import { AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import SettingsIcon from "@mui/icons-material/Settings";
import { useNavigate } from "react-router-dom";

function Header() {
    const navigate = useNavigate();

    return (
        <AppBar
            sx={{
                background: "rgba(255, 255, 255, 0.3)",
                backdropFilter: "blur(20px)",
                boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                color: "inherit",
            }}
        >
            <Toolbar>
                <SupervisorAccountIcon
                    sx={{
                        color: "#9a00bd",
                        mr: 1,
                        fontSize: 32,
                    }}
                />
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    JanSamadhaan
                </Typography>

                <IconButton
                    edge="end"
                    color="inherit"
                    onClick={() => navigate("/settings")}
                    sx={{
                        color: "#9a00bd",
                    }}
                >
                    <SettingsIcon />
                </IconButton>
            </Toolbar>
        </AppBar>
    );
}

export default Header;
