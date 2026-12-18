import { AxiosRequestConfig, AxiosResponse } from "axios";
import { ApiClient } from "./ApiClient";


export class ServiceBase {
    private api : ApiClient;
    protected url : string;
    protected defaultConfig : AxiosRequestConfig;

    constructor(endpoint : string, baseUrl?: string) {
        this.api = ApiClient.getInstance();
        const resolvedBaseUrl = (baseUrl ?? this.baseUrl).replace(/\/+$/, "");
        this.url = resolvedBaseUrl + endpoint;
        this.defaultConfig = {};
    }

    get baseUrl() {
        return (process.env.BASEURL ?? "").replace(/\/+$/, "");
    }

    async get<T = unknown>(url : string, config : AxiosRequestConfig = this.defaultConfig): Promise<AxiosResponse<T>> {

        return await this.api.client.get<T>(url, config);
    }

    async post<T = unknown>(url: string, data?: unknown, config: AxiosRequestConfig = this.defaultConfig): Promise<AxiosResponse<T>> {
        return await this.api.client.post<T>(url, data, config);
    }

    async put<T = unknown>(url: string, data?: unknown, config: AxiosRequestConfig = this.defaultConfig): Promise<AxiosResponse<T>> {
        return await this.api.client.put<T>(url, data, config);
    }

    async delete<T = unknown>(url: string, config: AxiosRequestConfig = this.defaultConfig): Promise<AxiosResponse<T>> {
        return await this.api.client.delete<T>(url, config);
    }
}