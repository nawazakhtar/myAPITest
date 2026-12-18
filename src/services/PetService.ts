import { AxiosRequestConfig, AxiosResponse } from "axios";
import { ServiceBase } from "../base/ServiceBase";
import { PetRequest, PetStatus } from "../models/requests/PetRequest";
import { PetApiResponse, PetResponse } from "../models/response/PetResponse";

export class PetService extends ServiceBase {
    constructor() {
        const baseUrl =
            process.env.PETSTORE_BASEURL;

        super("/pet", baseUrl);

        this.defaultConfig = {
            headers: {
                api_key: process.env.PETSTORE_API_KEY,
            },
        };
    }

    private buildConfig(
        overrides: AxiosRequestConfig = {},
        apiKey?: string
    ): AxiosRequestConfig {
        return {
            ...this.defaultConfig,
            ...overrides,
            headers: {
                ...this.defaultConfig.headers,
                ...overrides.headers,
                ...(apiKey !== undefined ? { api_key: apiKey } : {}),
            },
        };
    }

    async addPet<T = PetResponse>(
        pet: PetRequest,
        apiKey?: string
    ): Promise<AxiosResponse<T>> {
        return await this.post<T>(this.url, pet, this.buildConfig({}, apiKey));
    }

    async updatePet<T = PetResponse>(
        pet: PetRequest,
        apiKey?: string
    ): Promise<AxiosResponse<T>> {
        return await this.put<T>(this.url, pet, this.buildConfig({}, apiKey));
    }

    async getPetById<T = PetResponse>(
        petId: number,
        apiKey?: string
    ): Promise<AxiosResponse<T>> {
        return await this.get<T>(
            `${this.url}/${petId}`,
            this.buildConfig({}, apiKey)
        );
    }

    async findPetsByStatus<T = PetResponse[]>(
        status: PetStatus | PetStatus[],
        apiKey?: string
    ): Promise<AxiosResponse<T>> {
        const statusParam = Array.isArray(status) ? status.join(",") : status;
        return await this.get<T>(
            `${this.url}/findByStatus`,
            this.buildConfig({ params: { status: statusParam } }, apiKey)
        );
    }

    async findPetsByTags<T = PetResponse[]>(
        tags: string | string[],
        apiKey?: string
    ): Promise<AxiosResponse<T>> {
        const tagsParam = Array.isArray(tags) ? tags.join(",") : tags;
        return await this.get<T>(
            `${this.url}/findByTags`,
            this.buildConfig({ params: { tags: tagsParam } }, apiKey)
        );
    }

    async updatePetWithForm<T = PetResponse>(
        petId: number,
        name?: string,
        status?: PetStatus,
        apiKey?: string
    ): Promise<AxiosResponse<T>> {
        return await this.post<T>(
            `${this.url}/${petId}`,
            undefined,
            this.buildConfig({ params: { name, status } }, apiKey)
        );
    }

    async uploadImage<T = PetApiResponse>(
        petId: number,
        imageData: Buffer,
        additionalMetadata?: string,
        apiKey?: string
    ): Promise<AxiosResponse<T>> {
        return await this.post<T>(
            `${this.url}/${petId}/uploadImage`,
            imageData,
            this.buildConfig(
                {
                    params: additionalMetadata ? { additionalMetadata } : undefined,
                    headers: {
                        "Content-Type": "application/octet-stream",
                    },
                },
                apiKey
            )
        );
    }

    async deletePet<T = unknown>(
        petId: number,
        apiKey?: string
    ): Promise<AxiosResponse<T>> {
        return await this.delete<T>(
            `${this.url}/${petId}`,
            this.buildConfig({}, apiKey)
        );
    }
}
