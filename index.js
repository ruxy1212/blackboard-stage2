import 'dotenv/config'
import { BackboardClient } from 'backboard-sdk'

async function main() {
    const client = new BackboardClient({ apiKey: process.env.BLACKBOARD_API_KEY })

    // Step 1: Create a new assistant
    const assistant = await client.createAssistant({
      name: "My First Assistant",
      system_prompt: "You are a helpful assistant that responds concisely."
    })
    console.log(`Assistant created with ID: ${assistant.assistantId}`)

    if (!assistant.assistantId) return;

    // Step 2: Create a new thread for the assistant
    const thread = await client.createThread(assistant.assistantId)
    console.log(`Created thread with ThreadId: ${thread.threadId}`)

    if (!thread.threadId) return;

    // Step 3: Add a message to the thread
    const response = await client.addMessage(thread.threadId, {
        content: "say Hello World Ruxy",
        stream: false,
    });
    console.log(`Response: ${response.content}`);
}

main();