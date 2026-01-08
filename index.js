import express from 'express'
import { sendEmail } from './services/emailservice.js';
const app = express();




app.listen(3000, () => {
    console.log("App is running on 3000");
})