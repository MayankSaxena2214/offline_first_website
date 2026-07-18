// src/db/database.js

export function openDatabase() {
    console.log("Opening database...");

    const request = indexedDB.open("NotesDB", 1);

    request.onupgradeneeded = (event) => {
        console.log("Upgrade Needed");

        const db = event.target.result;

        console.log("Database Created:", db.name);
    };

    request.onsuccess = (event) => {
        const db = event.target.result;

        console.log("Database Opened Successfully");
        console.log("Database Name:", db.name);
        console.log("Version:", db.version);
    };

    request.onerror = () => {
        console.log("Failed to open database");
    };
}