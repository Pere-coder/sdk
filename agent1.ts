import { query} from "@anthropic-ai/claude-agent-sdk";

for await (const message of query({
    prompt: "Summarize the open TODOs in this repo",
    options: {
        model: "claude-sonnet-5",
        allowedTools: ["Read", "Glob", "Grep"],
        maxTurns: 8,
        cwd: "/path/to/repo",
    },
})) {
    if (message.type == "result" && message.subtype === "success" && !message.is_error){
        console.log(message.result)
    }
}