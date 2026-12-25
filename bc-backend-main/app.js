import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import path from 'path';
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';
import userRoute from './routes/user.route.js';
import { startServer } from './services/socket.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors({
	origin: '*',
	methods: ['GET', 'POST', 'PUT', 'DELETE'],
	allowedHeaders: ['Content-Type', 'x-access-token'],
}));

const writeLog = console.log;
console.log = (...args) => {
	const stamp = new Date().toISOString();
	if (typeof args[0] === 'string') {
		writeLog(`[${stamp}] ${args[0]}`, ...args.slice(1));
		return;
	}
	writeLog(`[${stamp}]`, ...args);
};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('frontend/build'));
app.use('/user', userRoute);

app.get('*', (req, res) => {
	res.sendFile(path.join(__dirname, '../bc-frontend-main/public', 'index.html'));
});

const portNumber = process.env.PORT || 3000;
const server = app.listen(portNumber, '0.0.0.0', () => {
	console.log(`Http server listening on port ${portNumber}`);
});

server.on('error', (err) => {
	if (err.code === 'EADDRINUSE') {
		console.log(`Port ${portNumber} is already in use. Stop the other process or set PORT in .env.`);
		return;
	}
	console.log(err);
});

const dbUrl = process.env.DBURL || 'mongodb://127.0.0.1:27017/bc';
mongoose.set('strictQuery', true);
mongoose.connect(dbUrl, {
	serverSelectionTimeoutMS: 3000,
}).then(() => {
	console.log('Database connected');
}).catch((err) => {
	console.log('MongoDB is not available. Login and register stay disabled until it is running.', err.message);
});

startServer(server);
