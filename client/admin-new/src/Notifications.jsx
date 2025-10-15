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
    Notifications as NotificationsIcon,
    Info as InfoIcon,
} from "@mui/icons-material";

const sampleNotifications = [
    {
        text: "System update scheduled for tomorrow",
        icon: <NotificationsIcon />,
    },
    { text: "3 new issues assigned to your team", icon: <NotificationsIcon /> },
    { text: "Analytics report is now available", icon: <InfoIcon /> },
];

function Notifications() {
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
                Notifications
            </Typography>

            <Divider />

            <List>
                {sampleNotifications.map((item, idx) => (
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

export default Notifications;
