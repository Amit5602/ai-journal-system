# System Architecture: AI-Assisted Journal

This document outlines the professional architectural design of the ArvyaX Journal System, optimized for production, security, and scalability.

---

## 1. How the system can scale to 100k users?
To support a large user base (100k+ users), the current monolithic approach would be upgraded as follows:
- **Distributed Database**: Migrate from SQLite to a distributed SQL database like **PostgreSQL** (AWS RDS) or a NoSQL database like **MongoDB** for better horizontal scaling.
- **Microservices Architecture**: Separate the "Analysis Service" from the main "Journal Service" to allow independent scaling.
- **Load Balancing**: Use **Nginx** or **AWS ELB** to distribute traffic across multiple instances of the backend.
- **Asynchronous Processing**: Use message queues like **RabbitMQ** or **Redis Streams** for long-running LLM analysis to prevent API timeouts.
- **Global CDN**: Serve the React frontend through a global Content Delivery Network (CDN) like **Cloudflare** to reduce latency for global users.

## 2. How LLM cost can be reduced?
- **Small Model Selection**: Use smaller, more efficient models (e.g., Google **Gemini-1.5-Flash**) for routine tasks like sentiment analysis, reserving larger models for complex insights.
- **Prompt Engineering**: Optimize system prompts to reduce input tokens and use strict output formats (JSON) to minimize output token consumption.
- **Self-Hosting**: Host open-source models (like **Mistral** or **Llama**) on dedicated GPU infrastructure to avoid per-token pricing of external APIs.
- **Batch Processing**: Instead of real-time analysis for every entry, batch multiple entries for a single LLM request where possible.

## 3. How analysis results can be cached?
- **SHA-256 Hashing**: (Implemented) We generate a cryptographic hash of the input text. Before calling the Gemini API, we check if this hash exists in our `analysis_cache` table. If it does, we return the stored result immediately.
- **Redis Global Cache**: In a distributed environment, use a shared **Redis** instance to store these hashes across all backend nodes, ensuring high-speed cache hits regardless of which server receives the request.
- **Semantic Caching**: Use a vector database (e.g., **Pinecone**) to store text embeddings. This allows us to find and reuse analysis results for semantically similar entries even if the text is not an exact match.

## 4. How sensitive journal data is protected?
- **Encryption at Rest**: (Implemented) All journal entries are encrypted using **AES-256-CBC** before being stored in the database. Even if the database file is stolen, the content remains unreadable without the unique encryption key.
- **Encryption in Transit**: All API communication is secured via **TLS/SSL (HTTPS)** to prevent man-in-the-middle attacks.
- **JWT Authentication**: Implement JSON Web Tokens (JWT) to ensure that users can only access their own private journal entries.
- **Rate Limiting**: (Implemented) Protect analysis endpoints from brute-force attempts and DDoS attacks using rate-limiting middleware.
- **PII Scrubbing**: Automatically remove Personally Identifiable Information (PII) before sending data to external LLM providers to ensure user privacy.
