"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotifyStudentsCommand = exports.GenerateReportCommand = void 0;
class GenerateReportCommand {
    constructor(receiver, periodo) {
        this.receiver = receiver;
        this.periodo = periodo;
    }
    executar() {
        return this.receiver.gerarRelatorioDeMatriculas(this.periodo);
    }
}
exports.GenerateReportCommand = GenerateReportCommand;
class NotifyStudentsCommand {
    constructor(receiver, canal) {
        this.receiver = receiver;
        this.canal = canal;
    }
    executar() {
        return this.receiver.enviarNotificacoesAosAlunos(this.canal);
    }
}
exports.NotifyStudentsCommand = NotifyStudentsCommand;
