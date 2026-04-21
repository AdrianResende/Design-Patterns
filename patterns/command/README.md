# Command

Exemplo simples do padrao Command.

## Estrutura

- Command: interface de comando.
- ConcreteCommandA e ConcreteCommandB: comandos concretos.
- Receiver: executa a acao real.
- Invoker: guarda e dispara os comandos.
- Client: teste no arquivo principal.

## Executar

```bash
npm run command
```

## Saida esperada

```text
Command: o invoker executa objetos pela interface Command.
Receiver: gerando relatorio...
Receiver: enviando notificacoes...
```