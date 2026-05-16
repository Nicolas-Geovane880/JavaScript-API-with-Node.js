import * as userService from "../service/userService.js";
import { ApiError } from "../utils/apiError.js";
import * as userSchema from "../schemas/userSchema.js";
import { tr } from "zod/locales";

export const createUser = async (req, res, next) => {
    try {
        const validatedBody = userSchema.userCreateSchema.parse (req.body);

        const createdUser = await userService.createUser (validatedBody);

        res.status (201).json (createdUser);
    } catch (error) {
        next (error);
    }
}

export const findById = async (req, res, next) => {
    try {
        const foundUser = await userService.findById (verifyAndGetId (req));

        res.status (200).json (foundUser);
    } catch (error) {
        next (error)
    }
}

export const update = async (req, res, next) => {
    try {
        const id = verifyAndGetId (req);

        const validatedBody = userSchema.userUpdateSchema.parse (req.body);

        const updatedUser = await userService.update (id, validatedBody);

        res.status (200).json (updatedUser);
    } catch (error) {
        next (error);
    }
}

export const deleteById = async (req, res, next) => {
    try {
        const id = verifyAndGetId (req);

        await userService.deleteById (id);

        res.status (200).json ({message: "User deleted successfully."});
    } catch (error) {
        next (error);
    }
}

function verifyAndGetId (req) {
    const id = Number (req.params.id);

    return isNaN (id) ? new ApiError (400, "Invalid ID.") : id;
}