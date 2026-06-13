import { schema } from "@/db/schema"
import { env } from "@/env"
import { drizzle } from "drizzle-orm/bun-sql"

export const db = drizzle(env.DATABASE_URL, {
  schema: schema
})
