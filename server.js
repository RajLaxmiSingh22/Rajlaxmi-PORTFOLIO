import "dotenv/config";
import express from "express";
import { handleContact } from "./lib/contact.js";

const app = express();
const port = Number(process.env.PORT || 4173);

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));
app.use(express.static(".", { extensions: ["html"] }));

app.post("/api/contact", async (req, res) => {
  const result = await handleContact(req.body);
  return res.status(result.status).json(result.body);
});

app.all("/api/contact", (req, res) => {
  res.setHeader("Allow", "POST");
  return res.status(405).json({ success: false, error: "Method not allowed" });
});

app.listen(port, () => {
  console.log(`Portfolio running at http://localhost:${port}`);
});
