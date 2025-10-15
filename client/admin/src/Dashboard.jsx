import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import {
    Box,
    TextField,
    MenuItem,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Avatar,
    Typography,
    Divider,
    Button,
    IconButton,
    Toolbar,
    BottomNavigation,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AssignmentIcon from "@mui/icons-material/Assignment";

import axios from "axios";

import { ULB_OPTIONS, DEPARTMENT_OPTIONS } from "./options";

const api = import.meta.env.VITE_API_URL;

function Dashboard({
    accountDepartment,
    accountUlb,
    setCurrentIssue,
    setLoading,
}) {
    const navigate = useNavigate();

    const [issues, setIssues] = useState([]);

    const [filters, setFilters] = useState({
        search: "",
        issueType: "",
        severity: "",
        dateFrom: "",
        dateTo: "",
        state: "",
        city: "",
        postalCode: "",
        weightage: "",
        status: "",
    });

    const handleFilterChange = (field, value) =>
        setFilters((prev) => ({ ...prev, [field]: value }));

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

    useEffect(() => {
        if (!accountDepartment || !accountUlb) {
            return;
        }

        setLoading(true);

        (async () => {
            try {
                const response = await axios.get(
                    `${api}/get-department-issues/`,
                    {
                        headers: {
                            "x-ulb-id": accountUlb,
                            "x-department-id": accountDepartment,
                        },
                    }
                );

                setIssues(response.data.issues);

                console.log(response.data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100vh",
                height: {
                    sx: "auto",
                    md: "100vh",
                },
                p: 2,
                background:
                    "linear-gradient(to bottom right, #fdfff1, #c8fcef)",
                backgroundAttachment: "fixed",
            }}
        >
            <Toolbar />

            <Box
                sx={{
                    display: "flex",
                    flexDirection: {
                        xs: "column",
                        md: "row",
                    },
                    width: "100%",
                    height: {
                        sm: "auto",
                        md: "90%",
                    },
                    gap: 2,
                }}
            >
                <Box
                    sx={{
                        width: { xs: "100%", md: "35%" },
                        p: 3,
                        top: 0,
                        height: "calc(100% - 56px)",
                        overflowY: "auto",
                        background: "rgba(255, 255, 255, 0.3)",
                        backdropFilter: "blur(20px)",
                        boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                        borderRadius: 3,
                    }}
                >
                    <Typography
                        variant="h6"
                        sx={{
                            mb: 3,
                        }}
                    >
                        Issues for {DEPARTMENT_OPTIONS[accountDepartment]} (
                        {accountUlb})
                    </Typography>

                    <Box sx={{ mb: 2 }}>
                        <TextField
                            label="Search"
                            fullWidth
                            size="small"
                            value={filters.search}
                            onChange={(e) =>
                                handleFilterChange("search", e.target.value)
                            }
                        />
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            gap: 2,
                            mb: 2,
                            flexWrap: "wrap",
                        }}
                    >
                        <Box sx={{ flex: 1, minWidth: 200 }}>
                            <TextField
                                label="Issue Type"
                                select
                                fullWidth
                                size="small"
                                value={filters.issueType}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "issueType",
                                        e.target.value
                                    )
                                }
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="IT">IT</MenuItem>
                                <MenuItem value="Maintenance">
                                    Maintenance
                                </MenuItem>
                                <MenuItem value="Finance">Finance</MenuItem>
                            </TextField>
                        </Box>
                        <Box sx={{ flex: 1, minWidth: 200 }}>
                            <TextField
                                label="Severity"
                                select
                                fullWidth
                                size="small"
                                value={filters.severity}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "severity",
                                        e.target.value
                                    )
                                }
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="Low">Low</MenuItem>
                                <MenuItem value="Medium">Medium</MenuItem>
                                <MenuItem value="High">High</MenuItem>
                            </TextField>
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            gap: 2,
                            mb: 2,
                            flexWrap: "wrap",
                        }}
                    >
                        <Box sx={{ flex: 1, minWidth: 200 }}>
                            <TextField
                                label="From"
                                type="date"
                                fullWidth
                                size="small"
                                InputLabelProps={{ shrink: true }}
                                value={filters.dateFrom}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "dateFrom",
                                        e.target.value
                                    )
                                }
                            />
                        </Box>
                        <Box sx={{ flex: 1, minWidth: 200 }}>
                            <TextField
                                label="To"
                                type="date"
                                fullWidth
                                size="small"
                                InputLabelProps={{ shrink: true }}
                                value={filters.dateTo}
                                onChange={(e) =>
                                    handleFilterChange("dateTo", e.target.value)
                                }
                            />
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            gap: 2,
                            mb: 2,
                            flexWrap: "wrap",
                        }}
                    >
                        <Box sx={{ flex: 1, minWidth: 200 }}>
                            <TextField
                                label="State"
                                fullWidth
                                size="small"
                                value={filters.state}
                                onChange={(e) =>
                                    handleFilterChange("state", e.target.value)
                                }
                            />
                        </Box>
                        <Box sx={{ flex: 1, minWidth: 200 }}>
                            <TextField
                                label="City"
                                fullWidth
                                size="small"
                                value={filters.city}
                                onChange={(e) =>
                                    handleFilterChange("city", e.target.value)
                                }
                            />
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            gap: 2,
                            mb: 2,
                            flexWrap: "wrap",
                        }}
                    >
                        <Box sx={{ flex: 1, minWidth: 200 }}>
                            <TextField
                                label="Postal Code"
                                fullWidth
                                size="small"
                                value={filters.postalCode}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "postalCode",
                                        e.target.value
                                    )
                                }
                            />
                        </Box>
                        <Box sx={{ flex: 1, minWidth: 200 }}>
                            <TextField
                                label="Weightage"
                                select
                                fullWidth
                                size="small"
                                value={filters.weightage}
                                onChange={(e) =>
                                    handleFilterChange(
                                        "weightage",
                                        e.target.value
                                    )
                                }
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="Low">Low</MenuItem>
                                <MenuItem value="Medium">Medium</MenuItem>
                                <MenuItem value="High">High</MenuItem>
                            </TextField>
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            gap: 2,
                            mb: 2,
                            flexWrap: "wrap",
                        }}
                    >
                        <Box sx={{ flex: 1, minWidth: 200 }}>
                            <TextField
                                label="Status"
                                select
                                fullWidth
                                size="small"
                                value={filters.status}
                                onChange={(e) =>
                                    handleFilterChange("status", e.target.value)
                                }
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="Open">Open</MenuItem>
                                <MenuItem value="Acknowledged">
                                    Acknowledged
                                </MenuItem>
                                <MenuItem value="Resolved">Resolved</MenuItem>
                            </TextField>
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                        }}
                    >
                        <IconButton
                            sx={{
                                bgcolor: "primary.main",
                                color: "white",
                                width: 56,
                                height: 56,
                                boxShadow: 3,
                                "&:hover": {
                                    bgcolor: "primary.dark",
                                    boxShadow: 6,
                                    transform: "scale(1.05)",
                                },
                                transition: "all 0.2s ease-in-out",
                            }}
                        >
                            <SearchIcon />
                        </IconButton>
                    </Box>
                </Box>

                <Box
                    sx={{
                        width: { xs: "100%", md: "65%" },
                        overflowY: "auto",
                        height: "calc(100% - 56px)",
                    }}
                >
                    <List>
                        {issues.length === 0 ? (
                            <ListItem>
                                <ListItemText
                                    primary={
                                        <Typography
                                            variant="body1"
                                            color="text.secondary"
                                            sx={{
                                                textAlign: "center",
                                                width: "100%",
                                            }}
                                        >
                                            There are no issues currently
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
                                            flexDirection: {
                                                xs: "column",
                                                sm: "row",
                                            },
                                            justifyContent: "space-between",
                                            alignItems: {
                                                xs: "stretch",
                                                sm: "center",
                                            },
                                            gap: 2,
                                        }}
                                    >
                                        <Box sx={{ display: "flex", flex: 1 }}>
                                            <ListItemAvatar>
                                                <Avatar
                                                    sx={{
                                                        bgcolor: "primary.main",
                                                    }}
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
                                                            sx={{
                                                                fontWeight: 600,
                                                            }}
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
                                                                {
                                                                    issue.description
                                                                }
                                                            </Typography>
                                                        )}
                                                    </Box>
                                                }
                                                secondary={
                                                    <Box
                                                        sx={{
                                                            mt: 0.5,
                                                            display: "flex",
                                                            flexDirection:
                                                                "column",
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
                                                                    issue
                                                                        .departmentID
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
                                                                {issue.status ??
                                                                    "N/A"}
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
                                                                {
                                                                    issue
                                                                        .location
                                                                        .city
                                                                }
                                                                ,{" "}
                                                                {
                                                                    issue
                                                                        .location
                                                                        .state
                                                                }{" "}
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
                                                                    issue
                                                                        .location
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
                </Box>

                <Box
                    sx={{
                        height: {
                            xs: 20,
                        },
                    }}
                ></Box>
            </Box>
        </Box>
    );
}

export default Dashboard;
