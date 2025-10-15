import React from "react";
import { Backdrop, CircularProgress } from "@mui/material";

function Loader() {
    return (
        <Backdrop
            sx={{
                color: "#009973",
                zIndex: (theme) => theme.zIndex.drawer + 1,
                backgroundColor: "rgba(255, 255, 255, 0.6)",
            }}
            open={open}
        >
            <CircularProgress color="inherit" />
        </Backdrop>
    );
}

export default Loader;
