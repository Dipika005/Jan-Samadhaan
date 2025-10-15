import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import {
    Box,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Avatar,
    Typography,
    Divider,
    Button,
    Toolbar,
} from "@mui/material";

import AssignmentIcon from "@mui/icons-material/Assignment";

import axios from "axios";
import Swal from "sweetalert2";

import { ULB_OPTIONS, DEPARTMENT_OPTIONS } from "./options";

const api = import.meta.env.VITE_API_URL;

function History({ user, setLoading, setCurrentIssue }) {
    const navigate = useNavigate();

    const [issues, setIssues] = useState([]);

    useEffect(() => {
        (async () => {
            setLoading(true);

            try {
                const response = await axios.get(`${api}/get-user-issues/`, {
                    headers: { "x-user-id": user.id },
                });

                console.log(response.data.issues);

                setIssues(response.data.issues || []);
            } catch (error) {
                Swal.fire({
                    toast: true,
                    position: "top-end",
                    icon: "error",
                    title: `Error fetching issues: ${
                        error.response?.data?.message || error.message
                    }`,
                    showConfirmButton: false,
                    timer: 5000,
                    timerProgressBar: true,
                });

                console.error(
                    "Error fetching issues:",
                    error.response?.data || error
                );
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const getStatusColor = (status) => {
        const s = (status || "").toString().toUpperCase();
        if (s === "OPEN") return "#d32f2f";
        if (s === "ACKNOWLEDGED") return "#fbc02d";
        if (s === "RESOLVED") return "#2e7d32";
        return "inherit";
    };

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";

        return new Date(dateString).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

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
                {issues.length === 0 ? (
                    <ListItem>
                        <ListItemText
                            primary={
                                <Typography
                                    variant="body1"
                                    color="text.secondary"
                                    sx={{ textAlign: "center", width: "100%" }}
                                >
                                    You don't have any issues currently
                                </Typography>
                            }
                        />
                    </ListItem>
                ) : (
                    issues.map((issue, index) => (
                        <Box key={issue.id ?? index}>
                            <ListItem
                                alignItems="flex-start"
                                sx={{
                                    display: "flex",
                                    flexDirection: { xs: "column", sm: "row" },
                                    justifyContent: "space-between",
                                    alignItems: { xs: "stretch", sm: "center" },
                                    gap: 2,
                                }}
                            >
                                <Box sx={{ display: "flex", flex: 1 }}>
                                    <ListItemAvatar>
                                        <Avatar
                                            sx={{ bgcolor: "primary.main" }}
                                        >
                                            <AssignmentIcon />
                                        </Avatar>
                                    </ListItemAvatar>

                                    <ListItemText
                                        primary={
                                            <Box>
                                                <Typography
                                                    variant="h6"
                                                    component="div"
                                                    gutterBottom
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    {issue.title}
                                                </Typography>

                                                {issue.description && (
                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                        component="div"
                                                        sx={{ mb: 1 }}
                                                    >
                                                        {issue.description}
                                                    </Typography>
                                                )}
                                            </Box>
                                        }
                                        secondary={
                                            <Box
                                                sx={{
                                                    mt: 0.5,
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: 0.4,
                                                }}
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
                                                        Type:
                                                    </Box>
                                                    <Box
                                                        component="span"
                                                        sx={{
                                                            ml: 0.6,
                                                            fontWeight: 400,
                                                        }}
                                                    >
                                                        {issue.type ??
                                                            "Unknown"}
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
                                                        Department:
                                                    </Box>
                                                    <Box
                                                        component="span"
                                                        sx={{
                                                            ml: 0.6,
                                                            fontWeight: 400,
                                                        }}
                                                    >
                                                        {DEPARTMENT_OPTIONS?.[
                                                            issue.departmentID
                                                        ] ?? "Unknown"}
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
                                                        {ULB_OPTIONS?.[
                                                            issue.ulbID
                                                        ] ?? "Unknown"}
                                                    </Box>
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    component="div"
                                                >
                                                    <Box
                                                        component="span"
                                                        sx={{
                                                            fontWeight: 600,
                                                            color: "#000",
                                                        }}
                                                    >
                                                        Status:
                                                    </Box>
                                                    <Box
                                                        component="span"
                                                        sx={{
                                                            ml: 0.6,
                                                            color: getStatusColor(
                                                                issue.status
                                                            ),
                                                            fontWeight: 400,
                                                        }}
                                                    >
                                                        {issue.status ?? "N/A"}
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
                                                        Location:
                                                    </Box>
                                                    <Box
                                                        component="span"
                                                        sx={{
                                                            ml: 0.6,
                                                            fontWeight: 400,
                                                        }}
                                                    >
                                                        {issue.location.city},{" "}
                                                        {issue.location.state}{" "}
                                                        {`(${issue.location.coordinates})`}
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
                                                        {
                                                            issue.location
                                                                .postalCode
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
                                                        Date:
                                                    </Box>
                                                    <Box
                                                        component="span"
                                                        sx={{
                                                            ml: 0.6,
                                                            fontWeight: 400,
                                                        }}
                                                    >
                                                        {formatDate(
                                                            issue.issueDate
                                                        )}
                                                    </Box>
                                                </Typography>
                                            </Box>
                                        }
                                        secondaryTypographyProps={{
                                            component: "div",
                                        }}
                                    />
                                </Box>

                                <Box
                                    sx={{
                                        mt: "auto",
                                        mb: 1,
                                        display: "flex",
                                        justifyContent: "flex-end",
                                    }}
                                >
                                    <Button
                                        variant="contained"
                                        sx={{
                                            alignSelf: {
                                                xs: "flex-start",
                                                sm: "center",
                                            },
                                        }}
                                        onClick={() => {
                                            setCurrentIssue(issue);
                                            navigate("/details");
                                        }}
                                    >
                                        Show details
                                    </Button>
                                </Box>
                            </ListItem>

                            {index < issues.length - 1 && (
                                <Divider component="li" />
                            )}
                        </Box>
                    ))
                )}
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

export default History;
