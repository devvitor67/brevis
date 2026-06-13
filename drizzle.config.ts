import { env } from "@/env"
import { defineConfig } from "drizzle-kit"

export default defineConfig({
  dialect: "postgresql",
  out: "./src/db/drizzle",
  schema: "./src/db/schema/**",
  casing: "snake_case",
  dbCredentials: {
    url: env.DATABASE_URL
  }
})
