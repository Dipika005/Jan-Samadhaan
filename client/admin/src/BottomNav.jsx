import { BottomNavigation, BottomNavigationAction } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import DashboardIcon from "@mui/icons-material/Dashboard";
import MapIcon from "@mui/icons-material/Map";
import HistoryIcon from "@mui/icons-material/History";
import { useNavigate, useLocation } from "react-router-dom";

function BottomNav() {
    const navigate = useNavigate();
    const location = useLocation();

    const paths = ["/account", "/dashboard", "/map", "/analytics"];
    const currentIndex = paths.indexOf(location.pathname);

    const value = currentIndex === -1 ? null : currentIndex;

    return (
        <BottomNavigation
            value={value}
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
            <BottomNavigationAction
                label="Account"
                icon={<AccountCircleIcon />}
            />
            <BottomNavigationAction
                label="Dashboard"
                icon={<DashboardIcon />}
            />
            <BottomNavigationAction label="Map" icon={<MapIcon />} />
            <BottomNavigationAction label="Analytics" icon={<HistoryIcon />} />
        </BottomNavigation>
    );
}

export default BottomNav;
