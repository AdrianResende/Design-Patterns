import { Command } from "./Command";

export class Invoker {
  private readonly fila: Command[] = [];

  public agendarComando(comando: Command): void {
    this.fila.push(comando);
  }

  public executarTodos(): string[] {
    const resultados = this.fila.map((comando) => comando.executar());

    this.fila.length = 0;

    return resultados;
  }

}