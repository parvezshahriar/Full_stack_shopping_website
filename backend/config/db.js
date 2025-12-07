import {neon} from "@neondatabase/serverless"
import dotenv from "dotenv"
dotenv.config();

const{PGHOST,PGUSER,PGPASSWORD,PGDATABASE} = process.env;
//create a sql connection using our own variables
export const sql = neon(
    `postgres://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require&channel_binding=require`
);