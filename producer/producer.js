// this is the api which will request the mail

import { kafkaClient } from "../config/kafka.js";

const producer = kafkaClient.producer();

async function sendEmailEvent() {
    await producer.connect();

    const event = {
        type: "SEND_EMAIL",
        to: "abhay.24305@knit.ac.in",
        subject: "welcome!",
        body: "Hello! This email was send via kafka",
    }
    await producer.send({
        topic: "email-notifications",
        messages: [
            {
                key: event.to,
                value: JSON.stringify(event)
            }

        ]
    });

    console.log("Email event published");
    await producer.disconnect();
};

sendEmailEvent();







