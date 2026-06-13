import { date, pgTable, text } from "drizzle-orm/pg-core"
import { createId } from "@paralleldrive/cuid2"

export const links = pgTable("links", {
  id: text()
    .$default(() => createId())
    .primaryKey(),
  slug: text().unique().notNull(),
  destination: text().notNull(),
  created_at: date().defaultNow().notNull()
})
