
import kafka, { kafkaEnabled } from "./kafka.js";

let client = null;
let connected = false;

if (kafkaEnabled && kafka) {
    client = kafka.producer();
}

const producer = {
    async connect() {
        if (!client) {
            console.log("Kafka disabled - skipping producer");
            return;
        }

        try {
            await client.connect();
            connected = true;
            console.log("Kafka producer connected successfully!");
        } catch (error) {
            connected = false;
            console.error("Kafka producer unavailable:", error.message);
        }
    },

    async send(payload) {
        if (!connected || !client) {
            return [];
        }

        try {
            return await client.send(payload);
        } catch (error) {
            console.error("Kafka message skipped:", error.message);
            return [];
        }
    },

    async disconnect() {
        if (connected && client) {
            await client.disconnect();
            connected = false;
        }
    }
};

if (kafkaEnabled) {
    await producer.connect();
}

export default producer;
