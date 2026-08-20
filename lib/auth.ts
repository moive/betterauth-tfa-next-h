import { betterAuth } from "better-auth";
import { Pool } from "pg";

export const auth = betterAuth({
  // Plugins
  plugins: [],

  // Database
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: true,
  }),

  // Email providers
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },

  // Providers
});
