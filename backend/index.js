import express from 'express';
import router from './routes/routepage.js'
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';    
const app = express();
dotenv.config();
const frontendOrigin = (
    process.env.FRONTEND_ORIGIN || "https://password-manager-six-eta.vercel.app"
).replace(/\/+$/, "");
const frontendOrigins = [...new Set([frontendOrigin, "http://localhost:5173"])];

app.use(cors({
    origin: frontendOrigins,
    credentials: true,
}));
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cookieParser());   
app.use(router);
app.use(express.urlencoded({ extended: true }));
// 
app.listen(PORT, () => {    
    console.log(`Server is running on port ${PORT}`);
});