const express = require("express");
const cors = require("cors");
import { readFile, writeFile } from "fs/promises";
import { fileURLToPath } from "url";
import path from "path";
////libraries
const _dirname = path.dirname(fileURLToPath(import.meta.url));///find data file
const DATA_FILE = path.join(__dirname, "./data/data.json");//get student data 
const app = express();/// creates the server(express creates the application)
app.use(cors());
app.use(express.json());
const readData = async () => JSON.parse(await readFile(DATA_FILE, "utf-8"));//read data 
// API
app.get('/api/stds', async(req, res) => {//create the first get //when we open localhost:500
    try {
        res.json(await readData());
    }
    catch(err) {
        res.status(500).json({error: "Could not read data file"});
    }
});

