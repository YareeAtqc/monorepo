export type AuthClient = {
    tokenApi: TokenApi;
}

export type TokenApi = {
    getToken: (credentials: any) => Promise<string>;
}

