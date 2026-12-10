
import { Request, Response } from "express";
// import { getPatientsByCity } from "../services/patient.service.js";
import { getPatientsByCityAndAge, getPatientsByCity, getPatientByCityOrGender, getPatientExceptCity, getPatientsByExactlyByCity, getPatientExceptGender, getPatientExcpetCities, getPatientsByCities } from "../services/patient.service.js";
import { stringify } from "node:querystring";
import { count } from "node:console";
// import {  } from "../services/patient.service.js";

export const filterPatientsByCity = async (
    req: Request,
    res: Response
) => {
    try {
        const city = String(req.query.city);

        const patients = await getPatientsByCity(city);

        return res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to filter patients"
        });
    }
};

export const filterPatientsByCityAndAge = async (req: Request, res: Response) => {
    try {
        const city = String(req.query.city);
        const age = Number(req.query.age);
        const patients = await getPatientsByCityAndAge(city, age);
        return res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to filter patients"
        });
    }
};


export const filterPatientByCityOrGender = async (req: Request, res: Response) => {
    try {
        const { city, gender } = req.query;

        if (typeof city !== "string" || typeof gender !== "string") {
            return res.status(400).json({
                success: false,
                message: "City and gender are required"
            });

        }

        const patients = await getPatientByCityOrGender(city, gender);

        return res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to filter patient"
        });
    }
};



export const filterPatientsExceptCity = async (
    req: Request,
    res: Response
) => {
    try {
        const { city } = req.query;

        if (typeof city !== "string" || !city.trim()) {
            return res.status(400).json({
                success: false,
                message: "City is required"
            });
        }

        const patients = await getPatientsExceptCity(city);

        return res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to filter patients"
        });
    }
};


export const filterByExactlyByCity = async (req: Request, res: Response) => {
    try {
        const city = String(req.query.city);
        const patients = await getPatientsByExactlyByCity(city);
        return res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Filtering failed"
        });

    }
};

export const filterByNotGender = async (req: Request, res: Response) => {
    try {
        const gender = String(req.query.gender);

        const patients = await getPatientExceptGender(gender);

        return res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Filtering failed"
        });
    }
};

export const filterPatientsByCities = async (
    req: Request,
    res: Response
) => {
    try {
        const cities = String(req.query.cities || "")
            .split(",")
            .map(city => city.trim())
            .filter(Boolean);

        if (cities.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one city is required"
            });
        }

        const patients = await getPatientsByCities(cities);

        return res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Filtering failed"
        });
    }
};

export const filterPatientsExceptCities = async (
    req: Request,
    res: Response
) => {
    try {
        const cities = String(req.query.cities || "")
            .split(",")
            .map(city => city.trim())
            .filter(Boolean);

        if (cities.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one city is required"
            });
        }

        const patients = await getPatientsExceptCities(cities);

        return res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Filtering failed"
        });
    }
};
