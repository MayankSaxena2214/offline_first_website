// src/db/database.js

export function openDatabase() {
    console.log("Opening database...");

    const request = indexedDB.open("NotesDB", 3);

    request.onupgradeneeded = (event) => {
        console.log("Upgrade Needed");

        const db = event.target.result;

        if (!db.objectStoreNames.contains("notes")) {
            db.createObjectStore("notes", {
                keyPath: "id",
                autoIncrement: true,
            });
        }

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