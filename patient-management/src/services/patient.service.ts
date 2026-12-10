
import prisma from "../config/db.js";

export const getPatientsByCity = async (city: string) => {
    return await prisma.patient.findMany({
        where: {
            city: city
        }
    });
};


export const getPatientsByCityAndAge = async (city: string, age: number) => {
    return await prisma.patient.findMany({
        where: {
            AND: [
                { city: city },
                { age: { gt: age } }
            ]
        }
    });
};

export const getPatientByCityOrGender = async (city: string, gender: string) => {
    return await prisma.patient.findMany({
        where: {
            OR: [
                { city: city },
                { gender: gender }
            ]
        }

    });
};

export const getPatientExceptCity = async (city: string, gender: string) => {
    return await prisma.patient.findMany({
        where: {
            NOT: {
                city: city
            }

        }

    });
};

export const getPatientsByExactlyByCity = async (city: string) => {
    return await prisma.patient.findMany({
        where: {
            city: {
                equals: city
            }
        }
    });
};


export const getPatientExceptGender = async (gender: string) => {
    return await prisma.patient.findMany({
        where: {
            gender: {
                not: gender
            }
        }
    });
};

export const getPatientsByCities = async (cities: string[]) => {
    return await prisma.patient.findMany({
        where: {
            city: {
                in: cities
            }
        }
    });

};


export const getPatientExcpetCities = async (cities: string[]) => {
    return await prisma.patient.findMany({
        where: {
            city: {
                notIn: cities
            }
        }
    });
};