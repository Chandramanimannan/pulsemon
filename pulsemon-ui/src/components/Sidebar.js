import * as React from "react";
import { Drawer, List, ListItem, ListItemText, Toolbar } from "@mui/material";

export default function Sidebar({ pages, value, setValue }) {
  return (
    <Drawer variant="permanent" anchor="left"
             PaperProps={{ sx: { top: 64, width: 220, bgcolor: "#161b22", color: "#fff" } }}> {/* 64px offset for AppBar */}
      <Toolbar /> {/* for offset */}
      <List>
        {pages.map((p, i) => (
          <ListItem button key={p.label} selected={i === value} onClick={() => setValue(i)}>
            <ListItemText primary={p.label} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}

