import 'dotenv/config'
import { BackboardClient } from 'backboard-sdk'

async function main() {
  const MAX_ATTEMPTS = 10
  const client = new BackboardClient({ apiKey: process.env.BLACKBOARD_API_KEY })

  // Step 1: Create a new assistant
  const assistant = await client.createAssistant({
    name: "Document Assistant",
    system_prompt: "You are a helpful document analysis assistant"
  })
  console.log(`Assistant created with ID: ${assistant.assistantId}`)

  if (!assistant.assistantId) return;

  // Step 2: Upload document to assistant
  const document = await client.uploadDocumentToAssistant(
    assistant.assistantId,
    "my_cv.pdf"
  )
  console.log(`Document uploaded with ID: ${document.documentId}`)

  if (!document.documentId) return;

  console.log("Waiting for document to be indexed...")

  // Step 3: Poll document status until indexed
  let attempts = 0
  while (attempts < MAX_ATTEMPTS) {
    const status = await client.getDocumentStatus(document.documentId)

    if (status.status === "indexed") {
      console.log("Document indexed successfully!")
      break
    } else if (status.status === "failed") {
      console.log(`Document indexing failed: ${status.statusMessage}`)
      return
    }

    // wait 2 seconds before retrying
    await new Promise(resolve => setTimeout(resolve, 2000))
    attempts++
  }

  // Step 4: Create thread
  const thread = await client.createThread(assistant.assistantId)
  console.log(`Created thread with ThreadId: ${thread.threadId}`)

  if (!thread.threadId) return;

  // Step 5: Ask question with streaming response
  console.log("Streaming response:\n")

  const stream = await client.addMessage(thread.threadId, {
    content: "What are the key points in the uploaded document?",
    stream: true,
  })

  for await (const chunk of stream) {
    if (chunk?.type === "content_streaming") {
      const c = chunk?.content
      if (c) {
        process.stdout.write(c)
      }
    }
  }

  console.log("\n\nDone.")
}

main()