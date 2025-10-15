import { Box, Button, Typography } from "@mui/material";

import { useApp } from "./AppContext";

import { ChevronRight } from "@mui/icons-material";

function Menu() {
    const { menuItems } = useApp();

    return (
        <Box
            sx={{
                width: 300,
                borderRight: "1px solid rgba(0, 0, 0, 0.12)",
                height: "100%",
                background: "",
                boxSizing: "border-box",
                flexDirection: "column",
                p: 2,
                gap: 1,
                display: {
                    xs: "none",
                    sm: "flex",
                },
            }}
        >
            {menuItems.map((item) => (
                <Button
                    size="large"
                    key={item.text}
                    startIcon={item.icon}
                    endIcon={<ChevronRight />}
                    sx={{
                        justifyContent: "space-between",
                        textTransform: "none",
                    }}
                    onClick={item.onClick}
                >
                    {item.text}
                </Button>
            ))}

            <Box
                sx={{
                    width: "100%",
                    mt: "auto",
                    borderTop: "1px solid rgba(0, 0, 0, 0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "row",
                    p: 1,
                }}
            >
                <Typography
                    variant="subtitle"
                    sx={{
                        fontWeight: "bold",
                        color: "primary.main",
                        fontStyle: "italic",
                    }}
                >
                    All Copyrights Reserved
                </Typography>
            </Box>
        </Box>
    );
}

export default Menu;
