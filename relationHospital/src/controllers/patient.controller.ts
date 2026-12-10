
import { Request, Response } from "express";
import prisma from "../config/prisma.js";
import { connect } from "node:http2";
import { appendFile } from "node:fs";


export const getPatients = async (req: Request, res: Response) => {
    try {
        const patients = await prisma.patient.findMany({
            include: {
                profile: true,
                appointments: {
                    include: {
                        doctor: true,
                        prescriptions: true
                    }
                }
            }
        });

        return res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch patients"
        });
    }
};


export const getPatientSummary = async (req: Request, res: Response) => {
    try {
        const patients = await prisma.patient.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                appointments: {
                    select: {
                        id: true,
                        reason: true,
                        status: true
                    }
                }
            }
        });

        return res.status(200).json({
            success: true,
            data: patients
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch patient summary"
        });
    }
};

export const createPatient = async (req: Request, res: Response) => {
    try {
        const {
            name,
            email,
            age,
            phone,
            address,
            doctorId,
            reason,
            medicineName,
            dosage
        } = req.body;

        const patient = await prisma.patient.create({
            data: {
                name,
                email,
                age,

                profile: {
                    create: {
                        phone,
                        address
                    }
                },

                appointments: {
                    create: {
                        reason,
                        doctor: {
                            connect: {
                                id: Number(doctorId)
                            }
                        },

                        prescriptions: {
                            create: {
                                medicineName,
                                dosage
                            }
                        }
                    }
                }
            },

            include: {
                profile: true,
                appointments: {
                    include: {
                        doctor: true,
                        prescriptions: true
                    }
                }
            }
        });

        return res.status(201).json({
            success: true,
            message: "Patient created successfully",
            data: patient
        });

    } catch (error) {
        console.error("Create patient error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create patient"
        });
    }
};


export const updatePtient = async (req: Request, res: Response) => {
    try {
        const patientId = Number(req.params.id);
        const {
            name,
            age,
            address,
            phone
        } = req.body;

        const patient = await prisma.patient.update({
            where: {
                id: patientId
            },

            data: {
                name,
                age,

                profile: {
                    update: {
                        address,
                        phone
                    }
                }
            },

            include: {
                profile: true
            }
        });
        return res.status(200).json({
            success: true,
            message: "Patient updated successfully",
            data: patient
        });
    }
    catch (error) {
        console.error("Update patient error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to update patient"
        });
    }
};

export const updatePatientAppointment = async (
    req: Request,
    res: Response
) => {
    try {
        const patientId = Number(req.params.id);
        const appointmentId = Number(req.params.appointmentId);

        const { reason, status } = req.body;

        const patient = await prisma.patient.update({
            where: {
                id: patientId
            },

            data: {
                appointments: {
                    update: {
                        where: {
                            id: appointmentId
                        },
                        data: {
                            reason,
                            status
                        }
                    }
                }
            },

            include: {
                appointments: true
            }
        });

        return res.status(200).json({
            success: true,
            message: "Appointment updated successfully",
            data: patient
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to update appointment"
        });
    }
};


export const updateMultipleAppointments = async (
    req: Request,
    res: Response
) => {
    try {
        const patientId = Number(req.params.id);

        const result = await prisma.patient.update({
            where: {
                id: patientId
            },

            data: {
                appointments: {
                    updateMany: {
                        where: {
                            status: "PENDING"
                        },
                        data: {
                            status: "CANCELLED"
                        }
                    }
                }
            },

            include: {
                appointments: true
            }
        });

        return res.status(200).json({
            success: true,
            message: "Appointments updated successfully",
            data: result
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to update appointments"
        });
    }
};


export const deleteAppointment = async (req: Request, res: Response) => {
    try {
        const patientId = Number(req.params.id);
        const appointmentId = Number(req.params.appointmentId);

        // Check whether appointment belongs to this patient
        const appointment = await prisma.appointment.findFirst({
            where: {
                id: appointmentId,
                patientId: patientId
            }
        });

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found for this patient"
            });
        }

        const result = await prisma.patient.update({
            where: {
                id: patientId
            },
            data: {
                appointments: {
                    delete: {
                        id: appointmentId
                    }
                }
            },
            include: {
                appointments: true
            }
        });

        return res.status(200).json({
            success: true,
            message: "Appointment deleted successfully",
            data: result
        });

    } catch (error) {
        console.error("Delete appointment error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete appointment"
        });
    }
};


export const deleteCancelledAppointment = async (
    req: Request,
    res: Response
) => {
    try {
        const patientId = Number(req.params.id);

        const result = await prisma.patient.update({
            where: {
                id: patientId
            },
            data: {
                appointments: {
                    deleteMany: {
                        status: "CANCELLED"
                    }
                }
            },
            include: {
                appointments: true
            }
        });

        return res.status(200).json({
            success: true,
            message: "Cancelled appointments deleted successfully",
            data: result
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete cancelled appointment"
        });
    }
};


export const getPatientWithCompletedAppointmenta = async (req: Request, res: Response) => {
    try {
        const patients = await prisma.patient.findMany({
            where: {
                appointments: {
                    some: {
                        status: "COMPLETED"
                    }

                }
            }
        });
        return res.status(200).json({
            success: true,
            data: patients
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch patients"
        });
    }

};
export const getPatientsWithAllCompletedAppointments = async (
    req: Request,
    res: Response
) => {
    try {
        const patients = await prisma.patient.findMany({
            where: {
                appointments: {
                    some: {},
                    every: {
                        status: "COMPLETED"
                    }
                }
            }
        });

        return res.status(200).json({
            success: true,
            data: patients
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch patients"
        });
    }
};


export const getPatientsWithoutCancelledAppointmensts = async (req: Request, res: Response) => {
    try {
        const patients = await prisma.patient.findMany({
            where: {
                appointments: {
                    none: {
                        status: "CANCELLED"
                    }
                }
            }
        });
        return res.status(200).json({
            success: true,
            data: patients
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch patients"
        });
    }
};

export const getPatiensFromPune = async (req: Request, res: Response) => {
    try {
        const patients = await prisma.patient.findMany({
            where: {
                profile: {
                    is: {
                        address: "Pune"
                    }
                }
            }
        });
        return res.status(200).json({
            success: true,
            data: patients
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch Pune patients"
        });
    }
};

export const getPatientsNotFromPune = async (
    req: Request,
    res: Response
) => {
    try {
        const patients = await prisma.patient.findMany({
            where: {
                profile: {
                    isNot: {
                        address: "Pune"
                    }
                }
            }
        });

        return res.status(200).json({
            success: true,
            data: patients
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch patients"
        });
    }
};

export const connectDoctor = async (req: Request, res: Response) => {
    try {
        const patientId = Number(req.params.id);
        const doctorId = Number(req.params.doctorId);

        const patient = await prisma.patient.update({
            where: { id: patientId },
            data: {
                assignedDoctors: {
                    connect: { id: doctorId }
                }
            },
            include: {
                assignedDoctors: true
            }
        });

        return res.status(200).json({
            success: true,
            message: "Doctor connected successfully",
            data: patient
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to connect doctor",
            error
        });
    }
};


export const disconnectDoctor = async (req: Request, res: Response) => {
    try {
        const patientId = Number(req.params.id);
        const doctorId = Number(req.params.doctorId);

        const patient = await prisma.patient.update({
            where: { id: patientId },
            data: {
                assignedDoctors: {
                    disconnect: { id: doctorId }
                }
            },
            include: {
                assignedDoctors: true
            }
        });
        return res.status(200).json({
            success: true,
            message: "Doctor disconnected successfully",
            data: patient
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to disconnect doctopr",
            error
        });
    }
};

export const createPatientWithDoctor = async (req: Request, res: Response) => {
    try {
        const {
            name, email, age, doctorEmail, doctorName, specialization
        } = req.body;
        const patient = await prisma.patient, create({
            data: {
                name,
                email,
                age,
                assignedDoctors: {
                    connectOrCreate: {
                        where: {
                            email: doctorEmail
                        },
                        create: {
                            name: doctorName,
                            email: doctorEmail,
                            specialization
                        }
                    }
                }
            },
            include: {
                assignedDoctors: true
            }
        });

        return res.status(201).json({
            success: true,
            message: "Patient created successfully",
            data: patient
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to create patient",
            error
        });
    }

};