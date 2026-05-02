import axios from "axios";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import { Log } from "../logging_middleware/log.js";

dotenv.config({ path: fileURLToPath(new URL(".env", import.meta.url)) });

const run = async () => {
  try {
    await Log("backend", "info", "service", "Fetching notifications");

    const res = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${process.env.TOKEN}`
        }
      }
    );

    const notifications = res.data.notifications;

    const weight = {
      Placement: 3,
      Result: 2,
      Event: 1
    };

    const sorted = notifications.sort((a, b) => {
      if (weight[b.Type] !== weight[a.Type]) {
        return weight[b.Type] - weight[a.Type];
      }
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    const top10 = sorted.slice(0, 10);

    console.log("Top Notifications:");
    console.log(top10);

    await Log("backend", "info", "service", "Sorting completed");
  } catch (err) {
    await Log("backend", "error", "handler", err.message);
  }
};

run();
