const socket: WebSocket = new WebSocket('ws://localhost:7001');
const log: HTMLPreElement = document.getElementById('log')! as HTMLPreElement;
let isConnected = false;

socket.onopen = () => {
  isConnected = true;
  log.innerText += '✅ Conectado ao servidor.\n';
  updateButtonStates();
};

socket.onmessage = (event) => {
  log.innerText += `\n--- Resposta do Servidor ---\n${event.data}\n`;
  log.scrollTop = log.scrollHeight; // Auto-scroll
};

socket.onclose = () => {
  isConnected = false;
  log.innerText += '\n❌ Desconectado do servidor.\n';
  log.innerText += '💡 Recarregue a página (F5) para reconectar.\n';
  updateButtonStates();
};

socket.onerror = () => {
  log.innerText += '\n⚠️ Erro na conexão com o servidor.\n';
};

// Atualiza estado dos botões
function updateButtonStates() {
  const calcBtn = document.getElementById('calcBtn') as HTMLButtonElement;
  const closeBtn = document.getElementById('closeBtn') as HTMLButtonElement;
  
  if (calcBtn && closeBtn) {
    calcBtn.disabled = !isConnected;
    closeBtn.disabled = !isConnected;
  }
}

// Função para formatar a requisição no protocolo
function formatRequest(operation: string, operand1: number, operand2: number): string {
  return `OPERATION: ${operation}\nOPERAND1: ${operand1}\nOPERAND2: ${operand2}`;
}

// Função para enviar cálculo
(window as any).calcular = () => {
  if (!isConnected) {
    log.innerText += '\n⚠️ ERRO: Não conectado ao servidor. Recarregue a página.\n';
    return;
  }

  const operationSelect = document.getElementById('operation')! as HTMLSelectElement;
  const operand1Input = document.getElementById('operand1')! as HTMLInputElement;
  const operand2Input = document.getElementById('operand2')! as HTMLInputElement;

  const operation = operationSelect.value;
  const operand1 = parseFloat(operand1Input.value);
  const operand2 = parseFloat(operand2Input.value);

  if (isNaN(operand1) || isNaN(operand2)) {
    log.innerText += '\n⚠️ ERRO: Por favor, insira valores numéricos válidos.\n';
    return;
  }

  const request = formatRequest(operation, operand1, operand2);
  socket.send(request);
  log.innerText += `\n--- Requisição Enviada ---\n${request}\n`;
};

// Função para encerrar conexão
(window as any).encerrar = () => {
  if (!isConnected) {
    log.innerText += '\n⚠️ Já está desconectado.\n';
    return;
  }
  
  socket.send('');
  log.innerText += '\n🔌 Solicitando encerramento da conexão...\n';
};
