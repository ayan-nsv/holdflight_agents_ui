import axios from "axios";
import { auth } from "./firebase_config";

const baseURL = process.env.NEXT_PUBLIC_BACKEND_BASE_URL

const api = axios.create({
    baseURL: baseURL,
});

api.interceptors.request.use(async (config) => {
    // On a fresh page load Firebase restores the session asynchronously, so
    // currentUser is null at first. Wait for it, or early requests go out without a token.
    await auth.authStateReady();
    const user = auth.currentUser;

    if (user) {
        const token = await user.getIdToken();

        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;