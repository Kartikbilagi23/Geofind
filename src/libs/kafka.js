import fs from "node:fs";
import { Kafka } from "kafkajs";

const isProduction = process.env.NODE_ENV === "production";

const kafka = new Kafka({
    clientId: "geofind",
    brokers: [process.env.KAFKA_BROKER],
    ...(isProduction && {
        ssl: {
            ca: [fs.readFileSync("./certs/ca.pem", "utf-8")],
        },
        sasl: {
            mechanism: "plain",
            username: process.env.KAFKA_USERNAME,
            password: process.env.KAFKA_PASSWORD,
        },
    }),
});

export default kafka;