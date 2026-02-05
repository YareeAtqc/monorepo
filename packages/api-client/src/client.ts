import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

export const useApiClient = (config: AxiosRequestConfig): AxiosInstance => {
    return axios.create(config);
};

export const useAuthorizedApiClient = (token: string, config: AxiosRequestConfig): AxiosInstance => {
    
    return useApiClient({
        headers: {
            ...config.headers,
            Authorization: `Bearer ${token}`,
        },
        ...config,
    });

};