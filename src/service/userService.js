import { PrismaClient } from "@prisma/client"
import { ApiError } from "../utils/apiError.js";
import "dotenv/config";

const prisma = new PrismaClient();

export const createUser = async (dto) => {
    await verifyIfExistsByEmail (dto.email);

    return prisma.user.create ({
            data: dto,
            select: { id: true, name: true, email: true, },
        });
}

export const findById = (id) => {
    return verifyAndGetUser (id);
}

export const update = async (id, dto) => {
    const foundUser = await verifyAndGetUser (id);
    
    await verifyIfExistsByEmail (dto.email, id);

    return prisma.user.update ({
        where: { id },
        data: dto,
        select: { id: true, name: true, email: true, },
    });
}

export const deleteById = async (id) => {
    await verifyAndGetUser (id);

    prisma.user.delete ({where: { id }})
}

async function verifyAndGetUser (id) {
    const foundUser =  await prisma.user.findUnique (
        {where: { id },
        select: { id: true, name: true, email: true, },
    });

    if (!foundUser) throw new ApiError (404, "User not found.");

    return foundUser;
}

async function verifyIfExistsByEmail (email, currentId = null) {
    if (!email) return;

    const existsByEmail = await prisma.user.findUnique ({
        where: { email: email.toLowerCase().trim() }
    });

    if (existsByEmail && existsByEmail.id !== currentId) throw new ApiError (400, "Email already in use.");
}


