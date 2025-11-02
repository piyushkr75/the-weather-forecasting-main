import * as React from "react";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";

export default function ErrorBox({
  display = "flex",
  justifyContent = "center",
  alignItems = "center",
  margin = "1rem auto",
  gap = "8px",
  flex = "auto",
  width = "auto",
  type = "error",
  errorMessage = "Internal error",
  darkMode = true,
  ...props
}) {
  return (
    <Box
      display={display}
      justifyContent={justifyContent}
      alignItems={alignItems}
      margin={margin}
      gap={gap}
      flex={flex}
      width={width}
      sx={{
        padding: "1rem",
        flexDirection: { xs: "column", sm: "row" },
        color: type === "info" ? "#f5a922" : "#DC2941",
        border: type === "info" ? "1px solid #f5a922" : "1px solid #DC2941",
        borderRadius: "8px",
        background: darkMode
          ? type === "info"
            ? "rgba(245, 169, 34, .1)"
            : "rgba(220, 41, 65, .25)"
          : type === "info"
          ? "rgba(245, 169, 34, .2)"
          : "rgba(220, 41, 65, .15)",
        transition: "background 0.3s ease",
      }}
      {...props}
    >
      <ErrorOutlineIcon sx={{ fontSize: "24px" }} />

      <Typography
        variant="h2"
        component="h2"
        sx={{
          fontSize:
            props.type === "info"
              ? { xs: "12px", sm: "14px" }
              : { xs: "14px", sm: "16px" },
          fontFamily: "Poppins",
          textAlign: "center",
        }}
      >
        {errorMessage}
      </Typography>
    </Box>
  );
}
