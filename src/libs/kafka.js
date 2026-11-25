
import fs from "node:fs";
import { Kafka } from "kafkajs";

export const kafkaEnabled = process.env.KAFKA_ENABLED === "true";

let kafka = null;

if (kafkaEnabled) {
    const isProduction = process.env.NODE_ENV === "production";

    if (!process.env.KAFKA_BROKER) {
        throw new Error("KAFKA_BROKER is required when Kafka is enabled");
    }

    kafka = new Kafka({
        clientId: "geofind",
        brokers: [process.env.KAFKA_BROKER],

        ...(isProduction && {
            ssl: {
                ca: [
                    fs.readFileSync("./certs/ca.pem", "utf-8"),
                ],
            },
            sasl: {
                mechanism: "plain",
                username: process.env.KAFKA_USERNAME,
                password: process.env.KAFKA_PASSWORD,
            },
        }),
    });
} else {
    console.log("Kafka disabled - running without event streaming");
}

export default kafka;
