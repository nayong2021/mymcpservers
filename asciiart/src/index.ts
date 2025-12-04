import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import figlet from "figlet";
import { string } from "zod/v4";

const server = new McpServer({
    name: "asciiart",
    version: "1.0.0",
});

server.registerTool(
    "generate-ascii",
    {
        title: "Generate ASCII art",
        description: "Generate ASCII art from text",
        inputSchema: {
            text: string().describe("The text to convert to ASCII art"),
        },
        outputSchema: {
            asciiart: string(),
        }
    },
    async ({ text }) => {
        const asciiart = await figlet.text(text);
        const output = { asciiart };
        console.log(output);
        return {
            content: [{type: 'text', text: JSON.stringify(output)}],
            structuredContent: output,
        }
    }
)

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.log('MCP server is running...');
}

main().catch(error => {
    console.error('Server error:', error);
    process.exit(1);
});