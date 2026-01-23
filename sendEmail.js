// const nodemailer = require('nodemailer');

// // 1. Create transporter
// let transporter = nodemailer.createTransport({
//   service: 'gmail', // or another email service
//   auth: {
//     user: 'anuragpathak17102003@gmail.com', // your email
//     pass: 'rlpn ldeu jbux xfbg'     // Gmail app password (not normal password)
//   }
// });

// // 2. Email options
// let mailOptions = {
//   from: 'anuragpathak17102003@gmail.com',       // sender
//   to: '9910anurag@gmail.com',  // receiver
//   subject: 'Contact Form Submission From Portfolio', // Subject line
//   text: 'This is a contact email from portfolio website.' // email body
// };

// // 3. Send email
// transporter.sendMail(mailOptions, function(error, info){
//   if(error){
//     console.log('Error:', error);
//   } else {
//     console.log('Email sent: ' + info.response);
//   }
// });

// ===========

const nodemailer = require('nodemailer');

// 1️⃣ Create transporter
let transporter = nodemailer.createTransport({
    service: 'gmail', // Gmail service
    auth: {
        user: '9910anurag@gmail.com',           // your Gmail
        pass: 'mpss shpu fohi qhhx' // Gmail App Password (not normal password)
    }
});

// 2️⃣ Email details
let mailOptions = {
    from: '"Portfolio Contact" <9910anurag@gmail.com>', // sender name + email
    to: '9910anurag@gmail.com',                // your email or client email
    subject: 'New Contact Form Submission',          // email subject
    html: `
        <h2>New Message from Portfolio Contact Form</h2>
        <p><strong>Name:</strong> John Doe</p>
        <p><strong>Email:</strong> john@example.com</p>
        <p><strong>Message:</strong> Hello! I am interested in your services.</p>
    `
};

// 3️⃣ Send email
transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        console.log('❌ Error:', error.message);
    } else {
        console.log('✅ Email sent:', info.response);
    }
});
