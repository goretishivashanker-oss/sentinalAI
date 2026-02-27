import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {
    dashboardStats,
    regions,
    strategicLinks,
    evolutionMetrics,
    hunterAgents,
    getThreatAlerts,
    getRemediationActions
} from './data';
import { startSimulationEngine } from './engine';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/threats', (req, res) => {
    res.json(getThreatAlerts());
});

app.get('/api/remediation', (req, res) => {
    res.json(getRemediationActions());
});

app.get('/api/dashboard/stats', (req, res) => {
    res.json(dashboardStats);
});

app.get('/api/map/regions', (req, res) => {
    res.json(regions);
});

// --- New Agentic Features Endpoints ---

app.get('/api/strategic-links', (req, res) => {
    res.json(strategicLinks);
});

app.get('/api/evolution-metrics', (req, res) => {
    res.json(evolutionMetrics);
});

app.get('/api/hunter-agents', (req, res) => {
    res.json(hunterAgents);
});

// Basic health check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Sentinel AI Backend is running' });
});

// Start Simulation Engine
startSimulationEngine();

// Start server
app.listen(port, () => {
    console.log(`[SYSTEM] Sentinel AI Backend Engine listening on http://localhost:${port}`);
});
