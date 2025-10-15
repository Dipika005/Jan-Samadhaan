import { useState, useEffect } from "react";

import {
    Box,
    TextField,
    MenuItem,
    IconButton,
    Typography,
    Toolbar,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

import axios from "axios";

import { ULB_OPTIONS, DEPARTMENT_OPTIONS } from "./options";

import { MapContainer, TileLayer, Marker, Popup, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const severityIcons = {
    High: new L.Icon({
        iconUrl: "red.png",
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -35],
        shadowSize: [40, 40],
    }),
    Medium: new L.Icon({
        iconUrl: "yellow.png",
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -35],
        shadowSize: [40, 40],
    }),
    Low: new L.Icon({
        iconUrl: "green.png",
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -35],
        shadowSize: [40, 40],
    }),
};

const api = import.meta.env.VITE_API_URL;

function Map({ accountDepartment, accountUlb, setLoading }) {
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

    useEffect(() => {
        if (!accountDepartment || !accountUlb) {
            return;
        }

        setLoading(true);

        const fetchIssues = async () => {
            try {
                const response = await axios.get(
                    `${api}/get-department-issues/`,
                    {
                        headers: {
                            "x-ulb-id": accountUlb,
                            "x-department-id": accountDepartment,
                        },
                        params: filters,
                    }
                );

                setIssues(response.data.issues);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchIssues();
    }, [accountDepartment, accountUlb, filters]);

    const parseCoordinates = (coordStr) => {
        if (!coordStr) return [0, 0];
        const [lat, lng] = coordStr.split(",").map((c) => parseFloat(c.trim()));
        return [lat, lng];
    };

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
                        top: 0,
                        height: {
                            xs: 500,
                            sm: 500,
                            md: "calc(100% - 56px)",
                        },
                        mb: {
                            xs: 8,
                            sm: 8,
                        },
                        overflowY: "auto",
                        background: "rgba(255, 255, 255, 0.3)",
                        backdropFilter: "blur(20px)",
                        boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                        borderRadius: 3,
                    }}
                >
                    <MapContainer
                        center={[22.5937, 78.9629]}
                        zoom={5}
                        style={{ height: "100%", width: "100%" }}
                    >
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution="&copy; OpenStreetMap contributors"
                        />

                        {issues.map((issue, index) => {
                            const [lat, lng] = parseCoordinates(
                                issue.location.coordinates
                            );

                            const icon = severityIcons[issue.severity];

                            return (
                                <Marker
                                    key={issue.id ?? index}
                                    position={[lat, lng]}
                                    icon={icon}
                                >
                                    <Popup autoOpen>{issue.title}</Popup>
                                    <Tooltip
                                        permanent
                                        direction="bottom"
                                        offset={[0, 0]}
                                    >
                                        {issue.location.coordinates}
                                    </Tooltip>{" "}
                                </Marker>
                            );
                        })}
                    </MapContainer>
                </Box>
            </Box>
        </Box>
    );
}

export default Map;
