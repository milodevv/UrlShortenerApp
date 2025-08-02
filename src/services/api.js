import axios from "axios";

const API_BASE = 'https://localhost:7045/api/url';

export const shortenUrl = async (longUrl) => {
    try {
        const response = await axios.post(`${API_BASE}/shorten`, { longUrl });
        return response.data;
    } catch (error) {
        console.error("Error shortening URL:", error);
        throw error;
    }
}

export const getOriginalUrl = async (code) => {
    try {
        const response = await axios.get(`${API_BASE}/${code}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching shortened URLs:", error);
        throw error;
    }
}