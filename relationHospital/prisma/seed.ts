
import "dotenv/config";

import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {

    console.log("Starting database seeding...");

    // 1. Create Doctors
    const doctor1 = await prisma.doctor.upsert({
        where: { email: "amit@hospital.com" },
        update: {},
        create: {
            name: "Dr. Amit",
            email: "amit@hospital.com",
            specialization: "Cardiologist"
        }
    });

    const doctor2 = await prisma.doctor.upsert({
        where: { email: "sneha@hospital.com" },
        update: {},
        create: {
            name: "Dr. Sneha",
            email: "sneha@hospital.com",
            specialization: "Neurologist"
        }
    });

    const doctor3 = await prisma.doctor.upsert({
        where: { email: "raj@hospital.com" },
        update: {},
        create: {
            name: "Dr. Raj",
            email: "raj@hospital.com",
            specialization: "Dermatologist"
        }
    });

    // 2. Create Patients with Profiles
    const patient1 = await prisma.patient.upsert({
        where: { email: "rahul@gmail.com" },
        update: {},
        create: {
            name: "Rahul",
            email: "rahul@gmail.com",
            age: 25,
            profile: {
                create: {
                    phone: "9876543210",
                    address: "Pune"
                }
            }
        }
    });

    const patient2 = await prisma.patient.upsert({
        where: { email: "priya@gmail.com" },
        update: {},
        create: {
            name: "Priya",
            email: "priya@gmail.com",
            age: 28,
            profile: {
                create: {
                    phone: "9876543211",
                    address: "Mumbai"
                }
            }
        }
    });

    const patient3 = await prisma.patient.upsert({
        where: { email: "amit.patient@gmail.com" },
        update: {},
        create: {
            name: "Amit",
            email: "amit.patient@gmail.com",
            age: 30,
            profile: {
                create: {
                    phone: "9876543212",
                    address: "Nashik"
                }
            }
        }
    });

    // 3. Create Appointments
    const appointment1 = await prisma.appointment.upsert({
        where: { id: 1001 },
        update: {},
        create: {
            id: 1001,
            reason: "Fever",
            status: "COMPLETED",
            patientId: patient1.id,
            doctorId: doctor1.id
        }
    });

    const appointment2 = await prisma.appointment.upsert({
        where: { id: 1002 },
        update: {},
        create: {
            id: 1002,
            reason: "Headache",
            status: "PENDING",
            patientId: patient1.id,
            doctorId: doctor2.id
        }
    });

    const appointment3 = await prisma.appointment.upsert({
        where: { id: 1003 },
        update: {},
        create: {
            id: 1003,
            reason: "Skin allergy",
            status: "COMPLETED",
            patientId: patient2.id,
            doctorId: doctor3.id
        }
    });

    const appointment4 = await prisma.appointment.upsert({
        where: { id: 1004 },
        update: {},
        create: {
            id: 1004,
            reason: "Regular checkup",
            status: "CANCELLED",
            patientId: patient3.id,
            doctorId: doctor1.id
        }
    });

    // 4. Create Prescriptions
    await prisma.prescription.createMany({
        data: [
            {
                medicineName: "Paracetamol",
                dosage: "500mg",
                appointmentId: appointment1.id
            },
            {
                medicineName: "Ibuprofen",
                dosage: "200mg",
                appointmentId: appointment1.id
            },
            {
                medicineName: "Cetirizine",
                dosage: "10mg",
                appointmentId: appointment3.id
            },
            {
                medicineName: "Vitamin D",
                dosage: "1000 IU",
                appointmentId: appointment4.id
            }
        ],
        skipDuplicates: true
    });

    console.log("Database seeding completed successfully!");
}

main()
    .catch((error) => {
        console.error("Seeding failed:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
