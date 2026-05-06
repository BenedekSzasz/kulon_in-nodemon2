import express from "express";
import routes from "./routes.js";

const app = express();
const PORT = 8000;

app.use('/', routes);

app.listen(PORT, () => {
    console.log(`Listen on: ${PORT}`);
})