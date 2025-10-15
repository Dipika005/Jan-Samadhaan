import { Box, Card, CardContent, Typography } from "@mui/material";
import { blue, green, deepOrange, purple } from "@mui/material/colors";
import { Bar, Line, Pie, Doughnut } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

const issuesByType = {
    labels: ["Electricity", "Water", "Road"],
    datasets: [
        {
            label: "Pending Issues",
            data: [5, 3, 4],
            backgroundColor: blue[500],
        },
        {
            label: "Resolved Issues",
            data: [7, 5, 6],
            backgroundColor: green[500],
        },
    ],
};

const issuesResolvedOverTime = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
        {
            label: "Resolved Issues",
            data: [10, 15, 12, 20],
            borderColor: green[700],
            backgroundColor: "rgba(76, 175, 80, 0.2)",
            tension: 0.4,
            fill: true,
        },
    ],
};

const issuesByStatus = {
    labels: ["Open", "Acknowledged", "Resolved"],
    datasets: [
        {
            data: [12, 5, 20],
            backgroundColor: [blue[400], deepOrange[400], green[400]],
            hoverOffset: 10,
        },
    ],
};

const issuesByDepartment = {
    labels: ["Public Works", "Water Dept", "Transport"],
    datasets: [
        {
            label: "Issues by Department",
            data: [8, 7, 10],
            backgroundColor: [blue[300], green[300], purple[300]],
            hoverOffset: 10,
        },
    ],
};

function Analytics() {
    return (
        <Box
            sx={{
                width: "100%",
                display: "grid",
                gridTemplateColumns: {
                    xs: "repeat(auto-fit, minmax(250px, 1fr))",
                    sm: "repeat(auto-fit, minmax(300px, 1fr))",
                },
                gap: 3,
                p: 3,
                boxSizing: "border-box",
            }}
        >
            <Card
                variant="outlined"
                sx={{
                    borderRadius: 5,
                    border: "1px solid rgba(0,0,0,0.12)",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                    },
                }}
            >
                <CardContent sx={{ p: 3 }}>
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        gutterBottom
                        color={blue[700]}
                    >
                        Issues by Type
                    </Typography>
                    <Box sx={{ width: "100%", height: 300 }}>
                        <Bar
                            data={issuesByType}
                            options={{ responsive: true }}
                        />
                    </Box>
                </CardContent>
            </Card>

            <Card
                variant="outlined"
                sx={{
                    borderRadius: 5,
                    border: "1px solid rgba(0,0,0,0.12)",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                    },
                }}
            >
                <CardContent sx={{ p: 3 }}>
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        gutterBottom
                        color={green[700]}
                    >
                        Issues Resolved Over Time
                    </Typography>
                    <Box sx={{ width: "100%", height: 300 }}>
                        <Line
                            data={issuesResolvedOverTime}
                            options={{
                                responsive: true,
                                plugins: { legend: { position: "top" } },
                            }}
                        />
                    </Box>
                </CardContent>
            </Card>

            <Card
                variant="outlined"
                sx={{
                    borderRadius: 5,
                    border: "1px solid rgba(0,0,0,0.12)",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                    },
                }}
            >
                <CardContent sx={{ p: 3 }}>
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        gutterBottom
                        color={deepOrange[700]}
                    >
                        Issues by Status
                    </Typography>
                    <Box sx={{ width: "100%", height: 300 }}>
                        <Pie
                            data={issuesByStatus}
                            options={{ responsive: true }}
                        />
                    </Box>
                </CardContent>
            </Card>

            <Card
                variant="outlined"
                sx={{
                    borderRadius: 5,
                    border: "1px solid rgba(0,0,0,0.12)",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                    },
                }}
            >
                <CardContent sx={{ p: 3 }}>
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        gutterBottom
                        color={purple[700]}
                    >
                        Issues by Department
                    </Typography>
                    <Box sx={{ width: "100%", height: 300 }}>
                        <Doughnut
                            data={issuesByDepartment}
                            options={{ responsive: true }}
                        />
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}

export default Analytics;
