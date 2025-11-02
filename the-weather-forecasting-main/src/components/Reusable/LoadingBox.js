import * as React from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

export default function LoadingBox({ children, darkMode = true }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
      }}
    >
      <CircularProgress
        sx={{ color: darkMode ? "rgba(255,255,255, .8)" : "rgba(0,0,0, .8)" }}
      />
      {children}
    </Box>
  );
}
