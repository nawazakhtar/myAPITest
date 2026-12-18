import { PetCategory, PetStatus, PetTag } from "../requests/PetRequest";

export class PetResponse {
    id!: number;
    name!: string;
    category?: PetCategory;
    photoUrls!: string[];
    tags?: PetTag[];
    status?: PetStatus;

    constructor(data: Partial<PetResponse> = {}) {
        Object.assign(this, data);
    }
}

export class PetApiResponse {
    code?: number;
    type?: string;
    message?: string;

    constructor(data: Partial<PetApiResponse> = {}) {
        Object.assign(this, data);
    }
}
