"use client";

import { useEffect } from "react";
import { openDatabase } from "@/db/database";

export default function DatabaseTester() {
    useEffect(() => {
        openDatabase();
    }, []);

    return (
        <div>
            <h2>Database Tester</h2>
            <p>Open the browser console.</p>
        </div>
    );
}