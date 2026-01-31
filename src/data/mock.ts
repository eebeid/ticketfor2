import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/data/db.json');

function readDb() {
    if (!fs.existsSync(DB_PATH)) {
        return { users: [], trips: [] };
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
}

function writeDb(data: any) {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export function getTrips() {
    return readDb().trips;
}

export function getUsers() {
    return readDb().users;
}

export function getTrip(id: string) {
    const { trips, users } = readDb();
    const trip = trips.find((t: any) => t.id === id);
    if (!trip) return null;
    const creator = users.find((u: any) => u.id === trip.creatorId);
    return { ...trip, creator };
}

export function addTrip(trip: any) {
    const db = readDb();
    const newTrip = {
        ...trip,
        id: `t${Date.now()}`, // Simple unique ID
        creatorId: 'u1', // Default to first user for MVP
        imageUrl: '/images/hero.png' // Default image
    };
    db.trips.push(newTrip);
    writeDb(db);
    return newTrip;
}

export function getUser(id: string) {
    const { users } = readDb();
    return users.find((u: any) => u.id === id);
}

export function updateUser(id: string, data: any) {
    const db = readDb();
    const userIndex = db.users.findIndex((u: any) => u.id === id);
    if (userIndex === -1) return null;

    db.users[userIndex] = { ...db.users[userIndex], ...data };
    writeDb(db);
    return db.users[userIndex];
}

export function joinTrip(userId: string, tripId: string) {
    const db = readDb();
    const userIndex = db.users.findIndex((u: any) => u.id === userId);
    const tripIndex = db.trips.findIndex((t: any) => t.id === tripId);

    if (userIndex === -1 || tripIndex === -1) return { success: false, error: 'User or Trip not found' };

    // Initialize arrays if they don't exist
    if (!db.users[userIndex].bookedTripIds) db.users[userIndex].bookedTripIds = [];
    if (!db.trips[tripIndex].participantIds) db.trips[tripIndex].participantIds = [];

    // Check if already joined
    if (db.users[userIndex].bookedTripIds.includes(tripId)) {
        return { success: false, error: 'Already joined' };
    }

    db.users[userIndex].bookedTripIds.push(tripId);
    db.trips[tripIndex].participantIds.push(userId);

    writeDb(db);
    return { success: true };
}

export function getUserTrips(userId: string) {
    const { users, trips } = readDb();
    const user = users.find((u: any) => u.id === userId);

    if (!user || !user.bookedTripIds) return [];

    return trips.filter((t: any) => user.bookedTripIds.includes(t.id));
}
