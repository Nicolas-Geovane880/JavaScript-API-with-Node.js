import { stat } from "node:fs";

export class ApiError extends Error {
    
    constructor (status, message) {
        super (message);
        this.status = status;
        this.isApiError = true;
    }
}