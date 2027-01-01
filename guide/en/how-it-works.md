# How neural networks work and why AI can be wrong

“At the movie theater I bought two tickets in the fifth row.” Sounds plausible. Where did the fifth row come from if neither you nor the chat has seen the tickets?

## How an answer takes shape

Stop at “I bought”. You might continue with “a”, “two” or “popcorn”. Each choice changes what might come next.

[Complete the sentence](https://vincere-mori.github.io/ai-for-everyone/en/how-it-works/#exercise)

The exercise uses whole words. A language model works with smaller units called tokens. A token can be a word, part of one or a punctuation mark. Software turns these tokens into numbers.

The model scores possible next tokens. The program picks one and adds it to the sentence. Now the phrase might end in “I bought two”. Those extra words change the odds for the next choice.

In many models, a mechanism called attention helps connect different parts of a sentence. It can help relate “twenty minutes before” to the start of the film.

## Training and chatting

During training, the model makes predictions on examples. The error helps determine small adjustments to internal numbers called weights. Over many steps the model picks up patterns. Further training may teach instruction following and use feedback on answers.

In ordinary conversation an example in your message helps guide the current answer. It doesn't mean the model has instantly retrained. Storage and possible future training use depend on the service.

## Why did it forget our meeting time?

Ask "When are we meeting?" in a fresh chat without the ticket. Then provide the screening time and how early you want to meet. See which facts appeared only after that follow-up.

Context is what the model has available for the current reply. It has a limit measured in tokens. Only part of a long thread may fit. A service can separately save preferences for future conversations as memory.

## Where does today’s schedule come from?

Two apps using the same model can give different answers. An app with web search can add today’s showtimes from the theater website to your question. The model alone may have no current schedule.

The same idea works with documents. A program retrieves relevant passages and adds them to the question. This is called retrieval-augmented generation, or RAG. If it retrieves the [workshop’s hours](documents.md) and misses the exception for the last business day, you could waste a trip.

An [agent](agents.md) can decide when to search or open a file. What else it can do depends on the [permissions you grant](privacy.md).

## How pictures are made

Some image generators work differently. During training, diffusion systems add noise to images or their numerical representations and teach a network to remove it. When generating an image, the system gradually turns noise into a picture guided by your description.

[Language model basics](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/how-genai-and-llms-work) / [Transformers explained](https://www.3blue1brown.com/lessons/gpt/) / [Diffusion](https://huggingface.co/learn/diffusion-course/en/unit1/1) / [Books](resources.md)

---

[All chapters](../../README.en.md) / [Read online](https://vincere-mori.github.io/ai-for-everyone/en/how-it-works/) / [Русский](../ru/how-it-works.md)
