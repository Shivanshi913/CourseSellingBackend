import express from "express";
const app = express();
app.get("/", (_, res) => res.json({ ok: 1 }));
app.listen(3002, () => console.log("ESM test server on 3002"));
