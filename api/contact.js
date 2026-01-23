import nextConnect from 'next-connect';
import bodyParser from 'body-parser';

const handler = nextConnect();

handler.use(bodyParser.urlencoded({ extended: true }));
handler.use(bodyParser.json());

handler.post((req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !subject || !message) {
    return res.status(400).send('All fields are required');
  }

  console.log('Message received:', {
    name,
    email,
    subject,
    message,
  });

  res.status(200).send('Message received successfully');
});

export default handler;
