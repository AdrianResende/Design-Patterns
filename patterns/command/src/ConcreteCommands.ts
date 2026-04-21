import { Command } from "./Command";
import { Receiver } from "./Receiver";

export class GenerateReportCommand implements Command {
  public constructor(
    private readonly receiver: Receiver,
    private readonly periodo: string,
  ) {}

  public executar(): string {
    return this.receiver.gerarRelatorioDeMatriculas(this.periodo);
  }
}

export class NotifyStudentsCommand implements Command {
  public constructor(
    private readonly receiver: Receiver,
    private readonly canal: string,
  ) {}

  public executar(): string {
    return this.receiver.enviarNotificacoesAosAlunos(this.canal);
  }
}