import { Result } from "pg";
import prisma from "../config/prisma.js";

import type { Prisma } from "../generated/prisma/client.js";

export const createPatient = async (
    data: Prisma.PatientCreateInput
) => {
    const patient = await prisma.patient.create({
        data: data
    });
    return patient;
};


export const createManyPatients = async (
    data: Prisma.PatientCreateManyInput[]
) => {
    const result = await prisma.patient.createMany({
        data
    });

    return result;
};


export const findPatientByEmail = async (email: string) => {
    const patient = await prisma.patient.findUnique({
        where: {
            email: email
        }

    });
    return patient;

};

export const findFirstPatientByCity = async (city: string) => {
    const patient = await prisma.patient.findFirst(
        {
            where: {
                city: city
            },
            orderBy: {
                createdAt: "asc"

            }

        });
    return patient;
}


export const getAllPatients = async (
    city?: string,
    skip: number = 0,
    take: number = 10
) => {
    const patients = await prisma.patient.findMany({
        where: city ? {
            city: {
                contains: city,
                mode: "insensitive"
            }
        } : undefined,

        orderBy: {
            createdAt: "desc"
        },

        skip: skip,
        take: take,

        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            city: true,
            createdAt: true
        }
    });
    return patients;
};

export const updatePatient = async (id: number, data: Prisma.PatientUpdateInput) => {
    const updatePatient = await prisma.patient.update({
        where: {
            id: id
        },
        data: data
    });
    return updatePatient;
}


export const updateManyPatientByCity = async (fromCity: string, toCity: string) => {
    return await prisma.patient.updateMany({
        where: {
            city: fromCity
        },
        data: {
            city: toCity
        }
    });
}

export const upsertPatient = async (data: Prisma.PatientCreateInput) => {
    return await prisma.patient.upsert({
        where: {
            email: data.email
        },
        update: {
            name: data.name,
            phone: data.phone,
            city: data.city
        },
        create: data
    });
};


export const deletePatient = async (id: number) => {
    return await prisma.patient.delete({
        where: {
            id
        }
    });
};
