import axios from "axios";

const baseUrl = "https://dummyjson.com";

export const userLogin = async (data) => {
    const response = await axios.post(`${baseUrl}/auth/login`, {
        username: data.username,
        password: data.password,
        expiresInMins: 30,
    });
    return response.data;
}