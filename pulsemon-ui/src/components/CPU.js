import React, { useEffect, useState } from "react";
import MetricCard from "./MetricCard";
import ChartLine from "./ChartLine";
import ChartPie from "./ChartPie";
import { Typography, Table, TableBody, TableCell, TableRow, TableHead, Paper } from "@mui/material";

export default function CPU() {
  const [metrics, setMetrics] = useState({});
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const intv = setInterval(() => {
      fetch("/api/metrics")
        .then(res => res.json())
        .then(data => {
          setMetrics(data);
          setHistory(his => [...his.slice(-29), { time: new Date().toLocaleTimeString(), cpu: data.cpu }]);
        });
    }, 2000);
    return () => clearInterval(intv);
  }, []);

  const cpuPie = [{ name: "Used", value: metrics.cpu || 0 }, { name: "Idle", value: 100 - (metrics.cpu || 0) }];

  return (
    <div>
      <Typography variant="h4" sx={{ mb: 2 }}>CPU Details</Typography>
      <MetricCard label="CPU Usage" value={metrics.cpu} unit="%" />
      <Paper sx={{ p: 2, mt: 2 }}>
        <Typography>CPU Usage (Line Chart)</Typography>
        <ChartLine data={history} dataKey="cpu" label="CPU"/>
      </Paper>
      <Paper sx={{ p: 2, mt: 2 }}>
        <Typography>CPU Usage (Pie Chart)</Typography>
        <ChartPie data={cpuPie} dataKey="value" nameKey="name" />
      </Paper>
      <Paper sx={{ p: 2, mt: 2 }}>
        <Typography variant="h6">Top Processes by RAM Usage</Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>PID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>RAM (MB)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {metrics.processes && metrics.processes.map(proc =>
              <TableRow key={proc.pid}>
                <TableCell>{proc.pid}</TableCell>
                <TableCell>{proc.name}</TableCell>
                <TableCell>{proc.ram_mb.toFixed(1)}</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </div>
  );
}
