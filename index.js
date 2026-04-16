// npm install backboard-sdk
import { BackboardClient } from 'backboard-sdk';

async function main() {
    const client = new BackboardClient({ apiKey: 'espr_EpN5oa8PKUUH2cOQVhzvWvnhZovUS7o2inmzz1Bm2V8' });

    // Assistant ID: cef6b9f8-b79b-41e9-b7db-90a66e3ab281
    const response = await client.addMessage('ea6df080-01b4-4374-b352-2b333be9011d', {
        content: 'Hello! I\'m excited to get started.',
        memory: 'Auto',
        stream: false,
    });
    console.log(response.content);
}

main();