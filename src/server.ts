import express from "express";
import cors from "cors";
import http from "node:http";


const app = express();

const server = http.createServer(app);

app.use(cors());
app.use(express.json());

app.get("/hello", (req, res) => {
    res.send("Hello, World!");
});


server.listen(3000, () => {
    console.log("Server rodando na porta 3000 🚀");
});

