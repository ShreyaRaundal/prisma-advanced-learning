import { prisma } from "../config/prisma.js";
export const createEmployee = async (data: any) => {
    return await prisma.employee.create({
        data
    });
};