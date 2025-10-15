import {
    Box,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Divider,
} from "@mui/material";
import {
    Settings as SettingsIcon,
    Security,
    Notifications as NotificationsIcon,
} from "@mui/icons-material";

const sampleSettings = [
    { text: "Account Settings", icon: <SettingsIcon /> },
    { text: "Security & Privacy", icon: <Security /> },
    { text: "Notification Preferences", icon: <NotificationsIcon /> },
];

function Settings() {
    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100%",
                p: 3,
                boxSizing: "border-box",
            }}
        >
            <Typography variant="h6" gutterBottom color="primary.main">
                Settings
            </Typography>

            <Divider />

            <List>
                {sampleSettings.map((item, idx) => (
                    <ListItemButton
                        key={idx}
                        sx={{
                            mb: 1,
                            borderRadius: 2,
                        }}
                        onClick={() => alert(`Clicked: ${item.text}`)}
                    >
                        <ListItemIcon sx={{ color: "primary.main" }}>
                            {item.icon}
                        </ListItemIcon>
                        <ListItemText primary={item.text} />
                    </ListItemButton>
                ))}
            </List>
        </Box>
    );
}

export default Settings;
