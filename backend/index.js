import { setServers } from "node:dns";
import "dotenv/config";
import app from "./app.js";
import connectDB from "./util/db.js";

const port = Number(process.env.PORT) || 5000;

async function start() {
  try {
    if (process.env.MONGO_DNS_SERVERS) {
      const dnsServers = process.env.MONGO_DNS_SERVERS
        .split(",")
        .map((server) => server.trim());

      setServers(dnsServers);
    }

    await connectDB();

    app.listen(port, () => {
      console.log(`Zenvix API listening on port ${port}`);
    });
  } catch (error) {
    console.error("Unable to start Zenvix API:", error.message);
    process.exitCode = 1;
  }
}

start();
