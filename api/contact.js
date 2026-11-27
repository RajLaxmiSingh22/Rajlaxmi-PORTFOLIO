import "dotenv/config";
import { handleContact } from "../lib/contact.js";

export default async function contact(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  const result = await handleContact(req.body);
  return res.status(result.status).json(result.body);
}
