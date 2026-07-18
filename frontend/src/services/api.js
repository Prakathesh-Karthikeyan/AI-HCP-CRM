import axios from "axios";


const API = axios.create({
    baseURL: "http://127.0.0.1:8000"
});


export const saveInteraction = (data) => {
    return API.post("/interactions/", data);
};

export const askAI = (message) => {
    return API.post("/ai/", {
        message: message
    });
};

export const getInteractions = () => {
    return API.get("/interactions/");
};