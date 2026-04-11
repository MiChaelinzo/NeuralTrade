import { pgTable, text, serial, timestamp, real, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const agentConfigTable = pgTable("agent_config", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().default("NeuralTrade Agent"),
  strategy: text("strategy").notNull().default("momentum"),
  tradingPairs: text("trading_pairs").array().notNull().default(["XBT/USD", "ETH/USD"]),
  maxPositionSize: real("max_position_size").notNull().default(1000),
  tradeFrequency: text("trade_frequency").notNull().default("medium"),
  aiModel: text("ai_model").notNull().default("gpt-4o"),
  krakenApiKey: text("kraken_api_key"),
  autoTrade: boolean("auto_trade").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertAgentConfigSchema = createInsertSchema(agentConfigTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertAgentConfig = z.infer<typeof insertAgentConfigSchema>;
export type AgentConfig = typeof agentConfigTable.$inferSelect;
