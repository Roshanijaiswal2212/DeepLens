import dotenv from "dotenv";
dotenv.config();

const { JWT_USER_PASSWORD } = process.env;

if (!JWT_USER_PASSWORD) {
  throw new Error("Missing JWT_USER_PASSWORD in environment variables");
}

export default {
  JWT_USER_PASSWORD
};