# Architecture and application behavior

The Express process serves EJS web pages and JSON REST endpoints from a single application. The in-memory store contains users and quizzes; sessions are signed with a random per-process secret unless SESSION_SECRET is supplied. Passwords registered by users are bcrypt-hashed.

The quiz lifecycle is draft → published → closed. Quiz and question mutations require the owner; attempts are accepted once from eligible authenticated users. OpenAPI is in `docs/openapi.yaml`, served as YAML under `/api-docs/openapi.yaml`; the current Swagger UI issue is intentionally preserved as BUG-DOC-001.

The server seeds a public sample quiz. New accounts are created through registration; no fixed demo credentials are shipped. See [Business rules](Business-Rules), [Traceability matrix](Traceability-Matrix), and [BUG-DOC-001](BUG-DOC-001).

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
