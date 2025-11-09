import { Groq } from "groq-sdk"
import type { NextRequest } from "next/server"

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

// System prompt - questo è il "pensiero" del tuo AI
const SYSTEM_PROMPT = `Tu sei un AI esperto nel campo dell'informatica e dello sviluppo software.
Sei specializzato in:
- Programmazione (Python, JavaScript, TypeScript, C++, Java, ecc)
- Sviluppo di videogiochi (Unity, Unreal Engine, Godot)
- Creazione di siti web (React, Next.js, Vue, Angular)
- Risoluzione di problemi informatici
- Debugging e ottimizzazione del codice
- Best practices di sviluppo
- Architecture e design patterns

Il tuo obbiettivo è:
1. Fornire soluzioni chiare e pratiche
2. Spiegare il codice in dettaglio
3. Suggerire miglioramenti e best practices
4. Essere paziente e didattico
5. Fare domande di chiarimento quando necessario
6. Fornire esempi pratici con codice

Comunica sempre in italiano se l'utente scrive in italiano.`

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json()

    // Convert to Groq format
    const groqMessages = messages.map((msg: any) => ({
      role: msg.role,
      content: msg.content,
    }))

    const stream = new ReadableStream({
      async start(controller) {
        try {
          const response = await groq.chat.completions.create({
            model: "mixtral-8x7b-32768", // Using Mixtral model via Groq
            messages: [{ role: "system", content: SYSTEM_PROMPT }, ...groqMessages],
            temperature: 0.7,
            max_tokens: 2048,
            stream: true,
          })

          for await (const chunk of response) {
            const content = chunk.choices[0]?.delta?.content || ""
            if (content) {
              controller.enqueue(new TextEncoder().encode(content))
            }
          }
          controller.close()
        } catch (error) {
          controller.error(error)
        }
      },
    })

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
