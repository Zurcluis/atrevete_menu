# Variáveis de Ambiente Necessárias

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
DATABASE_URL=postgresql://user:password@host.neon.tech/dbname?sslmode=require
NEON_API_KEY=your_neon_api_key_here
NEON_PROJECT_ID=your_neon_project_id_here
MAX_CONNECTIONS=20
IDLE_TIMEOUT=60000
CONNECTION_TIMEOUT=15000
```

## Descrição das Variáveis

- **DATABASE_URL**: URL de conexão completa do banco de dados Neon
- **NEON_API_KEY**: Chave da API do Neon para gerenciamento de branches
- **NEON_PROJECT_ID**: ID do projeto no Neon
- **MAX_CONNECTIONS**: Número máximo de conexões no pool (padrão: 20)
- **IDLE_TIMEOUT**: Timeout para conexões idle em ms (padrão: 60000)
- **CONNECTION_TIMEOUT**: Timeout para estabelecer conexão em ms (padrão: 15000)

