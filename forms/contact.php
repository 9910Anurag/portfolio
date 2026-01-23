<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {

  $name = $_POST['name'] ?? '';
  $email = $_POST['email'] ?? '';
  $subject = $_POST['subject'] ?? '';
  $message = $_POST['message'] ?? '';

  if (!$name || !$email || !$subject || !$message) {
    echo "All fields are required";
    exit;
  }

  echo "Message received successfully";
}
