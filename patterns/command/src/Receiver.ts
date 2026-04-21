export class Receiver {
  public gerarRelatorioDeMatriculas(periodo: string): string {
    return `Receiver: gerando relatorio de matriculas do periodo ${periodo}.`;
  }

  public enviarNotificacoesAosAlunos(canal: string): string {
    return `Receiver: enviando notificacoes aos alunos pelo canal ${canal}.`;
  }
}