import { useState } from "react";
import {
    Box,
    TextField,
    MenuItem,
    IconButton,
    Typography,
    Button,
} from "@mui/material";
import { ExpandMore, ExpandLess, Search } from "@mui/icons-material";
import { indigo } from "@mui/material/colors";

const ISSUE_TYPES = ["All", "Electricity", "Water", "Road"];
const SEVERITY_OPTIONS = ["All", "Low", "Medium", "High"];
const STATE_OPTIONS = ["All", "State1", "State2"];
const CITY_OPTIONS = ["All", "City1", "City2"];
const STATUS_OPTIONS = ["All", "Open", "In Progress", "Closed"];
const WEIGHTAGE_OPTIONS = ["All", "Low", "Medium", "High"];

const sampleIssues = [
    {
        id: 0,
        title: "Stray Dogs",
        type: "Electricity",
        department: "Public Works",
        ulb: "City1",
        status: "OPEN",
        location: "Main Street",
        postalCode: "123456",
        date: "2025-09-22",
        image: "https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg",
    },
    {
        id: 1,
        title: "Broken Street Light",
        type: "Electricity",
        department: "Public Works",
        ulb: "City1",
        status: "OPEN",
        location: "Main Street",
        postalCode: "123456",
        date: "2025-09-22",
        image: "https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg",
    },
    {
        id: 2,
        title: "Water Leakage",
        type: "Water",
        department: "Water Dept",
        ulb: "City2",
        status: "ACKNOWLEDGED",
        location: "2nd Avenue",
        postalCode: "654321",
        date: "2025-09-20",
        image: "https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg",
    },
    {
        id: 3,
        title: "Pothole on Road",
        type: "Road",
        department: "Transport",
        ulb: "City1",
        status: "RESOLVED",
        location: "3rd Street",
        postalCode: "789012",
        date: "2025-09-18",
        image: "https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg",
    },
];

function Issues() {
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

    const getStatusColor = (status) => {
        switch (status) {
            case "OPEN":
                return "red";
            case "ACKNOWLEDGED":
                return "orange";
            case "RESOLVED":
                return "green";
            default:
                return "gray";
        }
    };

    const [expanded, setExpanded] = useState(false);

    const handleChange = (field) => (e) => {
        setFilters({ ...filters, [field]: e.target.value });
    };

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100%",
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexWrap: "wrap",
                    gap: 2,
                    p: 2,
                    boxSizing: "border-box",
                }}
            >
                <TextField
                    label="Search"
                    value={filters.search}
                    onChange={handleChange("search")}
                    size="small"
                    sx={{ flex: "100% 1 1" }}
                />

                {expanded && (
                    <>
                        <TextField
                            select
                            label="Issue Type"
                            size="small"
                            value={filters.issueType}
                            onChange={handleChange("issueType")}
                            sx={{ flex: "300px 1 1" }}
                        >
                            {ISSUE_TYPES.map((opt) => (
                                <MenuItem key={opt} value={opt}>
                                    {opt}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            select
                            label="Severity"
                            size="small"
                            value={filters.severity}
                            onChange={handleChange("severity")}
                            sx={{ flex: "300px 1 1" }}
                        >
                            {SEVERITY_OPTIONS.map((opt) => (
                                <MenuItem key={opt} value={opt}>
                                    {opt}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            type="date"
                            label="From"
                            size="small"
                            value={filters.dateFrom}
                            onChange={handleChange("dateFrom")}
                            InputLabelProps={{ shrink: true }}
                            sx={{ flex: "300px 1 1" }}
                        />

                        <TextField
                            type="date"
                            label="To"
                            size="small"
                            value={filters.dateTo}
                            onChange={handleChange("dateTo")}
                            InputLabelProps={{ shrink: true }}
                            sx={{ flex: "300px 1 1" }}
                        />

                        <TextField
                            select
                            label="State"
                            size="small"
                            value={filters.state}
                            onChange={handleChange("state")}
                            sx={{ flex: "300px 1 1" }}
                        >
                            {STATE_OPTIONS.map((opt) => (
                                <MenuItem key={opt} value={opt}>
                                    {opt}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            select
                            label="City"
                            size="small"
                            value={filters.city}
                            onChange={handleChange("city")}
                            sx={{ flex: "300px 1 1" }}
                        >
                            {CITY_OPTIONS.map((opt) => (
                                <MenuItem key={opt} value={opt}>
                                    {opt}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            label="Postal Code"
                            size="small"
                            value={filters.postalCode}
                            onChange={handleChange("postalCode")}
                            sx={{ flex: "300px 1 1" }}
                        />

                        <TextField
                            select
                            label="Weightage"
                            size="small"
                            value={filters.weightage}
                            onChange={handleChange("weightage")}
                            sx={{ flex: "300px 1 1" }}
                        >
                            {WEIGHTAGE_OPTIONS.map((opt) => (
                                <MenuItem key={opt} value={opt}>
                                    {opt}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            select
                            label="Status"
                            size="small"
                            value={filters.status}
                            onChange={handleChange("status")}
                            sx={{ flex: "300px 1 1" }}
                        >
                            {STATUS_OPTIONS.map((opt) => (
                                <MenuItem key={opt} value={opt}>
                                    {opt}
                                </MenuItem>
                            ))}
                        </TextField>
                    </>
                )}

                <Box
                    sx={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        {expanded ? (
                            <IconButton onClick={() => setExpanded(false)}>
                                <ExpandLess sx={{ color: "primary.main" }} />
                            </IconButton>
                        ) : (
                            <Button
                                onClick={() => setExpanded(true)}
                                startIcon={
                                    <ExpandMore
                                        sx={{
                                            fontSize: 28,
                                            color: "primary.main",
                                        }}
                                    />
                                }
                                sx={{
                                    textTransform: "none",
                                    color: "primary.main",
                                    fontWeight: 500,
                                }}
                            >
                                Show Filters
                            </Button>
                        )}
                    </Box>

                    <IconButton
                        sx={{
                            marginLeft: "auto",
                            background: indigo[600],
                            color: "#fff",
                            transition: "box-shadow 0.3s ease",
                            "&:hover": {
                                background: indigo[600],
                                boxShadow: 5,
                            },
                        }}
                    >
                        <Search />
                    </IconButton>
                </Box>
            </Box>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "repeat(auto-fit, minmax(250px, 1fr))",
                        sm: "repeat(auto-fit, minmax(350px, 1fr))",
                    },
                    gap: 2,
                    p: 2,
                    width: "100%",
                    boxSizing: "border-box",
                }}
            >
                {sampleIssues.map((issue) => (
                    <Box
                        key={issue.id}
                        sx={{
                            border: "1px solid rgba(0, 0, 0, 0.12)",
                            borderRadius: 5,
                            overflow: "hidden",
                            display: "flex",
                            flexDirection: "column",
                            transition: "transform 0.3s, box-shadow 0.3s",
                            "&:hover": {
                                transform: "translateY(-5px)",
                                boxShadow:
                                    "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                            },
                        }}
                    >
                        <Box
                            component="img"
                            src={issue.image}
                            alt={issue.title}
                            sx={{
                                width: "100%",
                                height: 160,
                                objectFit: "cover",
                            }}
                        />

                        <Box
                            sx={{
                                p: 2,
                                display: "flex",
                                flexDirection: "column",
                                gap: 1,
                            }}
                        >
                            <Typography
                                variant="h6"
                                fontWeight="bold"
                                gutterBottom
                                color="primary.main"
                            >
                                {issue.title}
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 1.5,
                                    mb: 1,
                                }}
                            >
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Type: <strong>{issue.type}</strong>
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Department:{" "}
                                    <strong>{issue.department}</strong>
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    ULB: <strong>{issue.ulb}</strong>
                                </Typography>
                            </Box>

                            <Box
                                sx={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 1.5,
                                    mb: 1,
                                }}
                            >
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Status:{" "}
                                    <Box
                                        component="span"
                                        sx={{
                                            color: "#fff",
                                            backgroundColor: getStatusColor(
                                                issue.status
                                            ),
                                            borderRadius: 3,
                                            px: 1,
                                            py: 0.5,
                                        }}
                                    >
                                        {issue.status}
                                    </Box>
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Location: <strong>{issue.location}</strong>
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Postal Code:{" "}
                                    <strong>{issue.postalCode}</strong>
                                </Typography>
                            </Box>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                mb={2}
                            >
                                Date: <strong>{issue.date}</strong>
                            </Typography>

                            <Box sx={{ mt: "auto", textAlign: "right" }}>
                                <Button
                                    variant="contained"
                                    sx={{
                                        boxShadow: 0,
                                        borderRadius: 5,
                                        textTransform: "none",
                                    }}
                                >
                                    View
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}

export default Issues;
