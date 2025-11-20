// src/components/Storage.js
import React, { useEffect, useState } from "react";
import MetricCard from "./MetricCard";
import ChartPie from "./ChartPie";
import { Typography, Table, TableBody, TableCell, TableRow, TableHead, Paper } from "@mui/material";

export default function Storage() {
  const [metrics, setMetrics] = useState({ storage: [] });
  useEffect(() => {
    fetch("/api/metrics")
      .then(res => res.json())
      .then(data => setMetrics(data));
  }, []);
  const pie = (metrics.storage || []).map(x => ({name: x.mount, value: x.percent || 0}));
  return (
    <div>
      <Typography variant="h4" sx={{mb:2}}>Storage Details</Typography>
      <Paper sx={{p:2,mt:2}}>
        <Typography>Storage Usage (Pie Chart by Partition)</Typography>
        <ChartPie data={pie} dataKey="value" nameKey="name" />
      </Paper>
      <Paper sx={{p:2,mt:2}}>
        <Typography variant="h6">All Partitions</Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Mount</TableCell>
              <TableCell>FS Type</TableCell>
              <TableCell>Used / Total (GB)</TableCell>
              <TableCell>Percent</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(metrics.storage || []).map((x, i) =>
              <TableRow key={i}>
                <TableCell>{x.mount}</TableCell>
                <TableCell>{x.fs}</TableCell>
                <TableCell>{(x.used/(1024**3)).toFixed(1)} / {(x.total/(1024**3)).toFixed(1)}</TableCell>
                <TableCell>{x.percent}%</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </div>
  );
}
