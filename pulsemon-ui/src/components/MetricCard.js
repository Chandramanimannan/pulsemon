// src/components/MetricCard.js
import { Card, CardContent, Typography, Box } from "@mui/material";

export default function MetricCard({ label, value, unit, color }) {
  return (
    <Card sx={{ m: 2, minWidth: 180, borderLeft: `8px solid ${color || '#1976d2'}` }}>
      <CardContent>
        <Typography variant="h6" color={color || "primary"}>{label}</Typography>
        <Box sx={{ fontSize: "2.2em", fontWeight: 700 }}>{value} <span style={{fontSize: "0.5em"}}>{unit}</span></Box>
      </CardContent>
    </Card>
  );
}
