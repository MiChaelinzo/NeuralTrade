import { pgTable, text, serial, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const riskLimitsTable = pgTable("risk_limits", {
  id: serial("id").primaryKey(),
  maxDailyLoss: real("max_daily_loss").notNull().default(500),
  maxDrawdown: real("max_drawdown").notNull().default(10),
  maxPositionSize: real("max_position_size").notNull().default(1000),
  maxLeverage: real("max_leverage").notNull().default(3),
  maxOpenPositions: integer("max_open_positions").notNull().default(5),
  stopLossDefault: real("stop_loss_default").notNull().default(2),
  takeProfitDefault: real("take_profit_default").notNull().default(4),
  dailyTradeLimit: integer("daily_trade_limit").notNull().default(20),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertRiskLimitsSchema = createInsertSchema(riskLimitsTable).omit({ id: true, updatedAt: true });
export type InsertRiskLimits = z.infer<typeof insertRiskLimitsSchema>;
export type RiskLimits = typeof riskLimitsTable.$inferSelect;
