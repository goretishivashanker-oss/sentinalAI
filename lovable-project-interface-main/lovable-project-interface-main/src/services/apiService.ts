import axios from 'axios';
import { ThreatAlert, RemediationAction } from '../data/mockData'; // Keeping types for now

const API_BASE_URL = 'http://localhost:3000/api';

export const sentinelApi = {
    getThreats: async (): Promise<ThreatAlert[]> => {
        try {
            const response = await axios.get(`${API_BASE_URL}/threats`);
            return response.data;
        } catch (error) {
            console.error('Error fetching threats:', error);
            return [];
        }
    },

    getRemediationActions: async (): Promise<RemediationAction[]> => {
        try {
            const response = await axios.get(`${API_BASE_URL}/remediation`);
            return response.data;
        } catch (error) {
            console.error('Error fetching remediation actions:', error);
            return [];
        }
    },

    getDashboardStats: async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/dashboard/stats`);
            return response.data;
        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
            return null;
        }
    },

    getMapRegions: async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/map/regions`);
            return response.data;
        } catch (error) {
            console.error('Error fetching map regions:', error);
            return [];
        }
    },

    // --- New Agentic Features Methods ---

    getStrategicLinks: async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/strategic-links`);
            return response.data;
        } catch (error) {
            console.error('Error fetching strategic links:', error);
            return [];
        }
    },

    getEvolutionMetrics: async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/evolution-metrics`);
            return response.data;
        } catch (error) {
            console.error('Error fetching evolution metrics:', error);
            return [];
        }
    },

    getHunterAgents: async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/hunter-agents`);
            return response.data;
        } catch (error) {
            console.error('Error fetching hunter agents:', error);
            return [];
        }
    }
};
