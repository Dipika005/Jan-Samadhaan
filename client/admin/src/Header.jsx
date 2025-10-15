import { AppBar, Toolbar, Typography } from "@mui/material";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";

function Header() {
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
                        color: "#009973",
                        mr: 1,
                        fontSize: 32,
                    }}
                />

                <Typography variant="h6">JanSamadhaan</Typography>
            </Toolbar>
        </AppBar>
    );
}

export default Header;
