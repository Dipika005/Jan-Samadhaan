import { useState } from "react";
import { Box, TextField, MenuItem, IconButton, Button } from "@mui/material";
import { ExpandMore, ExpandLess, Search } from "@mui/icons-material";
import { indigo } from "@mui/material/colors";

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

const issues = [
    {
        id: 1,
        title: "Power Outage in City1",
        issueType: "Electricity",
        severity: "High",
        location: { coordinates: "22.5726,88.3639" },
        status: "Open",
    },
    {
        id: 2,
        title: "Water Leakage in City2",
        issueType: "Water",
        severity: "Medium",
        location: { coordinates: "28.6139,77.2090" },
        status: "In Progress",
    },
    {
        id: 3,
        title: "Road Blockage near City1",
        issueType: "Road",
        severity: "Low",
        location: { coordinates: "19.0760,72.8777" },
        status: "Closed",
    },
];

function parseCoordinates(coordString) {
    const [lat, lng] = coordString.split(",").map(Number);
    return [lat, lng];
}

const ISSUE_TYPES = ["All", "Electricity", "Water", "Road"];
const SEVERITY_OPTIONS = ["All", "Low", "Medium", "High"];
const STATE_OPTIONS = ["All", "State1", "State2"];
const CITY_OPTIONS = ["All", "City1", "City2"];
const STATUS_OPTIONS = ["All", "Open", "In Progress", "Closed"];
const WEIGHTAGE_OPTIONS = ["All", "Low", "Medium", "High"];

function Map() {
    const [filters, setFilters] = useState({
        search: "",
        issueType: "All",
        severity: "All",
        dateFrom: "",
        dateTo: "",
        state: "All",
        city: "All",
        postalCode: "",
        weightage: "All",
        status: "All",
    });

    const [expanded, setExpanded] = useState(false);

    const handleChange = (field) => (e) => {
        setFilters({ ...filters, [field]: e.target.value });
    };

    const filteredIssues = issues.filter((issue) => {
        const matchesSearch =
            filters.search === "" ||
            issue.title.toLowerCase().includes(filters.search.toLowerCase());

        const matchesType =
            filters.issueType === "All" ||
            issue.issueType === filters.issueType;

        const matchesSeverity =
            filters.severity === "All" || issue.severity === filters.severity;

        const matchesStatus =
            filters.status === "All" || issue.status === filters.status;

        return matchesSearch && matchesType && matchesSeverity && matchesStatus;
    });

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
                    width: "100%",
                    height: 600,
                    p: 2,
                }}
            >
                <Box
                    sx={{
                        width: "100%",
                        height: "100%",
                        borderRadius: 5,
                        overflow: "hidden",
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

                        {filteredIssues.map((issue, index) => {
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
                                    <Popup>{issue.title}</Popup>
                                    <Tooltip
                                        permanent
                                        direction="bottom"
                                        offset={[0, 0]}
                                    >
                                        {issue.location.coordinates}
                                    </Tooltip>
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
