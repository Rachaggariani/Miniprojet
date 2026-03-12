const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/clients', require('./routes/clients.routes'));
app.use('/api/suppliers', require('./routes/suppliers.routes'));
app.use('/api/contacts', require('./routes/contacts.routes'));
app.use('/api/documents', require('./routes/documents.routes'));

module.exports = app;
