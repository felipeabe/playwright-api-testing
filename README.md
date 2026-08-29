# 🧪 API Automation Testing with Playwright

Projeto de automação de testes de API ponta a ponta (E2E) desenvolvido em **TypeScript** utilizando o framework **Playwright**. A suíte cobre fluxos de autenticação, gerenciamento de links e verificações de integridade (health check), aplicando padrões de design de testes como *Service Layer*, *Fixtures customizadas* e *Factories*.

---

## 🚀 Tecnologias

- [Playwright](https://playwright.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [PostgreSQL](https://www.postgresql.org/)

---

## 📁 Estrutura do Projeto

```plaintext
playwright/
├── e2e/                     # Casos de teste organizados por domínio
│   ├── auth/                # Testes de autenticação (login, cadastro)
│   │   ├── login.spec.ts
│   │   └── register.spec.ts
│   ├── links/               # Testes de CRUD de links
│   │   ├── delete.spec.ts
│   │   ├── get.spec.ts
│   │   └── post.spec.ts
│   └── health.spec.ts       # Verificação de status/saúde da API
└── support/                 # Camada de suporte e infraestrutura de testes
    ├── factories/           # Geração de dados de massa dinâmicos
    │   └── user.ts
    ├── fixtures/            # Extensões e fixtures customizadas do Playwright
    │   ├── authFixtures.ts
    │   ├── linksFixtures.ts
    │   └── index.ts
    ├── services/            # Camada de chamadas HTTP da API (Client/Service Pattern)
    │   ├── auth.ts
    │   └── links.ts
    ├── types/               # Tipagens TypeScript e contratos da API
    │   ├── linkType.ts
    │   └── userType.ts
    └── utils/               # Funções utilitárias auxiliares
        └── generateULID.ts
```
---
## 🏛️ Padrões Adotados
Service Layer Pattern: As chamadas HTTP brutas estão isoladas dentro do diretório support/services, mantendo os arquivos .spec.ts limpos e focados em asserções de negócio.

Custom Fixtures: Utilização do test.extend do Playwright para gerenciar estados compartilhados, sessões de autenticação e instâncias de serviços.

Data Factories: Criação programática de massas de dados para garantir que os testes sejam independentes e idempotentes.
