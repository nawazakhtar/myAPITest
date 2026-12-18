export type PetStatus = "available" | "pending" | "sold";

export class PetCategory {
    id?: number;
    name?: string;

    constructor(data: Partial<PetCategory> = {}) {
        Object.assign(this, data);
    }
}

export class PetTag {
    id?: number;
    name?: string;

    constructor(data: Partial<PetTag> = {}) {
        Object.assign(this, data);
    }
}

export class PetRequest {
    id?: number;
    name!: string;
    category?: PetCategory;
    photoUrls!: string[];
    tags?: PetTag[];
    status?: PetStatus;

    constructor(data: Partial<PetRequest> = {}) {
        Object.assign(this, data);
    }
}
