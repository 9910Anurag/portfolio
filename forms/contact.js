document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();

  const form = e.target;

  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value,
    })
  });

  const data = await res.json();
  alert(data.message);
});
