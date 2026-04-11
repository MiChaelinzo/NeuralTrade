import { pgTable, text, serial, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const attestationsTable = pgTable("attestations", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(),
  hash: text("hash").notNull(),
  signature: text("signature").notNull(),
  tradeId: integer("trade_id"),
  data: text("data").notNull().default("{}"),
  validatorAddress: text("validator_address"),
  score: real("score"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertAttestationSchema = createInsertSchema(attestationsTable).omit({ id: true, createdAt: true });
export type InsertAttestation = z.infer<typeof insertAttestationSchema>;
export type Attestation = typeof attestationsTable.$inferSelect;
