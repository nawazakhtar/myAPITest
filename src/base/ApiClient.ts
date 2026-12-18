import { ApiClientBase } from "./ApiClientBase";

export class ApiClient extends ApiClientBase {

    private static classInstance?: ApiClient

    constructor() {
        super();
    }

    public static getInstance() {
        if (!this.classInstance) {
            this.classInstance = new ApiClient();
        }

        return this.classInstance;
    }
}