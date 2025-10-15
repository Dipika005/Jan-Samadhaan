import {
    Box,
    Toolbar,
    Typography,
    Paper,
    BottomNavigation,
} from "@mui/material";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    LineElement,
    PointElement,
    TimeScale,
} from "chart.js";
import { Bar, Pie, Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    LineElement,
    PointElement,
    TimeScale
);

function Analytics() {
    const barData = {
        labels: ["IT", "Maintenance", "Finance", "HR", "Legal"],
        datasets: [
            {
                label: "Issues Reported",
                data: [50, 70, 30, 20, 40],
                backgroundColor: "rgba(75,192,192,0.6)",
            },
        ],
    };

    const pieData = {
        labels: ["Low", "Medium", "High"],
        datasets: [
            {
                label: "Severity",
                data: [120, 80, 40],
                backgroundColor: ["#4caf50", "#ffeb3b", "#f44336"],
                borderColor: "#fff",
                borderWidth: 2,
            },
        ],
    };

    const lineData = {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
            {
                label: "Issues Over Time",
                data: [15, 30, 25, 40, 35, 50],
                fill: false,
                borderColor: "#3f51b5",
                tension: 0.3,
            },
        ],
    };

    const stats = [
        { title: "Total Issues", value: 240, color: "#3f51b5" },
        { title: "Severe Issues", value: 40, color: "#f44336" },
        { title: "Medium Issues", value: 80, color: "#ffeb3b" },
        { title: "Low Issues", value: 120, color: "#4caf50" },
    ];

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100vh",
                p: 2,
                background:
                    "linear-gradient(to bottom right, #fdfff1, #c8fcef)",
            }}
        >
            <Toolbar />

            <Box
                sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 2,
                    mb: 3,
                }}
            >
                {stats.map((stat, index) => (
                    <Paper
                        key={index}
                        sx={{
                            flex: "1 1 200px",
                            minWidth: 200,
                            p: 3,
                            textAlign: "center",
                            borderRadius: 3,
                            background: "rgba(255,255,255,0.3)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                        }}
                    >
                        <Typography
                            variant="subtitle2"
                            sx={{ color: stat.color }}
                        >
                            {stat.title}
                        </Typography>
                        <Typography
                            variant="h4"
                            sx={{ fontWeight: "bold", mt: 1 }}
                        >
                            {stat.value}
                        </Typography>
                    </Paper>
                ))}
            </Box>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    width: "100%",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        gap: 3,
                        width: "100%",
                    }}
                >
                    <Box
                        sx={{
                            flex: 1,
                            minHeight: 300,
                            p: 3,
                            background: "rgba(255,255,255,0.3)",
                            backdropFilter: "blur(20px)",
                            borderRadius: 3,
                            boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                        }}
                    >
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            Issues by Department
                        </Typography>
                        <Bar data={barData} />
                    </Box>

                    <Box
                        sx={{
                            flex: 1,
                            minHeight: 300,
                            p: 3,
                            background: "rgba(255,255,255,0.3)",
                            backdropFilter: "blur(20px)",
                            borderRadius: 3,
                            boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                        }}
                    >
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            Severity Distribution
                        </Typography>
                        <Pie data={pieData} />
                    </Box>
                </Box>

                <Box
                    sx={{
                        p: 3,
                        minHeight: 300,
                        background: "rgba(255,255,255,0.3)",
                        backdropFilter: "blur(20px)",
                        borderRadius: 3,
                        boxShadow: "2px 2px 16px rgba(0,0,0,0.1)",
                        width: "100%",
                    }}
                >
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        Issues Over Time
                    </Typography>
                    <Line data={lineData} />
                </Box>
            </Box>

            <BottomNavigation
                sx={{
                    background: "transparent",
                }}
            />
        </Box>
    );
}

export default Analytics;
