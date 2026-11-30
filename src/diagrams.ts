// Mermaid sources for the case studies. Simplified, pattern-level diagrams:
// no internal system names. Rendered client-side by src/Mermaid.tsx.

export const listingMigration = `flowchart LR
  C[React client] -->|served| OLD[Legacy monolith<br/>listing endpoint]
  C -.->|shadow read<br/>1% to 100%| BFF[BFF service]
  BFF --> CORE[Content service]
  CORE --> PG[(PostgreSQL<br/>keyset pagination)]
  OLD --> CMP{{Compare results<br/>and latency}}
  BFF --> CMP
  CMP --> DASH[Dashboards<br/>parity, P90, P99]`

export const authorizationShadow = `sequenceDiagram
  participant S as Content service
  participant L as In-service check
  participant A as Central authorization
  participant M as Metrics
  S->>L: Can this user view the item?
  S-)A: Same question (shadow)
  L-->>S: Decision (served)
  A-->>S: Decision (compared only)
  S->>M: Match rate and latency
  Note over S,M: Roll out 1% to 100% once the match rate is close to 100%`

export const statusTags = `flowchart LR
  UI[Board UI] -->|REST: set status| CORE[Content service]
  CORE --> T[(Tags table<br/>key and value per item)]
  CORE -->|transactional outbox| EV[[Pub/Sub event]]
  EV --> W[Workflow service]
  EV --> AN[Analytics]
  CORE -->|gRPC listings<br/>include tags| BFF[BFF service]
  BFF --> D[Dashboard]`

export const spaceDeletion = `sequenceDiagram
  participant C as React client
  participant S as Content service
  participant M as Legacy monolith
  C->>S: Delete space and its boards
  S->>M: gRPC: move boards to trash (batch)
  S->>M: gRPC: detach remaining boards
  S->>M: gRPC: delete project
  M-->>S: OK
  S->>S: Delete hierarchy
  S-->>C: 200 OK (synchronous)
  Note over C,M: If any step fails, the whole request is safe to retry`
