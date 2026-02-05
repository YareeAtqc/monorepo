import { TokenApi } from "../types";
import { AxiosInstance } from "axios";

export const tokenApi = (instance: AxiosInstance): TokenApi => {

    const getToken = async (credentials: any): Promise<string> => {
        const response = await instance.post('/token', credentials);
        return response.data.token;
    }

    return {
        getToken
    }
}
