import { drizzle } from "drizzle-orm/better-sqlite3"
import Database from "better-sqlite3"
import * as schema from "./schema"
import { migrate } from "drizzle-orm/better-sqlite3/migrator"
import path from "path"
import fs from "fs"

// Initialiser la base de données
let db: ReturnType<typeof drizzle> | null = null

export function getDb() {
  if (!db) {
    // Utiliser un chemin absolu pour la base de données
    const dbPath = path.resolve(process.cwd(), "sqlite.db")
    const sqlite = new Database(dbPath)
    db = drizzle(sqlite, { schema })

    // Vérifier si le dossier de migrations existe et contient des fichiers
    const migrationsFolder = path.resolve(process.cwd(), "lib/db/migrations")
    const journalPath = path.join(migrationsFolder, "meta", "_journal.json")

    // Seulement exécuter les migrations si le journal existe
    if (fs.existsSync(journalPath)) {
      try {
        migrate(db, { migrationsFolder })
        console.log("Migrations appliquées avec succès")
      } catch (error) {
        console.warn("Erreur lors de l'application des migrations:", error)
      }
    } else {
      console.log("Aucune migration trouvée, création directe des tables")
      // Créer les tables directement si aucune migration n'existe
      createTablesDirectly(db)
    }
  }
  return db
}

// Fonction pour créer les tables directement sans migrations
function createTablesDirectly(db: ReturnType<typeof drizzle>) {
  try {
    // Créer les tables définies dans le schéma
    db.run(schema.users.createIfNotExists)
    db.run(schema.appointments.createIfNotExists)
    db.run(schema.medications.createIfNotExists)
    db.run(schema.medicalRecords.createIfNotExists)
    db.run(schema.bloodDonations.createIfNotExists)
    db.run(schema.bloodRequests.createIfNotExists)
    db.run(schema.patients.createIfNotExists)
    console.log("Tables créées avec succès")
  } catch (error) {
    console.error("Erreur lors de la création des tables:", error)
  }
}

// Fonction pour initialiser la base de données avec des données de test
export async function seedDatabase() {
  const db = getDb()

  try {
    // Vérifier si la base de données est déjà initialisée
    const existingUsers = await db.select().from(schema.users).all()
    if (existingUsers.length > 0) {
      console.log("La base de données est déjà initialisée")
      return
    }

    // Insérer les utilisateurs
    const users = [
      {
        id: 1,
        firstName: "John",
        lastName: "Doe",
        email: "patient@example.com",
        password: "password123",
        role: "patient",
        phoneNumber: "+228 90123456",
      },
      {
        id: 2,
        firstName: "Jane",
        lastName: "Smith",
        email: "doctor@example.com",
        password: "password123",
        role: "doctor",
        phoneNumber: "+228 91234567",
      },
      {
        id: 3,
        firstName: "Alice",
        lastName: "Johnson",
        email: "secretary@example.com",
        password: "password123",
        role: "secretary",
        phoneNumber: "+228 92345678",
      },
      {
        id: 4,
        firstName: "Bob",
        lastName: "Brown",
        email: "admin@example.com",
        password: "password123",
        role: "admin",
        phoneNumber: "+228 93456789",
      },
    ]

    await db.insert(schema.users).values(users).run()

    // Insérer les patients
    const patientsData = [
      {
        id: 1,
        firstName: "John",
        lastName: "Doe",
        email: "patient@example.com",
        phoneNumber: "+228 90123456",
        bloodType: "A+",
        height: "175 cm",
        weight: "70 kg",
        allergies: JSON.stringify(["Pénicilline", "Arachides"]),
        chronicConditions: JSON.stringify(["Asthme"]),
        doctorId: 2,
      },
      {
        id: 5,
        firstName: "Marie",
        lastName: "Dupont",
        email: "marie@example.com",
        phoneNumber: "+228 94567890",
        bloodType: "B+",
        height: "165 cm",
        weight: "60 kg",
        allergies: JSON.stringify(["Lactose"]),
        chronicConditions: JSON.stringify([]),
        doctorId: 2,
      },
    ]

    await db.insert(schema.patients).values(patientsData).run()

    // Insérer les rendez-vous
    const appointmentsData = [
      {
        id: "1",
        doctor: "Dr. Kofi Mensah",
        specialty: "Médecine générale",
        date: "2023-06-15",
        time: "10:00",
        type: "Consultation générale",
        location: "Centre Médical de Lomé",
        mode: "in-person",
        status: "scheduled",
        patientId: 1,
      },
      {
        id: "2",
        doctor: "Dr. Ama Diallo",
        specialty: "Cardiologie",
        date: "2023-06-20",
        time: "14:30",
        type: "Suivi cardiologique",
        location: "Hôpital Universitaire de Lomé",
        mode: "in-person",
        status: "scheduled",
        patientId: 1,
      },
      {
        id: "3",
        doctor: "Dr. Kofi Mensah",
        specialty: "Médecine générale",
        date: "2023-05-10",
        time: "09:15",
        type: "Consultation générale",
        location: "Centre Médical de Lomé",
        mode: "in-person",
        notes: "Prescription d'antibiotiques pour une infection respiratoire.",
        status: "completed",
        patientId: 1,
      },
    ]

    await db.insert(schema.appointments).values(appointmentsData).run()

    // Insérer les médicaments
    const medicationsData = [
      {
        id: "1",
        name: "Paracétamol",
        dosage: "500mg",
        frequency: "3 fois par jour",
        startDate: "2023-06-01",
        endDate: "2023-06-15",
        withFood: true,
        notes: "Prendre après les repas",
        status: "active",
        adherence: 90,
        patientId: 1,
      },
      {
        id: "2",
        name: "Amoxicilline",
        dosage: "250mg",
        frequency: "2 fois par jour",
        startDate: "2023-06-05",
        endDate: "2023-06-12",
        withFood: false,
        notes: "Prendre à jeun",
        status: "active",
        adherence: 100,
        patientId: 1,
      },
    ]

    await db.insert(schema.medications).values(medicationsData).run()

    // Insérer les dossiers médicaux
    const medicalRecordsData = [
      {
        id: "1",
        type: "consultation",
        date: "2023-05-15",
        doctor: "Dr. Kofi Mensah",
        specialty: "Médecine générale",
        diagnosis: "Infection respiratoire",
        notes: "Prescription d'antibiotiques pour 7 jours. Repos recommandé.",
        patientId: 1,
      },
      {
        id: "2",
        type: "test",
        date: "2023-05-16",
        doctor: "Dr. Kofi Mensah",
        specialty: "Médecine générale",
        diagnosis: "Analyse de sang",
        notes: "Légère anémie. Supplémentation en fer recommandée.",
        documentUrl: "#",
        patientId: 1,
      },
    ]

    await db.insert(schema.medicalRecords).values(medicalRecordsData).run()

    // Insérer les dons de sang
    const bloodDonationsData = [
      {
        id: "1",
        date: "2023-05-10",
        location: "Centre de Transfusion Sanguine de Lomé",
        bloodType: "A+",
        status: "completed",
        donorId: 1,
      },
      {
        id: "2",
        date: "2023-06-20",
        location: "Hôpital Universitaire de Lomé",
        bloodType: "A+",
        status: "scheduled",
        donorId: 1,
      },
    ]

    await db.insert(schema.bloodDonations).values(bloodDonationsData).run()

    // Insérer les demandes de sang
    const bloodRequestsData = [
      {
        id: "1",
        bloodType: "A+",
        hospital: "Hôpital Universitaire de Lomé",
        urgency: "high",
        date: "2023-06-14",
        quantity: "3 unités",
        patientType: "Adulte",
        reason: "Intervention chirurgicale",
        status: "active",
        contactPerson: "Dr. Kofi Mensah",
        contactPhone: "+228 90123456",
        requesterId: 2,
      },
      {
        id: "2",
        bloodType: "O-",
        hospital: "Centre Médical de Kara",
        urgency: "medium",
        date: "2023-06-18",
        quantity: "2 unités",
        patientType: "Enfant",
        reason: "Anémie sévère",
        status: "active",
        contactPerson: "Dr. Ama Diallo",
        contactPhone: "+228 91234567",
        requesterId: 2,
      },
    ]

    await db.insert(schema.bloodRequests).values(bloodRequestsData).run()

    console.log("Base de données initialisée avec succès")
  } catch (error) {
    console.error("Erreur lors de l'initialisation des données:", error)
    throw error
  }
}

// Ajouter une fonction pour fermer la connexion à la base de données
export function closeDb() {
  if (db) {
    const sqlite = db.driver as any
    if (sqlite && typeof sqlite.close === "function") {
      sqlite.close()
    }
    db = null
  }
}

// Ajouter un gestionnaire pour fermer la connexion lors de la fermeture de l'application
if (typeof window !== "undefined") {
  window.addEventListener("beforeunload", () => {
    closeDb()
  })
}
