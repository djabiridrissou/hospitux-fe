import { eq } from "drizzle-orm"
import { getDb } from "./index"
import * as schema from "./schema"
import type {
  Appointment,
  Medication,
  MedicalRecord,
  BloodDonation,
  BloodRequest,
  Patient,
} from "@/contexts/app-context"

// CRUD operations for users
export async function getUsers() {
  const db = getDb()
  return db.select().from(schema.users).all()
}

export async function getUserByEmail(email: string) {
  const db = getDb()
  return db.select().from(schema.users).where(eq(schema.users.email, email)).get()
}

export async function getUserById(id: number) {
  const db = getDb()
  return db.select().from(schema.users).where(eq(schema.users.id, id)).get()
}

export async function addUser(user: Omit<typeof schema.users.$inferInsert, "id">) {
  const db = getDb()
  const id = Date.now()
  return db
    .insert(schema.users)
    .values({ ...user, id })
    .run()
}

export async function updateUser(id: number, user: Partial<typeof schema.users.$inferInsert>) {
  const db = getDb()
  return db.update(schema.users).set(user).where(eq(schema.users.id, id)).run()
}

export async function deleteUser(id: number) {
  const db = getDb()
  return db.delete(schema.users).where(eq(schema.users.id, id)).run()
}

// CRUD operations for appointments
export async function getAppointments() {
  const db = getDb()
  return db.select().from(schema.appointments).all()
}

export async function getAppointmentsByPatient(patientId: number) {
  const db = getDb()
  return db.select().from(schema.appointments).where(eq(schema.appointments.patientId, patientId)).all()
}

export async function getAppointmentById(id: string) {
  const db = getDb()
  return db.select().from(schema.appointments).where(eq(schema.appointments.id, id)).get()
}

export async function addAppointment(appointment: Omit<Appointment, "id">) {
  const db = getDb()
  const id = Date.now().toString()
  return db
    .insert(schema.appointments)
    .values({ ...appointment, id })
    .run()
}

export async function updateAppointment(id: string, appointment: Partial<Appointment>) {
  const db = getDb()
  return db.update(schema.appointments).set(appointment).where(eq(schema.appointments.id, id)).run()
}

export async function deleteAppointment(id: string) {
  const db = getDb()
  return db.delete(schema.appointments).where(eq(schema.appointments.id, id)).run()
}

// CRUD operations for medications
export async function getMedications() {
  const db = getDb()
  return db.select().from(schema.medications).all()
}

export async function getMedicationsByPatient(patientId: number) {
  const db = getDb()
  return db.select().from(schema.medications).where(eq(schema.medications.patientId, patientId)).all()
}

export async function getMedicationById(id: string) {
  const db = getDb()
  return db.select().from(schema.medications).where(eq(schema.medications.id, id)).get()
}

export async function addMedication(medication: Omit<Medication, "id">) {
  const db = getDb()
  const id = Date.now().toString()
  return db
    .insert(schema.medications)
    .values({ ...medication, id })
    .run()
}

export async function updateMedication(id: string, medication: Partial<Medication>) {
  const db = getDb()
  return db.update(schema.medications).set(medication).where(eq(schema.medications.id, id)).run()
}

export async function deleteMedication(id: string) {
  const db = getDb()
  return db.delete(schema.medications).where(eq(schema.medications.id, id)).run()
}

// CRUD operations for medical records
export async function getMedicalRecords() {
  const db = getDb()
  return db.select().from(schema.medicalRecords).all()
}

export async function getMedicalRecordsByPatient(patientId: number) {
  const db = getDb()
  return db.select().from(schema.medicalRecords).where(eq(schema.medicalRecords.patientId, patientId)).all()
}

export async function getMedicalRecordById(id: string) {
  const db = getDb()
  return db.select().from(schema.medicalRecords).where(eq(schema.medicalRecords.id, id)).get()
}

export async function addMedicalRecord(record: Omit<MedicalRecord, "id">) {
  const db = getDb()
  const id = Date.now().toString()
  return db
    .insert(schema.medicalRecords)
    .values({ ...record, id })
    .run()
}

export async function updateMedicalRecord(id: string, record: Partial<MedicalRecord>) {
  const db = getDb()
  return db.update(schema.medicalRecords).set(record).where(eq(schema.medicalRecords.id, id)).run()
}

export async function deleteMedicalRecord(id: string) {
  const db = getDb()
  return db.delete(schema.medicalRecords).where(eq(schema.medicalRecords.id, id)).run()
}

// CRUD operations for blood donations
export async function getBloodDonations() {
  const db = getDb()
  return db.select().from(schema.bloodDonations).all()
}

export async function getBloodDonationsByDonor(donorId: number) {
  const db = getDb()
  return db.select().from(schema.bloodDonations).where(eq(schema.bloodDonations.donorId, donorId)).all()
}

export async function getBloodDonationById(id: string) {
  const db = getDb()
  return db.select().from(schema.bloodDonations).where(eq(schema.bloodDonations.id, id)).get()
}

export async function addBloodDonation(donation: Omit<BloodDonation, "id">) {
  const db = getDb()
  const id = Date.now().toString()
  return db
    .insert(schema.bloodDonations)
    .values({ ...donation, id })
    .run()
}

export async function updateBloodDonation(id: string, donation: Partial<BloodDonation>) {
  const db = getDb()
  return db.update(schema.bloodDonations).set(donation).where(eq(schema.bloodDonations.id, id)).run()
}

export async function deleteBloodDonation(id: string) {
  const db = getDb()
  return db.delete(schema.bloodDonations).where(eq(schema.bloodDonations.id, id)).run()
}

// CRUD operations for blood requests
export async function getBloodRequests() {
  const db = getDb()
  return db.select().from(schema.bloodRequests).all()
}

export async function getBloodRequestsByRequester(requesterId: number) {
  const db = getDb()
  return db.select().from(schema.bloodRequests).where(eq(schema.bloodRequests.requesterId, requesterId)).all()
}

export async function getBloodRequestById(id: string) {
  const db = getDb()
  return db.select().from(schema.bloodRequests).where(eq(schema.bloodRequests.id, id)).get()
}

export async function addBloodRequest(request: Omit<BloodRequest, "id">) {
  const db = getDb()
  const id = Date.now().toString()
  return db
    .insert(schema.bloodRequests)
    .values({ ...request, id })
    .run()
}

export async function updateBloodRequest(id: string, request: Partial<BloodRequest>) {
  const db = getDb()
  return db.update(schema.bloodRequests).set(request).where(eq(schema.bloodRequests.id, id)).run()
}

export async function deleteBloodRequest(id: string) {
  const db = getDb()
  return db.delete(schema.bloodRequests).where(eq(schema.bloodRequests.id, id)).run()
}

// CRUD operations for patients
export async function getPatients() {
  const db = getDb()
  const patientsData = await db.select().from(schema.patients).all()

  // Convertir les chaînes JSON en objets JavaScript
  return patientsData.map((patient) => ({
    ...patient,
    allergies: patient.allergies ? JSON.parse(patient.allergies) : [],
    chronicConditions: patient.chronicConditions ? JSON.parse(patient.chronicConditions) : [],
  }))
}

export async function getPatientsByDoctor(doctorId: number) {
  const db = getDb()
  const patientsData = await db.select().from(schema.patients).where(eq(schema.patients.doctorId, doctorId)).all()

  // Convertir les chaînes JSON en objets JavaScript
  return patientsData.map((patient) => ({
    ...patient,
    allergies: patient.allergies ? JSON.parse(patient.allergies) : [],
    chronicConditions: patient.chronicConditions ? JSON.parse(patient.chronicConditions) : [],
  }))
}

export async function getPatientById(id: number) {
  const db = getDb()
  const patient = await db.select().from(schema.patients).where(eq(schema.patients.id, id)).get()

  if (!patient) return null

  // Convertir les chaînes JSON en objets JavaScript
  return {
    ...patient,
    allergies: patient.allergies ? JSON.parse(patient.allergies) : [],
    chronicConditions: patient.chronicConditions ? JSON.parse(patient.chronicConditions) : [],
  }
}

export async function addPatient(patient: Omit<Patient, "id">) {
  const db = getDb()
  const id = Date.now()

  // Convertir les tableaux en chaînes JSON
  const patientData = {
    ...patient,
    allergies: patient.allergies ? JSON.stringify(patient.allergies) : null,
    chronicConditions: patient.chronicConditions ? JSON.stringify(patient.chronicConditions) : null,
  }

  return db
    .insert(schema.patients)
    .values({ ...patientData, id })
    .run()
}

export async function updatePatient(id: number, patient: Partial<Patient>) {
  const db = getDb()

  // Convertir les tableaux en chaînes JSON si présents
  const patientData: any = { ...patient }
  if (patient.allergies) {
    patientData.allergies = JSON.stringify(patient.allergies)
  }
  if (patient.chronicConditions) {
    patientData.chronicConditions = JSON.stringify(patient.chronicConditions)
  }

  return db.update(schema.patients).set(patientData).where(eq(schema.patients.id, id)).run()
}

export async function deletePatient(id: number) {
  const db = getDb()
  return db.delete(schema.patients).where(eq(schema.patients.id, id)).run()
}
