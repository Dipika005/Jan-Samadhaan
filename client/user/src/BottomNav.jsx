import { useState } from "react";
import { BottomNavigation, BottomNavigationAction } from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import HistoryIcon from "@mui/icons-material/History";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useNavigate, useLocation } from "react-router-dom";

function BottomNav() {
    const navigate = useNavigate();
    const location = useLocation();

    const paths = ["/create-issue", "/history", "/notifications"];
    const currentIndex = paths.indexOf(location.pathname);

    const value = currentIndex === -1 ? null : currentIndex;

    return (
        <BottomNavigation
            value={value === -1 ? 0 : value}
            onChange={(event, newValue) => {
                navigate(paths[newValue]);
            }}
            showLabels
            sx={{
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 1300,
                background: "rgba(255, 255, 255, 0.3)",
                backdropFilter: "blur(20px)",
                boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
            }}
        >
            <BottomNavigationAction label="Create" icon={<AddCircleIcon />} />
            <BottomNavigationAction label="History" icon={<HistoryIcon />} />
            <BottomNavigationAction
                label="Notifications"
                icon={<NotificationsIcon />}
            />
        </BottomNavigation>
    );
}

export default BottomNav;
