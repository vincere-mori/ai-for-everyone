# How to run an AI model offline on your own computer

If you're taking a train with patchy Wi-Fi, you can still work on your notes. Download Ollama and a small Qwen3 model while you're online, then chat with the model on your laptop.

## First run

1. Download and install [Ollama](https://ollama.com/download) for your system. Open PowerShell on Windows or Terminal on macOS or Linux.
2. Enter the command below and press Enter. This downloads [Qwen3 0.6B](https://ollama.com/library/qwen3:0.6b) on the first run. The model download is about 523 MB. You'll also need working memory to run it.

```
ollama run qwen3:0.6b
```

3. When the input prompt appears, send the following example.

> Split this into two sentences and keep all numbers. "Saturday's class starts at 12:00 and lasts 45 minutes."

Check the reply against the original. Is the class still on Saturday at noon? Is it still 45 minutes long?

## Check offline operation

Once the download finishes, disconnect from the internet if convenient and try different numbers. Enter **/bye** to leave the chat. Run the same launch command to return. Use **ollama list** to see downloaded models.

If the command isn't found, open a fresh terminal after installation. If you're short on memory, close large applications.

## What stays on the computer?

This example uses a downloaded model. Ollama also supports cloud models, and third-party interfaces can have their own network features. A local tool may keep history on the device. [How to disable cloud features](https://docs.ollama.com/faq).

[Ollama commands](https://docs.ollama.com/cli) / [Further reading](resources.md)

---

[All chapters](../../README.en.md) / [Read online](https://vincere-mori.github.io/ai-for-everyone/en/local/) / [Русский](../ru/local.md)
