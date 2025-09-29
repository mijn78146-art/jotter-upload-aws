import serve from 'serve';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

serve(path.join(__dirname, 'dist'), {
  port: 3005,
  single: true,
  silent: false
});

console.log('Frontend running on 0.0.0.0:3005');
