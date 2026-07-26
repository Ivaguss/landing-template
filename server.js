// Раздача статики шаблона лендинга.
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.static(__dirname));

app.listen(PORT, () => console.log(`landing-template listening on ${PORT}`));
