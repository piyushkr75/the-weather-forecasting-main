import { Typography } from "@mui/material";
import React from "react";

const SectionHeader = ({ title, mb, darkMode = true }) => {
  return (
    <Typography
      variant="h5"
      component="h5"
      sx={{
        fontSize: { xs: "12px", sm: "16px", md: "18px" },
        color: darkMode ? "rgba(255,255,255,.7)" : "rgba(0,0,0,.7)",
        fontWeight: "600",
        lineHeight: 1,
        textAlign: "center",
        fontFamily: "Roboto Condensed",
        marginBottom: mb ? mb : "1rem",
        transition: "color 0.3s ease",
      }}
    >
      {title}
    </Typography>
  );
};

export default SectionHeader;
