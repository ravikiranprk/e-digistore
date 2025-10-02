"use server";

import { db } from "@/db/drizzle";
import { eusers } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getUsers() {
    try {
        const users = await db.select().from(eusers);
        return users;
    } catch(error) {
        console.log(error);
        return { message: "Failed to fetch users!" };
    }
}

export async function getUserById(id) {
    try {
        const user = await db.select().from(eusers).where(eq(eusers.id, id));
        return user;
    } catch (error) {
        console.log(error);
        return { message: "Failed to get user by id" };
    }
}

export async function getUserByEmail(email) {
    try {
        const user = await db.select().from(eusers).where(eq(eusers.email, email));
        return user;
    } catch (error) {
        console.log(error);
        return { message: "Failed to find a user with this email!" };
    }
}

export async function createUser(user) {
    try {
        const { email, password } = await user;
        const newUser = await db.insert(eusers).values({ email, password });
        return { message: "User created successfully!" };
    } catch (error) {
        console.log(error);
        return { message: "Failed to create a new user" };
    }
}
