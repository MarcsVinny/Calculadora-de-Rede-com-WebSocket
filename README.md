# 🧮 Calculadora de Rede com WebSocket

Projeto de calculadora em rede usando WebSockets em TypeScript, com cliente no navegador e servidor em Node.js.

## 📋 Descrição

Este projeto implementa um serviço de calculadora que utiliza um mini-protocolo baseado em linhas para comunicação entre cliente e servidor via WebSocket.

## 🚀 Tecnologias

- **TypeScript** - Linguagem de programação
- **Node.js** - Runtime do servidor
- **WebSocket (ws)** - Comunicação em tempo real
- **Parcel** - Bundler para o cliente

## 📦 Estrutura do Projeto

```
.
├── hello-sockets - server/    # Servidor WebSocket
│   ├── src/
│   │   └── server.ts         # Código do servidor
│   └── package.json
│
└── hello-sockets-client/      # Cliente web
    ├── src/
    │   ├── index.html        # Interface HTML
    │   └── client.ts         # Código do cliente
    └── package.json
```

## 🔧 Instalação

### Servidor
```bash
cd "hello-sockets - server"
npm install
npm run build
```

### Cliente
```bash
cd hello-sockets-client
npm install
```

## ▶️ Execução

### 1. Iniciar o Servidor (Terminal 1)
```bash
cd "hello-sockets - server"
npm start
```
O servidor iniciará na porta **7001**.

### 2. Iniciar o Cliente (Terminal 2)
```bash
cd hello-sockets-client
npm start
```
O cliente abrirá automaticamente no navegador em **http://localhost:1234**.

## 📡 Protocolo de Comunicação

### Requisição (Cliente → Servidor)
```
OPERATION: ADD
OPERAND1: 5.2
OPERAND2: 3.8
```

### Resposta (Servidor → Cliente)
```
RESULT: 9
STATUS: OK
MESSAGE: Operação concluída com sucesso
```

## 🧪 Operações Suportadas

- **ADD** - Adição
- **SUB** - Subtração
- **MUL** - Multiplicação
- **DIV** - Divisão

## ⚠️ Tratamento de Erros

O servidor trata os seguintes erros:
- ❌ Divisão por zero
- ❌ Operação inválida
- ❌ Formato de mensagem incorreto

## 🔌 Encerramento da Conexão

Para encerrar a conexão, o cliente envia uma string vazia e o servidor fecha o WebSocket.

## 👨‍💻 Autor

Desenvolvido como projeto acadêmico.

## 📄 Licença

Este projeto é de código aberto para fins educacionais.
