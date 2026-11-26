import { Client } from "pg";
import app from "./app";
import envVars from "./config/env-vars";

const client = new Client({
  connectionString: envVars.DATABASE_URL,
});

const main = () => {
  app.listen(envVars.PORT, async () => {
    console.log(`Server is running on port ${envVars.PORT}`);

    try {
      await client.connect();
      console.log("Database connected successfully!");
    } catch (error) {
      console.error("Database connection failed:", error);
    }
  });
};

main();
