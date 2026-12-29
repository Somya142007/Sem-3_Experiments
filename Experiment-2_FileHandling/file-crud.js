
const fs = require('fs/promises');

async function fileOperations() {
    const fileName = 'notes.txt';

    try {
        // CREATE: Write initial content
        await fs.writeFile(fileName, 'FSD Workshop-I');

        console.log('File created.');

        // READ: Read original content
        const original = await fs.readFile(fileName, 'utf8');

        console.log('Original content:');
        console.log(original);

        // UPDATE: Append new content
        await fs.appendFile(
            fileName,
            '\nLearning Node.js file system module.'
        );

        // READ: Display updated content
        const updated = await fs.readFile(fileName, 'utf8');

        console.log('\nUpdated content:');
        console.log(updated);

        // DELETE: Remove the file
        await fs.unlink(fileName);

        console.log('\nFile deleted.');

        console.log(
            '\nVerification: notes.txt is no longer present after the program completes.'
        );

    } catch (error) {
        console.log('Error:', error.message);
    }
}

fileOperations();
