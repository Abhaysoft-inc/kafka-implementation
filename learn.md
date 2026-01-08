API->kafka -> email service -> email sent

api produces an event -> send this email

kafka stores and delivers
email service consumes the event and sends

import { Kafka } from "kafkajs";

export const kafka = new Kafka({
  clientId: "email-demo",
  brokers: ["localhost:9092"],
});

