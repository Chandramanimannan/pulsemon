// src/components/Dashboard.js
import React, { useEffect, useState } from "react";
import MetricCard from "./MetricCard";
import ChartLine from "./ChartLine";
import { Grid, Typography, Paper, Box } from "@mui/material";

export default function Dashboard() {
  const [metrics, setMetrics] = useState({});
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const intv = setInterval(() => {
      fetch("/api/metrics")
        .then(res => res.json())
        .then(data => {
          setMetrics(data);
          setHistory(his => [...his.slice(-29), { time: new Date().toLocaleTimeString(), ...data }]);
        });
    }, 2000);
    return () => clearInterval(intv);
  }, []);

  return (
    <Box>
      {/* Metrics row */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}><MetricCard label="CPU Usage" value={metrics.cpu} unit="%" color="#1976d2" /></Grid>
        <Grid item xs={12} md={4}><MetricCard label="RAM Usage" value={metrics.ram} unit="%" color="#43a047" /></Grid>
        <Grid item xs={12} md={4}><MetricCard label="Disk Usage" value={metrics.disk} unit="%" color="#e53935" /></Grid>
      </Grid>

      {/* Stacked charts */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="subtitle1">CPU Usage (Last 1 min)</Typography>
        <ChartLine data={history} dataKey="cpu" label="CPU" color="#1976d2" />
      </Paper>
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="subtitle1">RAM Usage (Last 1 min)</Typography>
        <ChartLine data={history} dataKey="ram" label="RAM" color="#43a047" />
      </Paper>
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="subtitle1">Disk Usage (Last 1 min)</Typography>
        <ChartLine data={history} dataKey="disk" label="Disk" color="#e53935" />
      </Paper>
    </Box>
  );
}

