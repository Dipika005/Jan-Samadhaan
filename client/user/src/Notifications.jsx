import {
    Box,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Avatar,
    Divider,
    Toolbar,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

const sampleNotifications = [
    { id: 1, message: "Your IT issue has been updated.", time: "2 hours ago" },
    {
        id: 2,
        message: "Finance approved your reimbursement.",
        time: "1 day ago",
    },
    {
        id: 3,
        message: "Maintenance closed your AC request.",
        time: "3 days ago",
    },
];

function Notifications() {
    return (
        <Box
            sx={{
                mx: "auto",
                background:
                    "linear-gradient(to bottom right, #fdfff1, #f2baff)",
                backgroundAttachment: "fixed",
                minHeight: "100vh",
            }}
        >
            <Toolbar />

            <List>
                {sampleNotifications.map((note, index) => (
                    <Box key={note.id}>
                        <ListItem alignItems="flex-start">
                            <ListItemAvatar>
                                <Avatar sx={{ bgcolor: "primary.main" }}>
                                    <NotificationsIcon />
                                </Avatar>
                            </ListItemAvatar>
                            <ListItemText
                                primary={note.message}
                                secondary={note.time}
                            />
                        </ListItem>
                        {index < sampleNotifications.length - 1 && (
                            <Divider component="li" />
                        )}
                    </Box>
                ))}
            </List>

            <Box
                sx={{
                    height: {
                        xs: 56,
                    },
                }}
            ></Box>
        </Box>
    );
}

export default Notifications;
