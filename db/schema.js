import { pgTable, serial, varchar, timestamp } from "drizzle-orm/pg-core";

export const eusers = pgTable("eusers", {
    id: serial("id").primaryKey(),
    name: varchar("name", {length: 255}).notNull(),
    email: varchar("email", {length: 255}).notNull().unique(),
    password: varchar("password", {length: 255}).notNull(),
    created_at: timestamp("created_at").notNull().defaultNow(),
});
