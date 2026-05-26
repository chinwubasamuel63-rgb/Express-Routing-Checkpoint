const express = require('express');
const cors = require('cors'); 
const app = express();
const PORT = 5000;

// Enable CORS so your React app (on port 5173) can safely talk to this backend
app.use(cors());

// API Endpoint to check working hours status
app.get('/api/status', (req, res) => {
    const currentDate = new Date();
    const dayOfWeek = currentDate.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const currentHour = currentDate.getHours(); // 0-23

    // Check if it's Monday through Friday
    const isWorkingDay = dayOfWeek >= 1 && dayOfWeek <= 5;
    
    // Check if the current hour is between 9 AM and 11 PM (23:00)
    const isWorkingHour = currentHour >= 9 && currentHour < 23;

    if (isWorkingDay && isWorkingHour) {
        res.json({ available: true });
    } else {
        res.json({ 
            available: false, 
            message: "The web application is only available during working hours (Monday to Friday, from 9:00 to 23:00)." 
        });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});