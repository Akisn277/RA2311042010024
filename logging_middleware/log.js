import axios from "../notification_app_be/node_modules/axios/index.js";
import dotenv from "../notification_app_be/node_modules/dotenv/lib/main.js";
import { fileURLToPath } from "node:url";

dotenv.config({ path: fileURLToPath(new URL("../notification_app_be/.env", import.meta.url)) });

export const Log = async (stack, level, pkg, message) => {
  try {
    await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.TOKEN}`
        }
      }
    );
  } catch (err) {
    console.error("Log failed");
  }
};
