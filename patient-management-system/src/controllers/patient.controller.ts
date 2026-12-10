import type { Request, Response } from "express";
import { createManyPatients, createPatient, findFirstPatientByCity, getAllPatients, updateManyPatientByCity } from "../service/patient.service.js";
import { findPatientByEmail, updatePatient, upsertPatient, deletePatient } from "../service/patient.service.js";
import { Prisma } from "../generated/prisma/browser.js";
import { count } from "node:console";

export const registerPatient = async (
    req: Request,
    res: Response
) => {
    try {
        const { name, email, phone, city } = req.body;

        if (!name || !email || !phone || !city) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const patient = await createPatient({
            name,
            email,
            phone,
            city
        });

        return res.status(201).json({
            success: true,
            message: "Patient register successfully",
            data: patient
        });
    } catch (error: unknown) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Failed to register patient"

        });
    }
};



export const registerManyPatients = async (
    req: Request,
    res: Response
) => {
    try {
        const { patients } = req.body;
        console.log("Request body:", req.body);
        console.log("Patients:", patients);
        console.log("Is array:", Array.isArray(patients));

        if (!Array.isArray(patients) || patients.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Patients must be a non-empty array"
            });
        }

        const result = await createManyPatients(patients);
        return res.status(201).json({
            success: true,
            message: "Patient registered successfully",
            count: result.count
        });

    } catch (error: unknown) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to register patients"
        });

    }

};



export const getPatientByEmail = async (
    req: Request,
    res: Response
) => {
    try {
        const email = req.params.email;

        if (typeof email !== "string") {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        const patient = await findPatientByEmail(email);

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Patient retrieved successfully",
            data: patient
        });

    } catch (error: unknown) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve patient"
        });
    }
};

export const getFirstPatientByCity = async (req: Request, res: Response) => {
    try {
        const city = req.params.city;
        if (typeof city !== "string" || !city.trim()) {
            return res.status(400).json({
                success: false,
                message: "Valid city is required"
            });
        }

        const patient = await findFirstPatientByCity(city);
        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "No patient found in this city"
            });
        }
        return res.status(200).json({
            success: true,
            message: "First patient retrieved successfully",
            data: patient
        });

    } catch (error: unknown) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve patient"
        });
    }

};



export const getPatients = async (
    req: Request,
    res: Response
) => {
    try {
        const city = req.query.city;
        const page = req.query.page ?? "1";
        const limit = req.query.limit ?? "10";


        if (
            (city !== undefined && typeof city !== "string") ||
            typeof page !== "string" ||
            typeof limit !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid query parameters"
            });
        }

        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        if (
            !Number.isInteger(pageNumber) ||
            !Number.isInteger(limitNumber) ||
            pageNumber < 1 ||
            limitNumber < 1 ||
            limitNumber > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Page must be positive and limit must be between 1 and 100"
            });
        }


        const skip = (pageNumber - 1) * limitNumber;

        const patients = await getAllPatients(
            city,
            skip,
            limitNumber
        );

        return res.status(200).json({
            success: true,
            message: "Patients retrieved successfully",
            pagination: {
                page: pageNumber,
                limit: limitNumber,
                returned: patients.length
            },
            data: patients
        });

    } catch (error: unknown) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve patients"
        });
    }
};

export const editPatient = async (
    req: Request,
    res: Response
) => {
    try {
        const idParam = req.params.id;

        if (typeof idParam !== "string") {
            return res.status(400).json({
                success: false,
                message: "Invalid patient ID"
            });
        }

        const id = Number(idParam);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Patient ID must be a positive integer"
            });
        }

        const { name, email, phone, city } = req.body;

        // Only allow these fields to be updated
        const data = {
            ...(name !== undefined && { name }),
            ...(email !== undefined && { email }),
            ...(phone !== undefined && { phone }),
            ...(city !== undefined && { city })
        };

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Provide at least one field to update"
            });
        }

        for (const value of Object.values(data)) {
            if (typeof value !== "string" || !value.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Updated fields must contain valid non-empty strings"
                });
            }
        }

        const patient = await updatePatient(id, data);

        return res.status(200).json({
            success: true,
            message: "Patient updated successfully",
            data: patient
        });

    } catch (error: unknown) {
        console.error(error);

        // Prisma: record required for update was not found
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "P2025"
        ) {
            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });
        }

        // Prisma: unique constraint violation
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "P2002"
        ) {
            return res.status(409).json({
                success: false,
                message: "Email or phone number already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update patient"
        });
    }
};


export const editManyPatients = async (req: Request, res: Response) => {
    try {
        const { fromCity, toCity } = req.body;

        const result = await updateManyPatientByCity(fromCity, toCity);
        return res.status(200).json({
            success: true,
            message: "Patient updated successfully",
            count: result.count
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update patients"
        });
    }

};

export const savePatient = async (req: Request, res: Response) => {
    try {
        const patient = await upsertPatient(req.body);
        return res.status(200).json({
            success: true,
            message: "Patient saved successfully",
            data: patient
        });
    }
    catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to save patient"
        })

    }
}

export const removePatient = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid patient ID"
            });
        }

        const patient = await deletePatient(id);

        return res.status(200).json({
            success: true,
            message: "Patient deleted successfully",
            data: patient
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete patient"
        });
    }
};