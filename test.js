import { kafkaClient } from "./config/kafka.js";

const producer = kafkaClient.producer();

async function test() {
    await producer.connect();
    console.log("✅ Connected to Kafka");
    await producer.disconnect();
}

test();
