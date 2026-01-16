import { defineConfig } from "prisma/config";
import { config } from "dotenv";

// Load environment variables
config({ path: ".env.local" });

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Use DIRECT_URL for migrations and db push (não usar pgbouncer)
    url: process.env.DIRECT_URL!,
  },
});
