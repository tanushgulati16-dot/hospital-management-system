const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3002;
const DATA_FILE = path.join(__dirname, 'hospitals.json');

// Middleware
app.use(express.json()); // Allows the server to read JSON sent from Postman/Frontend
app.use(express.static(__dirname)); // Serves your index.html and app.js

// Helper function to read data
const readData = () => {
  const content = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(content);
};

// Helper function to write data
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// --- CRUD API ENDPOINTS ---

// 1. READ: Get all hospitals
app.get('/api/hospitals', (req, res) => {
  try {
    const data = readData();
    res.json(data);
  } catch (error) {
    res.status(500).send("Error reading hospitals.json");
  }
});

// 2. CREATE: Add a new hospital
app.post('/api/hospitals', (req, res) => {
  try {
    const hospitals = readData();
    const newHospital = { ...req.body, id: Date.now().toString() };
    hospitals.push(newHospital);
    writeData(hospitals);
    res.status(201).json(newHospital);
  } catch (error) {
    res.status(500).send("Error saving data");
  }
});

// 3. UPDATE: Update hospital details (Added to fulfill requirement)
app.put('/api/hospitals/:id', (req, res) => {
  try {
    let hospitals = readData();
    const index = hospitals.findIndex(h => h.id === req.params.id);
    
    if (index !== -1) {
      hospitals[index] = { ...hospitals[index], ...req.body };
      writeData(hospitals);
      res.json(hospitals[index]);
    } else {
      res.status(404).send('Hospital not found');
    }
  } catch (error) {
    res.status(500).send("Error updating data");
  }
});

// 4. DELETE: Remove a hospital
app.delete('/api/hospitals/:id', (req, res) => {
  try {
    let hospitals = readData();
    const originalLength = hospitals.length;
    hospitals = hospitals.filter(h => h.id !== req.params.id);
    
    if (hospitals.length < originalLength) {
      writeData(hospitals);
      res.status(204).send();
    } else {
      res.status(404).send('Hospital not found');
    }
  } catch (error) {
    res.status(500).send("Error deleting data");
  }
});

app.listen(PORT, () => {
  console.log(`✅ Final Server running at http://localhost:${PORT}`);
});
