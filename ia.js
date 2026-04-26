import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: "TA_CLE_API"
});

async function aideHTMLCSS(code) {
  const response = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      {
        role: "system",
        content: "Tu es un expert HTML/CSS. Corrige, explique et optimise le code."
      },
      {
        role: "user",
        content: code
      }
    ]
  });

  console.log(response.choices[0].message.content);
}

// Test
aideHTMLCSS("<h1 style='color:red'>Titre</h1>");