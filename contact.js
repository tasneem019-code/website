const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const sendEmail = require("../utils/sendEmail");

router.post("/", async (req,res)=>{
    try{
        const {name,email,whatsapp,serviceType,details} = req.body;
        const contact = new Contact({name,email,whatsapp,serviceType,details});
        await contact.save();

        await sendEmail({
            to: process.env.EMAIL_USER,
            subject: `New ${serviceType} request`,
            html: `<p>Name: ${name}</p><p>Email: ${email}</p><p>WhatsApp: ${whatsapp}</p><p>Details: ${details}</p>`
        });

        res.status(201).json({message: "Contact saved & email sent ✅"});
    }catch(err){
        console.error(err);
        res.status(500).json({error: "Server Error"});
    }
});

module.exports = router;
