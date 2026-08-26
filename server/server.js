import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Audit Log Store
const auditLogs = [
  { timestamp: new Date().toISOString(), event: 'SYSTEM_INIT', message: 'FarmTrace Midnight Node Server Initialized' }
];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', network: 'Midnight Preprod Testnet', timestamp: new Date().toISOString() });
});

app.get('/api/audit-logs', (req, res) => {
  res.json({ success: true, logs: auditLogs });
});

app.post('/api/log-custody-event', (req, res) => {
  const { batchId, expectedKg, actualKg, location } = req.body;
  const hasDiscrepancy = expectedKg !== actualKg;

  const eventLog = {
    timestamp: new Date().toISOString(),
    event: hasDiscrepancy ? 'CUSTODY_DISCREPANCY_ALERT' : 'CUSTODY_VERIFIED',
    batchId,
    details: { expectedKg, actualKg, location, diffKg: expectedKg - actualKg }
  };

  auditLogs.push(eventLog);
  res.json({ success: true, log: eventLog });
});

app.listen(PORT, () => {
  console.log(`[FARMTRACE SERVER] Running on http://localhost:${PORT}`);
});
