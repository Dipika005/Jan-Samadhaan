import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import { ThemeProvider, CssBaseline, createTheme, Box } from "@mui/material";
import { indigo } from "@mui/material/colors";

import AppContext from "./AppContext";

import Header from "./Header";
import Menu from "./Menu";
import MobileMenu from "./MobileMenu.jsx";
import Account from "./Account.jsx";
import Dashboard from "./Dashboard.jsx";
import Issues from "./Issues.jsx";
import Map from "./Map.jsx";
import Analytics from "./Analytics.jsx";
import Insights from "./Insights.jsx";
import Notifications from "./Notifications.jsx";
import Settings from "./Settings.jsx";

import {
    AccountCircle,
    Dashboard as DashboardIcon,
    Map as MapIcon,
    BarChart,
    Settings as SettingsIcon,
    Insights as InsightsIcon,
    Description,
    Notifications as NotificationsIcon,
} from "@mui/icons-material";

import "./App.css";

const theme = createTheme({
    palette: {
        primary: { main: indigo[600] },
        secondary: { main: indigo[500] },
    },
    typography: {
        fontFamily: "Roboto, Arial",
    },
});

function App() {
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);

    const menuItems = [
        {
            text: "Account",
            icon: <AccountCircle />,
            onClick: () => navigate("/account"),
        },
        {
            text: "Dashboard",
            icon: <DashboardIcon />,
            onClick: () => navigate("/dashboard"),
        },
        {
            text: "Issues",
            icon: <Description />,
            onClick: () => navigate("/issues"),
        },
        {
            text: "Map",
            icon: <MapIcon />,
            onClick: () => navigate("/map"),
        },
        {
            text: "Analytics",
            icon: <BarChart />,
            onClick: () => navigate("/analytics"),
        },
        {
            text: "Insights",
            icon: <InsightsIcon />,
            onClick: () => navigate("/insights"),
        },
        {
            text: "Notifications",
            icon: <NotificationsIcon />,
            onClick: () => navigate("/notifications"),
        },
        {
            text: "Settings",
            icon: <SettingsIcon />,
            onClick: () => navigate("/settings"),
        },
    ];

    const props = { menuOpen, setMenuOpen, menuItems };

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />

            <AppContext.Provider value={props}>
                <Box
                    sx={{
                        position: "fixed",
                        top: "0",
                        left: "0",
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexDirection: "column",
                    }}
                >
                    <Header />

                    <MobileMenu />

                    <Box
                        sx={{
                            width: "100%",
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexDirection: "row",
                            overflow: "auto",
                        }}
                    >
                        <Menu />

                        <Box
                            sx={{
                                width: "100%",
                                height: "100%",
                                overflow: "auto",
                            }}
                        >
                            <Routes>
                                <Route
                                    path="/"
                                    element={<Navigate to="/account" replace />}
                                />

                                <Route path="/account" element={<Account />} />

                                <Route
                                    path="/dashboard"
                                    element={<Dashboard />}
                                />

                                <Route path="/issues" element={<Issues />} />

                                <Route path="/map" element={<Map />} />

                                <Route
                                    path="/analytics"
                                    element={<Analytics />}
                                />

                                <Route
                                    path="/insights"
                                    element={<Insights />}
                                />

                                <Route
                                    path="/notifications"
                                    element={<Notifications />}
                                />

                                <Route
                                    path="/settings"
                                    element={<Settings />}
                                />
                            </Routes>
                        </Box>
                    </Box>
                </Box>
            </AppContext.Provider>
        </ThemeProvider>
    );
}

export default App;
