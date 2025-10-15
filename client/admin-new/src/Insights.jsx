import { Box, Card, CardContent, Typography } from "@mui/material";

const sampleInsights = [
    {
        title: "Water-related issues decreased by 15% this month",
        subpoints: [
            "Leak reports reduced from 120 to 102",
            "Emergency repair requests dropped by 20%",
            "Preventive maintenance increased by 5%",
        ],
    },
    {
        title: "Road maintenance requests increased by 10%",
        subpoints: [
            "Pothole reports increased in downtown area",
            "Streetlight repair requests rose slightly",
            "Scheduled resurfacing projects completed on time",
        ],
    },
    {
        title: "Resolution time improved by 12%",
        subpoints: [
            "Average response time went from 5 days to 4.4 days",
            "Faster coordination between departments",
            "Digital ticketing system adoption increased",
        ],
    },
    {
        title: "Citizen satisfaction score improved by 8%",
        subpoints: [
            "Survey response rate increased by 15%",
            "Positive feedback on faster resolutions",
            "Higher engagement with city app features",
        ],
    },
];

function Insights() {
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
                p: 3,
                boxSizing: "border-box",
            }}
        >
            {sampleInsights.map((insight, idx) => (
                <Card
                    key={idx}
                    variant="outlined"
                    sx={{
                        borderRadius: 4,
                        border: "1px solid rgba(0,0,0,0.12)",
                        transition: "transform 0.3s, box-shadow 0.3s",
                        "&:hover": {
                            transform: "translateY(-5px)",
                            boxShadow: "4px 4px 20px rgba(0,0,0,0.15)",
                        },
                    }}
                >
                    <CardContent sx={{ p: 3 }}>
                        <Typography
                            variant="subtitle1"
                            fontWeight="bold"
                            gutterBottom
                            color="primary.main"
                        >
                            Insight {idx + 1}
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            gutterBottom
                        >
                            {insight.title}
                        </Typography>
                        <Box
                            component="ul"
                            sx={{
                                m: 0,
                                p: 0,
                                mt: 1,
                                listStyle: "none",
                                "& li": {
                                    mb: 1,
                                    fontSize: "0.9rem",
                                    color: "text.secondary",
                                    position: "relative",
                                    pl: 2,
                                    "&::before": {
                                        content: '"•"',
                                        position: "absolute",
                                        left: 0,
                                        color: "primary.main",
                                    },
                                },
                            }}
                        >
                            {insight.subpoints.map((sub, subIdx) => (
                                <li key={subIdx}>{sub}</li>
                            ))}
                        </Box>
                    </CardContent>
                </Card>
            ))}
        </Box>
    );
}

export default Insights;
