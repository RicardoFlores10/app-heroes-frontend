import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

export const heroeApi = axios.create( {
    baseURL: BASE_URL + '/api/heroes',
    headers: {
        'Content-Type': 'application/json',
    },
} );