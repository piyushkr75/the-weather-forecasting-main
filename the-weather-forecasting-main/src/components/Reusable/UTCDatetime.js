import { Typography } from "@mui/material";
import React from "react";
import { getUTCDatetime } from "../../utilities/DatetimeUtils";

const UTCDatetime = ({ darkMode = true }) => {
  const utcFullDate = getUTCDatetime();
  const utcTimeValue = (
    <Typography
      variant="h3"
      component="h3"
      sx={{
        fontWeight: "400",
        fontSize: { xs: "10px", sm: "12px" },
        color: darkMode ? "rgba(255, 255, 255, .7)" : "rgba(0, 0, 0, .7)",
        lineHeight: 1,
        paddingRight: "2px",
        fontFamily: "Poppins",
        transition: "color 0.3s ease",
      }}
    >
      {utcFullDate} GMT
    </Typography>
  );
  return utcTimeValue;
};

export default UTCDatetime;
