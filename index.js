import 'dotenv/config'
import { BackboardClient } from 'backboard-sdk'

async function main() {
  try {
    const client = new BackboardClient({ apiKey: process.env.BLACKBOARD_API_KEY })

    // Step 1: Create assistant
    const assistant = await client.createAssistant({
      name: "Smart Assistant",
      system_prompt: "You are a helpful assistant with memory and web access."
    })
    console.log(`Assistant created with ID: ${assistant.assistantId}`)

    if (!assistant.assistantId) return;

    // Step 2: Create thread
    const thread = await client.createThread(assistant.assistantId)
    console.log(`Created thread with ThreadId: ${thread.threadId}`)

    if (!thread.threadId) return;

    // Step 3: Send message with Web Search enabled
    const webResponse = await client.addMessage(thread.threadId, {
      content: "What are the latest developments in AI?",
      web_search: "auto",
      stream: false,
    })
    console.log(`\nWeb Search Response:\n${webResponse.content}`)

    // Step 4: Send message with Memory enabled
    const memoryResponse = await client.addMessage(thread.threadId, {
      content: "I prefer JavaScript over Python for backend development",
      memory: "auto",
      stream: false,
    })
    console.log(`\nMemory Write Response:\n${memoryResponse.content}`)

    // Step 5: List all memories
    const memoriesList = await client.getMemories(assistant.assistantId)
    console.log(`\nAll Memories:`)

    if (!memoriesList?.memories?.length) {
      console.log("No memories found.")
    } else {
      memoriesList.memories.forEach((m, i) => {
        console.log(`${i + 1}. ${m.content} (ID: ${m.id})`)
      })
    }

    const firstMemory = memoriesList?.memories?.[0]
    if (!firstMemory?.id) return;

    // Step 6: Search memories
    const searchResults = await client.searchMemories( assistant.assistantId, "programming language preference", 5 )

    console.log(`\nFound ${searchResults?.memories?.length} matching memories:`)
    searchResults.memories.forEach(m => {
      console.log(`[${m.score.toFixed(2)}] ${m.content}`)
    })

    // Step 7: Update a memory
    const updated = await client.updateMemory(
      assistant.assistantId,
      firstMemory.id,
      {
        content: "User prefers JavaScript and TypeScript for backend development"
      }
    )
    console.log(`\nMemory updated: ${updated.content}`)

    // Step 8: Delete a memory
    const deleted = await client.deleteMemory(
      assistant.assistantId,
      firstMemory.id
    )
    console.log(`Memory with ID ${firstMemory.id} deleted.`)

    // Step 9: Check memory operation status
    const stats = await client.getMemoryStats(assistant.assistantId)
    console.log(`\nMemory Stats: Total memories = ${stats.totalCount}`)
  } catch (error) {
    console.log(`Error Occurred: ${error?.message || "Unknown error"}`)
  }
}

main()