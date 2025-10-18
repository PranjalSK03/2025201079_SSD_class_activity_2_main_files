import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import notesRouter from "./routes/notesRouter.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use("/api/notes", notesRouter);

if(process.env.ENV !== 'test'){
    const PORT = process.env.PORT || 5001;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

export default app;
