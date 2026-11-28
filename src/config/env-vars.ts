import dotenv from "dotenv";
import path from "path";

dotenv.config({path: path.join(process.cwd(), ".env")});

type EnvVars = {
    PORT: string;
    DATABASE_URL: string;
    BCRYPT_SALT: string
};

const envVars: EnvVars = {
    PORT: process.env.PORT as string,
    DATABASE_URL: process.env.DATABASE_URL as string,
    BCRYPT_SALT: process.env.BCRYPT_SALT as string
};

export default envVars;