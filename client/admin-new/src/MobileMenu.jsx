import {
    Drawer,
    Button,
    useMediaQuery,
    useTheme,
    Box,
    Typography,
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useApp } from "./AppContext";
import { useEffect } from "react";

function MobileMenu() {
    const { menuOpen, setMenuOpen, menuItems } = useApp();
    const theme = useTheme();
    const isLargeScreen = useMediaQuery(theme.breakpoints.up("md"));

    useEffect(() => {
        if (menuOpen && isLargeScreen) {
            setMenuOpen(false);
        }
    }, [isLargeScreen, menuOpen, setMenuOpen]);

    const handleClick = (onClick) => {
        onClick();

        setMenuOpen(false);
    };

    return (
        <Drawer
            open={menuOpen && !isLargeScreen}
            onClose={() => setMenuOpen(false)}
            variant="temporary"
            sx={{
                width: 250,
                "& .MuiDrawer-paper": {
                    width: 250,
                    p: 2,
                    gap: 1,
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: 0,
                    borderRight: "1px solid rgba(0, 0, 0, 0.12)",
                },
            }}
        >
            {menuItems.map((item) => (
                <Button
                    size="large"
                    key={item.text}
                    startIcon={item.icon}
                    endIcon={<ChevronRightIcon />}
                    sx={{
                        justifyContent: "space-between",
                        textTransform: "none",
                    }}
                    onClick={() => handleClick(item.onClick)}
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
        </Drawer>
    );
}

export default MobileMenu;
