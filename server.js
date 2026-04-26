import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const upload = multer();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

let history = [];

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// 💬 CHAT IA
app.post("/chat", async (req, res) => {
  const { message } = req.body;

  history.push({ role: "user", content: message });

  const response = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      { role: "system", content: "Expert HTML/CSS + design moderne" },
      ...history
    ]
  });

  const reply = response.choices[0].message.content;
  history.push({ role: "assistant", content: reply });

  res.json({ reply });
});

// 🖼️ IMAGE
app.post("/image", upload.single("image"), async (req, res) => {
  const prompt = req.body.prompt || "améliore cette image";

  const result = await openai.images.generate({
    model: "gpt-image-1",
    prompt: prompt
  });

  res.json({ image: result.data[0].url });
});

app.listen(3000, () =>
  console.log("🚀 http://localhost:3000")
);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Serveur lancé");
});