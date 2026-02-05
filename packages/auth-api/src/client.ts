import { useApiClient } from '@yareeatqc/api-client';
import { AuthClient } from './types';
import { tokenApi } from './api/token.api';

export const useAuthApiClient = (): AuthClient => {

    const client = useApiClient({
        baseURL: process.env.AUTH_API_URL,
    });

    return {
        tokenApi: tokenApi(client),
    }

};