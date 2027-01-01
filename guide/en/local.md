# How to run an AI model offline on your own computer

On a train, the connection drops every few minutes. Download a small model to your laptop before you leave and you can still go over your notes offline.

## While you still have a connection

1. Download and install [Ollama](https://ollama.com/download) for your system. Open PowerShell on Windows or Terminal on macOS or Linux.
2. Enter the command below and press Enter. This downloads [Qwen3 0.6B](https://ollama.com/library/qwen3:0.6b) on the first run. The model download is about 523 MB. You'll also need working memory to run it.

```
ollama run qwen3:0.6b
```

When the terminal is ready for a message, paste this example.

> Split this into two sentences and keep all numbers. "Saturday's class starts at 12:00 and lasts 45 minutes."

Did it keep Saturday, noon and all 45 minutes? A small model can lose details even on a short editing job.

## A dry run before the train ride

Disconnect from Wi-Fi and any other internet connection. Change 45 minutes to 30 and send the message again. If you get a reply, you can do the same thing on the train.

Type **/bye** to exit. Use **ollama list** to see the models on your machine. Run **ollama run qwen3:0.6b** again to return.

If the command isn't found, open a fresh terminal after installation. If you're short on memory, close large applications.

## What stays on the computer?

This example uses a downloaded model. Ollama also supports cloud models, and third-party interfaces can have their own network features. A local tool may keep history on the device. [How to disable cloud features](https://docs.ollama.com/faq).

[Ollama commands](https://docs.ollama.com/cli) / [Further reading](resources.md)

---

[All chapters](../../README.en.md) / [Read online](https://vincere-mori.github.io/ai-for-everyone/en/local/) / [Русский](../ru/local.md)
