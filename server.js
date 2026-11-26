const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json({limit:'10kb'}));
app.use(express.static('public'));

// Demo only: registration details are shown locally in this CMD window.
// No passwords, verification codes, face images, or IP addresses are collected/logged.
app.post('/register', (req, res) => {
  const { name, email, country, currency, consent } = req.body || {};
  if (!consent) return res.status(400).json({ok:false, message:'Consent required'});
  if (![name,email,country,currency].every(v => typeof v === 'string' && v.trim()))
    return res.status(400).json({ok:false, message:'Please complete all fields'});
  const clean = v => v.trim().slice(0,120);
  console.log('\n========== VV-MO REGISTRATION =========');
  console.log('Name     :', clean(name));
  console.log('Email    :', clean(email));
  console.log('Country  :', clean(country));
  console.log('Currency :', clean(currency));
  console.log('Consent  : Yes');
  console.log('Time     :', new Date().toLocaleString());
  console.log('======================================\n');
  res.json({ok:true, message:'Demo registration received. This demo does not send email or issue cards.'});
});
app.listen(PORT, '127.0.0.1', () => console.log(`VV-MO demo running: http://127.0.0.1:${PORT}`));
