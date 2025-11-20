// src/components/RAM.js
import React, { useEffect, useState } from "react";
import MetricCard from "./MetricCard";
import ChartLine from "./ChartLine";
import ChartPie from "./ChartPie";
import { Typography, Table, TableBody, TableCell, TableRow, TableHead, Paper } from "@mui/material";

export default function RAM() {
  const [metrics, setMetrics] = useState({});
  const [history, setHistory] = useState([]);
  useEffect(() => {
    const intv = setInterval(() => {
      fetch("/api/metrics")
        .then(res => res.json())
        .then(data => {
          setMetrics(data);
          setHistory(his => [...his.slice(-29), { time: new Date().toLocaleTimeString(), ram: data.ram }]);
        });
    }, 2000);
    return () => clearInterval(intv);
  }, []);

  const pie = [{name: 'Used', value: metrics.ram||0},{name: 'Free', value: 100-(metrics.ram||0)}];
  return (
    <div>
      <Typography variant="h4" sx={{mb:2}}>RAM Details</Typography>
      <MetricCard label="RAM Usage" value={metrics.ram} unit="%" />
      <Paper sx={{p:2,mt:2}}>
        <Typography>RAM Usage (Line Chart)</Typography>
        <ChartLine data={history} dataKey="ram" label="RAM"/>
      </Paper>
      <Paper sx={{p:2,mt:2}}>
        <Typography>RAM Usage (Pie Chart)</Typography>
        <ChartPie data={pie} dataKey="value" nameKey="name" />
      </Paper>
      <Paper sx={{p:2,mt:2}}>
        <Typography variant="h6">Top Processes (by RAM)</Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>PID</TableCell><TableCell>Name</TableCell><TableCell>RAM (MB)</TableCell>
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
