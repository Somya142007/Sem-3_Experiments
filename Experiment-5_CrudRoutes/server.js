
const http = require('http');

// Initial student records
let students = [
    {
        id: 1,
        name: 'Aarav',
        age: 20
    }
];

// Helper function to send JSON response
function sendResponse(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify(data));
}

// Helper function to read request body
function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on('error', reject);
    });
}

// Create HTTP server
const server = http.createServer(async (req, res) => {

    const method = req.method;
    const url = new URL(
        req.url,
        'http://localhost:3000'
    );

    const pathname = url.pathname;

    // GET: Fetch all students
    if (method === 'GET' && pathname === '/students') {
        return sendResponse(res, 200, students);
    }

    // POST: Add a new student
    if (method === 'POST' && pathname === '/students') {
        try {
            const data = await readBody(req);

            if (
                typeof data.name !== 'string' ||
                !data.name.trim() ||
                !Number.isInteger(data.age) ||
                data.age <= 0
            ) {
                return sendResponse(res, 400, {
                    message: 'Invalid student data'
                });
            }

            const newStudent = {
                id: Date.now(),
                name: data.name.trim(),
                age: data.age
            };

            students.push(newStudent);

            return sendResponse(res, 201, newStudent);

        } catch (error) {
            return sendResponse(res, 400, {
                message: 'Invalid JSON data'
            });
        }
    }

    // Match student ID in URL
    const match = pathname.match(/^\/students\/(\d+)$/);

    if (match) {
        const id = Number(match[1]);

        const index = students.findIndex(
            student => student.id === id
        );

        // Check student existence
        if (index === -1) {
            return sendResponse(res, 404, {
                message: 'Student not found'
            });
        }

        // PUT: Update student
        if (method === 'PUT') {
            try {
                const data = await readBody(req);

                if (
                    typeof data.name !== 'string' ||
                    !data.name.trim() ||
                    !Number.isInteger(data.age) ||
                    data.age <= 0
                ) {
                    return sendResponse(res, 400, {
                        message: 'Invalid student data'
                    });
                }

                students[index] = {
                    id,
                    name: data.name.trim(),
                    age: data.age
                };

                return sendResponse(
                    res,
                    200,
                    students[index]
                );

            } catch (error) {
                return sendResponse(res, 400, {
                    message: 'Invalid JSON data'
                });
            }
        }

        // DELETE: Remove student
        if (method === 'DELETE') {
            students.splice(index, 1);

            return sendResponse(res, 200, {
                message: 'Student deleted'
            });
        }
    }

    // Handle unknown routes
    return sendResponse(res, 404, {
        message: 'Route not found'
    });
});

// Start server
const PORT = 3001;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
