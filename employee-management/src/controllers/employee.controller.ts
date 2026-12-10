import { Request, Response } from "express";
import { createEmployee } from "../services/employee.service";

export const addEmployee = async (req: Request, res: Response) => {
    try {
        const employee = await createEmployee(req.body);
        res.status(201).json({
            success: true,
            message: true,
            data: employee
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create employee",
            error
        });

    }

};