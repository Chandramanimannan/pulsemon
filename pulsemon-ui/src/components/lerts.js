// src/components/Alerts.js
import React, { useEffect, useState } from "react";
import { Typography, Paper, Alert } from "@mui/material";

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  useEffect(() => {
    fetch('/api/alerts').then(res => res.json()).then(data => setAlerts(data.alerts||[]));
  }, []);
  return (
    <div>
      <Typography variant="h4" sx={{mb:2}}>Alerts</Typography>
      {alerts.length === 0 && <Paper sx={{p:2,mt:2}}>No active alerts.</Paper>}
      {alerts.map((a, idx) => (
        <Alert severity="warning" sx={{m:1}} key={idx}>{typeof a==="string"?a:JSON.stringify(a)}</Alert>
      ))}
    </div>
  );
}
