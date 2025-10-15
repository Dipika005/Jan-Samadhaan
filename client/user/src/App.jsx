import { useState, useEffect } from "react";

import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";

import {
    Routes,
    Route,
    Navigate,
    useLocation,
    useNavigate,
} from "react-router-dom";

import { Client, Storage } from "appwrite";

import Header from "./Header.jsx";
import Login from "./Login.jsx";
import EditProfile from "./EditProfile.jsx";
import Settings from "./Settings.jsx";
import CreateIssue from "./CreateIssue.jsx";
import BottomNav from "./BottomNav.jsx";
import History from "./History.jsx";
import Notifications from "./Notifications.jsx";
import Details from "./Details.jsx";
import Loader from "./Loader.jsx";

import Swal from "sweetalert2";

import "./App.css";

const theme = createTheme({
    palette: {
        primary: { main: "#9a00bd" },
        secondary: { main: "#ff198c" },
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

const endpointUrl = import.meta.env.VITE_APPWRITE_ENDPOINT_URL;

const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID;

const client = new Client().setEndpoint(endpointUrl).setProject(projectId);

const storage = new Storage(client);

function App() {
    const navigate = useNavigate();

    const pathLocation = useLocation();

    const [loading, setLoading] = useState(false);

    const [location, setLocation] = useState("");

    const [currentIssue, setCurrentIssue] = useState({});

    const [user, setUser] = useState("NOTFOUND");

    function parseCityState(address, latitude, longitude) {
        const city =
            address.city || address.town || address.village || "Unknown city";

        const state = address.state || "Unknown state";

        const coordinates = `${latitude}, ${longitude}`;

        const postalCode = address.postcode;

        return { city, state, coordinates, postalCode };
    }

    const accessLocation = () => {
        setLoading(false);

        Swal.fire({
            icon: "warning",
            title: "Location Required",
            text: "This application requires location access to function accurately. Please grant the permission or reload the page if already allowed.",
            showConfirmButton: false,
            allowOutsideClick: false,
            allowEscapeKey: false,
            timerProgressBar: true,
        });
    };

    const checkLocationPermission = async (error) => {
        const status = await navigator.permissions.query({
            name: "geolocation",
        });

        if (status.state === "granted" && error.code === 1) {
            return;
        }

        console.log(error);

        status.onchange = () => {
            window.location.reload();
        };

        accessLocation();
    };

    const getLocationAddress = async (position) => {
        try {
            const { latitude, longitude } = position.coords;

            const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
            );

            const data = await res.json();

            setLocation(parseCityState(data.address, latitude, longitude));
        } catch (error) {
            console.log(error);

            accessLocation();
        } finally {
            setLoading(false);
        }
    };

    const getLiveLocation = () => {
        setLoading(true);

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                getLocationAddress,
                checkLocationPermission,
                {
                    enableHighAccuracy: true,
                    timeout: 15000,
                    maximumAge: 0,
                }
            );
        } else {
            accessLocation();
        }
    };

    useEffect(() => {
        if (user === "NOTFOUND" && pathLocation.pathname !== "/login") {
            navigate("/login");
        }

        if (
            user !== "NOTFOUND" &&
            user.newUser &&
            pathLocation.pathname !== "/edit-profile"
        ) {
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
        }
    }, [pathLocation, user]);

    useEffect(() => {
        getLiveLocation();
    }, [navigator]);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />

            <Header />

            <Routes>
                <Route path="/login" element={<Login setUser={setUser} />} />

                <Route
                    path="/edit-profile"
                    element={
                        <EditProfile
                            user={user}
                            setUser={setUser}
                            setLoading={setLoading}
                        />
                    }
                />

                <Route
                    path="/settings"
                    element={<Settings setUser={setUser} />}
                />

                <Route
                    path="/create-issue"
                    element={
                        <CreateIssue
                            user={user}
                            setLoading={setLoading}
                            location={location}
                            storage={storage}
                        />
                    }
                />

                <Route
                    path="/history"
                    element={
                        <History
                            user={user}
                            setLoading={setLoading}
                            setCurrentIssue={setCurrentIssue}
                        />
                    }
                />

                <Route path="/notifications" element={<Notifications />} />

                <Route
                    path="/"
                    element={<Navigate to="/create-issue" replace />}
                />

                <Route
                    path="/details"
                    element={<Details currentIssue={currentIssue} />}
                />
            </Routes>

            {!["/login", "/edit-profile"].includes(pathLocation.pathname) && (
                <BottomNav />
            )}

            {loading && <Loader />}
        </ThemeProvider>
    );
}

export default App;
