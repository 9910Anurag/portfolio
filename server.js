const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Serve your contact.html (optional)
app.use(express.static(__dirname));

// POST route to handle form submission
app.post('/contact', (req, res) => {
    const { name, email, subject, message } = req.body;

    // Create transporter
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: '9910anurag@gmail.com',            // your Gmail
            pass: 'mpss shpu fohi qhhx'  // Gmail App Password
        }
    });

    // Mail options
    let mailOptions = {
        from: `"Portfolio Contact" <9910anurag@gmail.com>`,    // sender from form
        to: '9910anurag@gmail.com',      // receiver
        subject: subject,
        html: `
            <h2>New Message from Portfolio Contact Form</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong> ${message}</p>
        `
    };

    // Send email
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log(error);
            return res.status(500).send({ success: false, message: 'Email failed to send.' });
        } else {
            console.log('Email sent: ' + info.response);
            return res.send({ success: true, message: 'Your message has been sent. Thank you!' });
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
