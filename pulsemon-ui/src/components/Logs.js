// src/components/Logs.js
import React, { useEffect, useState } from "react";
import { Typography, Paper, Select, MenuItem } from "@mui/material";

export default function Logs() {
  const [logFiles, setLogFiles] = useState([]);
  const [selectedLog, setSelectedLog] = useState('');
  const [lines, setLines] = useState([]);
  useEffect(() => {
    fetch('/api/logfiles').then(res => res.json()).then(data => {
      setLogFiles(data.files);
      if(data.files.length) setSelectedLog(data.files[0].path);
    });
  }, []);
  useEffect(() => {
    if(selectedLog) {
      fetch(`/api/logs?file=${encodeURIComponent(selectedLog)}&lines=100`)
        .then(res => res.json())
        .then(data => setLines(data.lines));
    }
  }, [selectedLog]);
  return (
    <div>
      <Typography variant="h4" sx={{mb:2}}>Logs Viewer</Typography>
      <Paper sx={{p:2,mb:2}}>
        <Select
          value={selectedLog}
          onChange={e=>setSelectedLog(e.target.value)}
        >
          {logFiles.map(f=>(
            <MenuItem key={f.path} value={f.path}>{f.name}</MenuItem>
          ))}
        </Select>
      </Paper>
      <Paper sx={{p:2,background:"#222", color:"#eee", fontFamily: "monospace", overflow: "auto", height: 400}}>
        <pre>{lines.join('')}</pre>
      </Paper>
    </div>
  );
}
