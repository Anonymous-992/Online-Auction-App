import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create necessary directories
const directories = [
    path.join(__dirname, 'uploads'),
    path.join(__dirname, 'temp')
];

console.log('Setting up server directories...');

directories.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`✅ Created directory: ${dir}`);
    } else {
        console.log(`✅ Directory already exists: ${dir}`);
    }
});

console.log('✅ Server setup complete!');
