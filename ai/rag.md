# 4. RAG — Retrieval-Augmented Generation

## Simple definition

RAG-na LLM-ku answer panna thevaiyana relevant external data retrieve panni, user question-oda context-ah combine panni, answer generate pannura technique.

Example company annual leave policy LLM training data-la irukkum nu guarantee illa. Namma policy file-la irundhu correct excerpt retrieve panni prompt-kulla send pannrom. Model-a thirumba train panna thevai illa.

```mermaid
flowchart TD
    subgraph Indexing
        D[Company policy document] --> C[Split into chunks]
        C --> E[Embedding model]
        E --> V[(Vector store)]
    end
    subgraph Query-time
        Q[User question] --> QE[Question embedding]
        QE --> S[Similarity search]
        V --> S
        S --> K[Top-k original text chunks]
        K --> P[Prompt with question and context]
        Q --> P
        P --> L[LLM]
        L --> O[Grounded answer plus sources]
    end
```

## Example

Question: "How many annual leave days do employees have?"

- [Sample company policy (fictional)](company-policy.txt)
- [RAG source code](rag.js)

```sh
npm run rag
npm run rag -- "How many sick leave days do employees have?"
npm run rag -- "What is the parking fee?"
```

Expected answer for annual leave: 18 days per calendar year, with retrieved source filename and chunk reference. Parking fee policy-la mention pannala; ideally model abstain pannanum. RAG answer guarantee illa.

## Phase 1: Indexing (data prepare pannradhu)

1. **Document loading:** Node.js readFile() use panni text file read pannrom. Real projects PDF loader, HTML loader, DB or API use pannalam.
2. **Chunking:** RecursiveCharacterTextSplitter paragraph/sentence/word boundaries try panni manageable pieces-a split pannum. chunkSize 240 characters, chunkOverlap 40 characters. Idhu tiny teaching dataset-ku; real documents-ku eval panni tune pannanum. Character sizes tokens same illa.
3. **Embeddings:** Text semantic meaning-a numbers array (vector) representation-la convert pannrom. Example vector [0.12, -0.04, 0.78] conceptual only; actual embedding many dimensions. OpenAIEmbeddings document vectors create pannum.
4. **Vector store:** MemoryVectorStore-la embedding + original chunk + source metadata store pannrom. In-memory ephemeral storage; process stop pannina data lost.

```js
const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 240,
  chunkOverlap: 40,
});
const chunks = await splitter.createDocuments([policy]);
const embeddings = new OpenAIEmbeddings({ model: "text-embedding-3-small" });
const store = new MemoryVectorStore(embeddings);
await store.addDocuments(chunks);
```

Indha demo every run-la index build pannum. Production-la usually ingestion separate job/service-la run panni index persistent-ah store pannuvanga.

## Phase 2: Retrieval (question-ku relevant context search)

5. **Question:** User question embedding retrieval workflow automatically create pannum.
6. **Similarity search:** Stored vector and query vector compare panni semantic meaning match aagura nearest chunks find pannum. MemoryVectorStore default cosine similarity.
7. **Retriever:** .asRetriever({ k: 3 }) top three similar chunks return panna configure pannrom. Idhu record count; 3 chunks ellame relevant nu guarantee illa. Keyword search/hybrid search, metadata filtering or reranking add pannalaam.

```js
const retriever = store.asRetriever({ k: 3 });
const documents = await retriever.invoke(question);
```

## Phase 3: Generation (LLM answer)

8. **Augmented prompt:** question + retrieved actual text chunks + instructions include pannrom. Embedding array direct-ah chat model-ku answer context-ah pass pannala.
9. **Model:** retrieved text base panni answer generate pannum; source metadata also prompt-la include pannrom.
10. **Parser:** AI message text convert panni answer console-la show pannrom. Retrieved chunks separately log aagum. Atha use panni predicted answer verify pannalaam.

```js
const answer = await prompt
  .pipe(model)
  .pipe(new StringOutputParser())
  .invoke({ context, question });
```

### Illustrative output

```text
Retrieved chunks:
[Source: company-policy.txt, chunk 2]
ANNUAL LEAVE
Full-time employees receive 18 days of annual leave per calendar year...

Answer: Full-time employees receive 18 days of annual leave per calendar year.
Source: company-policy.txt, chunk 2
```

Actual chunk numbering depends on splitter, and output wording may vary.

## Interview answers

**Q: What is RAG?**

A: RAG retrieves relevant information from a knowledge source at inference time and includes it in the model's context to generate grounded responses without retraining the model.

**Q: RAG-ku vector DB compulsory-ah?**

A: Illa. Retrieval SQL, keyword search, APIs or vector search use pannalaam. Semantic retrieval-ku vector stores commonly use aagum.

**Q: Chunk overlap why?**

A: Chunk split boundary-la relevant sentence/meaning lose aagama context preserve panna. Too much overlap duplicate retrieval and cost increase pannalaam.

**Q: Embedding vs token?**

A: Token is a piece of text used by model processing. Embedding is a numerical vector representing semantic features of text.

**Q: RAG vs fine-tuning?**

A: RAG external facts retrieve pannum; model weights change aagathu. Fine-tuning model behavior/weights adapt pannum. Rendayum together use pannalaam.

**Q: Hallucination completely stop aaguma?**

A: No. Retrieval wrong or incomplete-a irukkalam; model unsupported answer generate pannalam. Use source citations, retrieval thresholds calibrated against evaluation data, ground-truth checks, prompt injection defenses, and fallback when evidence insufficient.

**Q: Production RAG architecture?**

A: Separate ingestion pipeline, persistent vector store, permission-based retrieval, metadata filters, query-time retrieval/rerank, model prompt, grounded response/source verification, logging and evaluation. Document changes vandha affected chunks reindex pannanum. User access check retrieval level-la enforce pannanum.

[Back to AI overview](README.md)
