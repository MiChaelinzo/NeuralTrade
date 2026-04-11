import { pgTable, text, serial, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const tradesTable = pgTable("trades", {
  id: serial("id").primaryKey(),
  pair: text("pair").notNull(),
  side: text("side").notNull(),
  type: text("type").notNull().default("market"),
  quantity: real("quantity").notNull(),
  price: real("price"),
  executedPrice: real("executed_price"),
  status: text("status").notNull().default("pending"),
  pnl: real("pnl"),
  fee: real("fee"),
  strategy: text("strategy").notNull().default("manual"),
  aiSignalId: text("ai_signal_id"),
  krakenOrderId: text("kraken_order_id"),
  tradeIntentHash: text("trade_intent_hash"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertTradeSchema = createInsertSchema(tradesTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertTrade = z.infer<typeof insertTradeSchema>;
export type Trade = typeof tradesTable.$inferSelect;
