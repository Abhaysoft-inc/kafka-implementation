import { kafkaClient } from "../config/kafka.js";
import fs from 'fs';
import path from 'path';

const consumer = kafkaClient.consumer({
    groupId: "email-service"
});

async function start() {
    await consumer.connect();

    await consumer.subscribe({
        topic: "email-notifications",
        fromBeginning: true  // This will read old messages too
    });

    console.log(`Email Service started`);

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log('\n=== NEW MESSAGE RECEIVED ===');
            console.log('Topic:', topic);
            console.log('Partition:', partition);
            // console.log('Raw message value:', message.value);
            console.log('Message as string:', message.value.toString());

            try {
                const event = JSON.parse(message.value.toString());

                console.log('Parsed event:', event);

                const emailData = {
                    from: "KAFKA",
                    to: event.to,
                    subject: event.subject,
                    text: event.body,
                };

                const filePath = path.join(process.cwd(), 'a.txt');
                console.log('Writing to file:', filePath);

                fs.writeFileSync(filePath, JSON.stringify(emailData, null, 2));

                console.log("✅ File written successfully!");
                console.log('File exists:', fs.existsSync(filePath));

            } catch (error) {
                console.error('❌ Error processing message:', error);
                console.error('Stack:', error.stack);
            }
        }
    })
}

start().catch(console.error);