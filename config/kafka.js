import { Kafka } from "kafkajs";
import fs from 'fs'

export const kafkaClient = new Kafka({
    clientId: "email-demo",
    brokers: ["localhost:9092"],

});