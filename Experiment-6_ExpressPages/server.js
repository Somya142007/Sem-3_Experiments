
import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create Express application
const app = express();

// Helper function to send HTML files
async function sendHTML(fileName, res) {
    try {
        const filePath = path.join(
            __dirname,
            'public',
            fileName
        );

        const content = await fs.readFile(filePath, 'utf8');

        res.status(200).type('html').send(content);

    } catch (error) {
        console.error('File reading error:', error.message);

        res.status(500).send('Internal Server Error');
    }
}

// Home route
app.get('/', (req, res) => {
    sendHTML('index.html', res);
});

// About route
app.get('/about', (req, res) => {
    sendHTML('about.html', res);
});

// Contact route
app.get('/contact', (req, res) => {
    sendHTML('contact.html', res);
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).send('Page not found');
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
