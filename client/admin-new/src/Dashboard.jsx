import { Box, Typography, Button, Card, CardContent } from "@mui/material";
import { blue, green, deepOrange, purple } from "@mui/material/colors";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100%",
                display: "grid",
                gridTemplateColumns: {
                    xs: "repeat(auto-fit, minmax(250px, 1fr))",
                    sm: "repeat(auto-fit, minmax(300px, 1fr))",
                },
                gap: 3,
                p: 4,
                boxSizing: "border-box",
            }}
        >
            <Card
                variant="outlined"
                sx={{
                    borderRadius: 5,
                    borderColor: "rgba(0,0,0,0.12)",
                    display: "flex",
                    flexDirection: "column",
                    p: 2,
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                    },
                }}
            >
                <CardContent sx={{ flex: 1, p: 2 }}>
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        gutterBottom
                        color={blue[700]}
                    >
                        Pending Issues
                    </Typography>
                    <Typography
                        variant="h3"
                        fontWeight="bold"
                        color={blue[700]}
                        gutterBottom
                    >
                        12
                    </Typography>

                    <Box
                        sx={{
                            flex: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                            mt: 2,
                        }}
                    >
                        <Typography variant="body1" color="text.secondary">
                            These issues are currently open and awaiting
                            resolution.
                        </Typography>
                    </Box>
                </CardContent>
                <Box sx={{ p: 2, textAlign: "right" }}>
                    <Button
                        variant="contained"
                        onClick={() => navigate("/issues")}
                        sx={{
                            borderRadius: 5,
                            textTransform: "none",
                            background: blue[700],
                            boxShadow: 0,
                        }}
                    >
                        Go to Issues
                    </Button>
                </Box>
            </Card>

            <Card
                variant="outlined"
                sx={{
                    borderRadius: 5,
                    borderColor: "rgba(0,0,0,0.12)",
                    display: "flex",
                    flexDirection: "column",
                    p: 2,
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                    },
                }}
            >
                <CardContent sx={{ flex: 1, p: 2 }}>
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        gutterBottom
                        color={green[700]}
                    >
                        Issues Solved
                    </Typography>
                    <Typography
                        variant="h3"
                        fontWeight="bold"
                        color={green[700]}
                        gutterBottom
                    >
                        47
                    </Typography>

                    <Box
                        sx={{
                            flex: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                            mt: 2,
                        }}
                    >
                        <Typography variant="body1" color="text.secondary">
                            Total number of issues resolved successfully to
                            date.
                        </Typography>
                    </Box>
                </CardContent>
                <Box sx={{ p: 2, textAlign: "right" }}>
                    <Button
                        variant="contained"
                        onClick={() => navigate("/analytics")}
                        sx={{
                            borderRadius: 5,
                            textTransform: "none",
                            background: green[700],
                            boxShadow: 0,
                        }}
                    >
                        Go to Analytics
                    </Button>
                </Box>
            </Card>

            <Card
                variant="outlined"
                sx={{
                    borderRadius: 5,
                    borderColor: "rgba(0,0,0,0.12)",
                    display: "flex",
                    flexDirection: "column",
                    p: 2,
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                    },
                }}
            >
                <CardContent sx={{ flex: 1, p: 2 }}>
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        gutterBottom
                        color={deepOrange[700]}
                    >
                        Insights Summary
                    </Typography>

                    <Box
                        sx={{
                            flex: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            mt: 2,
                        }}
                    >
                        <Box
                            component="ul"
                            sx={{
                                listStyle: "none",
                                m: 0,
                                p: 0,
                                textAlign: "center",
                                "& li": { mb: 1, fontSize: "0.95rem" },
                            }}
                        >
                            <li>Water-related issues decreased this month</li>
                            <li>Road maintenance reports increased</li>
                            <li>Resolution speed improved by 12%</li>
                        </Box>
                    </Box>
                </CardContent>
                <Box sx={{ p: 2, textAlign: "right" }}>
                    <Button
                        variant="contained"
                        onClick={() => navigate("/insights")}
                        sx={{
                            borderRadius: 5,
                            textTransform: "none",
                            background: deepOrange[700],
                            boxShadow: 0,
                        }}
                    >
                        Go to Insights
                    </Button>
                </Box>
            </Card>

            <Card
                variant="outlined"
                sx={{
                    borderRadius: 5,
                    borderColor: "rgba(0,0,0,0.12)",
                    display: "flex",
                    flexDirection: "column",
                    p: 2,
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                    },
                }}
            >
                <CardContent sx={{ flex: 1, p: 2 }}>
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        gutterBottom
                        color={purple[700]}
                    >
                        Latest Notifications
                    </Typography>

                    <Box
                        sx={{
                            flex: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            mt: 2,
                        }}
                    >
                        <Box
                            component="ul"
                            sx={{
                                listStyle: "none",
                                m: 0,
                                p: 0,
                                textAlign: "center",
                                "& li": { mb: 1, fontSize: "0.95rem" },
                            }}
                        >
                            <li>System update scheduled for tomorrow</li>
                            <li>3 new issues assigned to your team</li>
                            <li>Analytics report is now available</li>
                        </Box>
                    </Box>
                </CardContent>
                <Box sx={{ p: 2, textAlign: "right" }}>
                    <Button
                        variant="contained"
                        onClick={() => navigate("/notifications")}
                        sx={{
                            borderRadius: 5,
                            textTransform: "none",
                            background: purple[700],
                            boxShadow: 0,
                        }}
                    >
                        Go to Notifications
                    </Button>
                </Box>
            </Card>
        </Box>
    );
}

export default Dashboard;
