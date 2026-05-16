import { z } from "zod";
import { ApiError } from "../utils/apiError.js";

const errors = {
    ApiError: (err) => ({
        status: err.status,
        message: err.message,
    }),
    ZodError : (err) => ({
        status: 400,
        message: "Invalid fields.",
        errors: err.issues.map (issue => ({
            field: issue.path.join ("."),
            message: issue.message,
        })),
    }),
    PrismaClientValidationError: (err) => ({
        status: 400,
        message: err.message,
    }),
};

export const errorHandler = (err, req, res, next) => {
    const error = errors[err.constructor.name];

    const dataResponse = error ? error (err) : {status: 500, message: "An internal server error occurred."};

    if (dataResponse.status === 500) console.log (err);

    res.status (dataResponse.status).json ({
        ...dataResponse,
        timestamp: new Date().toISOString(),
        path: req.url,
        method: req.method,
    });
}