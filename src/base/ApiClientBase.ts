import axios, { AxiosStatic } from "axios";

export abstract class ApiClientBase {

    client : AxiosStatic = axios;

    constructor() {
        axios.defaults.headers.common = {
            "Content-Type" : "application/json",
            "Accept":  "application/json",
        };

        axios.defaults.validateStatus = () => true;
    }

}