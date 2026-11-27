import dotenv from "dotenv";
import path from "path";

dotenv.config({path: path.join(process.cwd(), ".env")});

type EnvVars = {
    PORT: string;
    DATABASE_URL: string;
};

const envVars: EnvVars = {
    PORT: process.env.PORT as string,
    DATABASE_URL: process.env.DATABASE_URL as string
};

export default envVars;