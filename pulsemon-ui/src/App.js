import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import CPU from "./components/CPU";
import RAM from "./components/RAM";
import Storage from "./components/Storage";
import Logs from "./components/Logs";
import Alerts from "./components/Alerts";
import { Box, CssBaseline, AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import "./App.css";

// Define pages array
const pages = [
  { label: "Dashboard", component: Dashboard },
  { label: "CPU", component: CPU },
  { label: "RAM", component: RAM },
  { label: "Storage", component: Storage },
  { label: "Logs", component: Logs },
  { label: "Alerts", component: Alerts }
];

export default function App() {
  const [page, setPage] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(page !== 0); // hide by default on dashboard

  useEffect(() => { setSidebarOpen(page !== 0); }, [page]);

  const PageComponent = pages[page].component;

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: 1300, bgcolor: "#1976d2"}}>
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={() => setSidebarOpen((v) => !v)}
            sx={{ mr: 2, display: { sm: "block" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h5" noWrap component="div" sx={{ fontWeight: 900, letterSpacing: 1.5 }}>
            PulseMon
          </Typography>
        </Toolbar>
      </AppBar>
      {sidebarOpen && (
        <Sidebar pages={pages} value={page} setValue={setPage} />
      )}
      <Box component="main" sx={{ flex: 1, p: 3, mt: 8, width: "100%" }}>
        <PageComponent />
      </Box>
    </Box>
  );
}

