# How neural networks work and why AI can be wrong

A neural network learns from examples. One major training task for a language model is predicting how text continues. A sentence can sound natural even when the facts are wrong.

## How an answer takes shape

Finish "At the movie theater I bought..." You might say "a ticket" or "two tickets in the fifth row." Both sound plausible. Where did the fifth row come from?

Text is divided into tokens. A token might be a word, a piece of a word or punctuation. The model represents tokens as groups of numbers. In many modern models, a mechanism called attention helps connect parts of the sentence, such as "20 minutes before" and "the screening."

The model scores possible next tokens and selects one according to its generation settings. That token becomes part of the text and the step repeats. The same prompt can produce different wording.

[Complete the sentence](https://vincere-mori.github.io/ai-for-everyone/en/how-it-works/#exercise)

## Training and chatting

During training, the model makes predictions on examples. The error helps determine small adjustments to internal numbers called weights. Over many steps the model picks up patterns. Further training may teach instruction following and use feedback on answers.

In ordinary conversation an example in your message helps guide the current answer. It doesn't mean the model has instantly retrained. Storage and possible future training use depend on the service.

## Context and memory

Context is what the model has available for the current reply. It has a limit measured in tokens. Only part of a long thread may fit. A service can separately save preferences for future conversations as memory.

Ask "When are we meeting?" in a fresh chat without the ticket. Then provide the screening time and how early you want to meet. See which facts appeared only after that follow-up.

## Where recent information comes from

The model generates a response. The surrounding application can provide search, a calculator or files. When working with documents, software can retrieve relevant passages and include them alongside your question. This is often called retrieval-augmented generation, or RAG. If the search misses a line about an exception, the answer can still be wrong.

An agent is an assistant that can choose steps and call tools. Finding an address and sending an email require different [permissions](privacy.md).

## How pictures are made

Some image generators work differently. During training, diffusion systems add noise to images or their numerical representations and teach a network to remove it. When generating an image, the system gradually turns noise into a picture guided by your description.

[Language model basics](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/how-genai-and-llms-work) / [Transformers explained](https://www.3blue1brown.com/lessons/gpt/) / [Diffusion](https://huggingface.co/learn/diffusion-course/en/unit1/1) / [Books](resources.md)

---

[All chapters](../../README.en.md) / [Read online](https://vincere-mori.github.io/ai-for-everyone/en/how-it-works/) / [Русский](../ru/how-it-works.md)
