import { defineConfig } from "drizzle-kit";
import  {readConfig } from "./src/config.ts"
import path from "path";

const config = readConfig()

export default defineConfig({
  schema: "src/lib/db/schema.ts",
  out: "src/lib/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: config.dbUrl,
  },
});