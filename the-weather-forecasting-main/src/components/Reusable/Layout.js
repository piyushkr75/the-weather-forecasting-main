import { Grid } from "@mui/material";
import React from "react";
import SectionHeader from "./SectionHeader";

const Layout = ({
  content,
  title,
  sx,
  mb,
  sectionSubHeader,
  darkMode = true,
}) => {
  return (
    <Grid container sx={sx}>
      <Grid item xs={12}>
        <SectionHeader title={title} mb={mb || "0"} darkMode={darkMode} />
        {sectionSubHeader || null}
      </Grid>
      {content}
    </Grid>
  );
};

export default Layout;
