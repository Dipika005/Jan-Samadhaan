import { useState, useEffect } from "react";

import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";

import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./Header.jsx";
import Account from "./Account.jsx";
import Dashboard from "./Dashboard.jsx";
import Details from "./Details.jsx";
import Map from "./Map.jsx";
import Analytics from "./Analytics.jsx";
import BottomNav from "./BottomNav.jsx";
import Loader from "./Loader.jsx";

import "./App.css";

const theme = createTheme({
    palette: {
        primary: { main: "#009973" },
        secondary: { main: "#009973" },
    },
    typography: {
        fontFamily: "Roboto, sans-serif",
    },
    components: {
        MuiTabs: {
            styleOverrides: {
                indicator: { height: "4px", borderRadius: "2px" },
            },
        },
    },
});

function App() {
    const [loading, setLoading] = useState(false);

    const [accountUlb, setAccountUlb] = useState("");

    const [accountDepartment, setAccountDepartment] = useState("");

    const [currentIssue, setCurrentIssue] = useState({});

    useEffect(() => {}, []);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />

            <Header />

            <Routes>
                <Route
                    path="/account"
                    element={
                        <Account
                            setAccountUlb={setAccountUlb}
                            setAccountDepartment={setAccountDepartment}
                        />
                    }
                />

                <Route
                    path="/dashboard"
                    element={
                        <Dashboard
                            accountDepartment={accountDepartment}
                            accountUlb={accountUlb}
                            setCurrentIssue={setCurrentIssue}
                            setLoading={setLoading}
                        />
                    }
                />

                <Route
                    path="/details"
                    element={
                        <Details
                            currentIssue={currentIssue}
                            setCurrentIssue={setCurrentIssue}
                            setLoading={setLoading}
                        />
                    }
                />

                <Route
                    path="/map"
                    element={
                        <Map
                            accountDepartment={accountDepartment}
                            accountUlb={accountUlb}
                            setLoading={setLoading}
                        />
                    }
                />

                <Route path="/analytics" element={<Analytics />} />

                <Route path="/" element={<Navigate to="/account" replace />} />
            </Routes>

            <BottomNav />

            {loading && <Loader />}
        </ThemeProvider>
    );
}

export default App;
