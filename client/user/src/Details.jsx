import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Toolbar,
    Typography,
    Button,
    Card,
    CardMedia,
    Grid,
    Paper,
} from "@mui/material";
import {
    Timeline,
    TimelineItem,
    TimelineSeparator,
    TimelineConnector,
    TimelineContent,
    TimelineDot,
    TimelineOppositeContent,
} from "@mui/lab";

import { ULB_OPTIONS, DEPARTMENT_OPTIONS } from "./options";

const api = import.meta.env.VITE_API_URL;

function Details({ currentIssue, setLoading }) {
    const navigate = useNavigate();

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Sample timeline data
    const timelineData = [
        { date: "2025-01-10", event: "User created issue", type: "old" },
        { date: "2025-01-12", event: "Department acknowledged", type: "old" },
        {
            date: "2025-01-15",
            event: "Response given by authority",
            type: "new",
        },
        { date: "2025-01-18", event: "User provided feedback", type: "new" },
    ];

    if (!currentIssue?.title) {
        return (
            <Box sx={{ p: 3 }}>
                <Typography variant="h6">No issue selected</Typography>
                <Button onClick={() => navigate(-1)}>Go Back</Button>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                width: "100%",
                p: 2,
                minHeight: { xs: "auto", md: "100vh" },
                height: { xs: "auto", md: "100vh" },
                display: "flex",
                flexDirection: "column",
                background:
                    "linear-gradient(to bottom right, #fdfff1, #f2baff)",
                backgroundAttachment: "fixed",
            }}
        >
            <Toolbar />

            <Box
                sx={{
                    p: 2,
                    height: "calc(100% - 112px)",
                    display: "flex",
                    flexWrap: "wrap",
                    overflowY: "auto",
                    gap: 2,
                }}
            >
                {currentIssue.title && (
                    <Paper
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            background: "rgba(255, 255, 255, 0.3)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                            flex: "1 1 200px",
                        }}
                    >
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 600,
                                mb: 1,
                                color: "text.secondary",
                            }}
                        >
                            Title
                        </Typography>
                        <Typography variant="body1">
                            {currentIssue.title}
                        </Typography>
                    </Paper>
                )}

                {currentIssue.description && (
                    <Paper
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            background: "rgba(255, 255, 255, 0.3)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                            flex: "1 1 200px",
                        }}
                    >
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 600,
                                mb: 1,
                                color: "text.secondary",
                            }}
                        >
                            Description
                        </Typography>
                        <Typography variant="body1">
                            {currentIssue.description}
                        </Typography>
                    </Paper>
                )}

                {currentIssue.ulbID &&
                    currentIssue.departmentID &&
                    currentIssue.type && (
                        <Paper
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                background: "rgba(255, 255, 255, 0.3)",
                                backdropFilter: "blur(20px)",
                                boxShadow:
                                    "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                                flex: "1 1 200px",
                            }}
                        >
                            <Typography
                                variant="subtitle1"
                                sx={{
                                    fontWeight: 600,
                                    mb: 1,
                                    color: "text.secondary",
                                }}
                            >
                                Options
                            </Typography>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                component="div"
                            >
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    component="div"
                                >
                                    <Box
                                        component="span"
                                        sx={{
                                            fontWeight: 600,
                                            color: "#000",
                                        }}
                                    >
                                        Issue Type:
                                    </Box>
                                    <Box
                                        component="span"
                                        sx={{
                                            ml: 0.6,
                                            fontWeight: 400,
                                        }}
                                    >
                                        {currentIssue.type}
                                    </Box>
                                </Typography>
                                <Box
                                    component="span"
                                    sx={{
                                        fontWeight: 600,
                                        color: "#000",
                                    }}
                                >
                                    Department:
                                </Box>
                                <Box
                                    component="span"
                                    sx={{
                                        ml: 0.6,
                                        fontWeight: 400,
                                    }}
                                >
                                    {
                                        DEPARTMENT_OPTIONS[
                                            currentIssue.departmentID
                                        ]
                                    }
                                </Box>
                            </Typography>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                component="div"
                            >
                                <Box
                                    component="span"
                                    sx={{
                                        fontWeight: 600,
                                        color: "#000",
                                    }}
                                >
                                    ULB:
                                </Box>
                                <Box
                                    component="span"
                                    sx={{
                                        ml: 0.6,
                                        fontWeight: 400,
                                    }}
                                >
                                    {ULB_OPTIONS[currentIssue.ulbID]}
                                </Box>
                            </Typography>
                        </Paper>
                    )}

                {currentIssue.location && currentIssue.issueDate && (
                    <Paper
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            background: "rgba(255, 255, 255, 0.3)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                            flex: "1 1 200px",
                        }}
                    >
                        {" "}
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 600,
                                mb: 1,
                                color: "text.secondary",
                            }}
                        >
                            Details
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            component="div"
                        >
                            <Box
                                component="span"
                                sx={{
                                    fontWeight: 600,
                                    color: "#000",
                                }}
                            >
                                Location:
                            </Box>
                            <Box
                                component="span"
                                sx={{
                                    ml: 0.6,
                                    fontWeight: 400,
                                }}
                            >
                                {currentIssue.location.city},{" "}
                                {currentIssue.location.state}{" "}
                                {`(${currentIssue.location.coordinates})`}
                            </Box>
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            component="div"
                        >
                            <Box
                                component="span"
                                sx={{
                                    fontWeight: 600,
                                    color: "#000",
                                }}
                            >
                                Postal Code:
                            </Box>
                            <Box
                                component="span"
                                sx={{
                                    ml: 0.6,
                                    fontWeight: 400,
                                }}
                            >
                                {currentIssue.location.postalCode}
                            </Box>
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            component="div"
                        >
                            <Box
                                component="span"
                                sx={{
                                    fontWeight: 600,
                                    color: "#000",
                                }}
                            >
                                Date:
                            </Box>
                            <Box
                                component="span"
                                sx={{
                                    ml: 0.6,
                                    fontWeight: 400,
                                }}
                            >
                                {formatDate(currentIssue.issueDate)}
                            </Box>
                        </Typography>
                    </Paper>
                )}

                {currentIssue.photos?.length > 0 && (
                    <Paper
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            background: "rgba(255, 255, 255, 0.3)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                            flex: "1 1 100%",
                        }}
                    >
                        {" "}
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 600,
                                mb: 2,
                                color: "text.secondary",
                            }}
                        >
                            Images
                        </Typography>
                        <Grid container spacing={2}>
                            {currentIssue.photos.map((imgUrl, i) => (
                                <Grid key={i}>
                                    <Card
                                        sx={{
                                            borderRadius: 2,
                                            overflow: "hidden",
                                            boxShadow: 1,
                                            transition: "transform 0.2s",
                                            "&:hover": {
                                                transform: "scale(1.03)",
                                            },
                                        }}
                                    >
                                        <CardMedia
                                            component="img"
                                            height="180"
                                            image={imgUrl}
                                            alt={`Preview ${i + 1}`}
                                            sx={{ objectFit: "cover" }}
                                        />
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Paper>
                )}

                {currentIssue.status && (
                    <Paper
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            background: "rgba(255, 255, 255, 0.3)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                            flex: "1 1 100%",
                        }}
                    >
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 600,
                                mb: 1,
                                color: "text.secondary",
                            }}
                        >
                            Status
                        </Typography>
                        <Typography variant="body1">
                            {currentIssue.status.toUpperCase()}
                        </Typography>
                    </Paper>
                )}

                {currentIssue.feedback && (
                    <Paper
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            background: "rgba(255, 255, 255, 0.3)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                            flex: "1 1 100%",
                        }}
                    >
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 600,
                                mb: 1,
                                color: "text.secondary",
                            }}
                        >
                            Feedback
                        </Typography>
                        <Typography variant="body1">
                            {currentIssue.feedback}
                        </Typography>
                    </Paper>
                )}

                <Paper
                    sx={{
                        p: 3,
                        borderRadius: 3,
                        background: "rgba(255, 255, 255, 0.3)",
                        backdropFilter: "blur(20px)",
                        boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                        flex: "1 1 100%",
                    }}
                >
                    <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 600, mb: 2, color: "text.secondary" }}
                    >
                        Progress Timeline
                    </Typography>

                    <Timeline position="alternate">
                        {timelineData.map((item, index) => (
                            <TimelineItem key={index}>
                                <TimelineOppositeContent color="text.secondary">
                                    {formatDate(item.date)}
                                </TimelineOppositeContent>
                                <TimelineSeparator>
                                    <TimelineDot
                                        sx={{
                                            backgroundColor:
                                                item.type === "new"
                                                    ? "#4caf50"
                                                    : "#90a4ae",
                                        }}
                                    />
                                    {index < timelineData.length - 1 && (
                                        <TimelineConnector />
                                    )}
                                </TimelineSeparator>
                                <TimelineContent>
                                    <Typography
                                        sx={{
                                            fontWeight:
                                                item.type === "new" ? 600 : 400,
                                            color:
                                                item.type === "new"
                                                    ? "#000"
                                                    : "text.secondary",
                                        }}
                                    >
                                        {item.event}
                                    </Typography>
                                </TimelineContent>
                            </TimelineItem>
                        ))}
                    </Timeline>
                </Paper>
            </Box>

            <Box sx={{ height: { xs: 56 } }}></Box>
        </Box>
    );
}

export default Details;
