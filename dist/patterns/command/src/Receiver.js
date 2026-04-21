"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Receiver = void 0;
class Receiver {
    gerarRelatorioDeMatriculas(periodo) {
        return `Receiver: gerando relatorio de matriculas do periodo ${periodo}.`;
    }
    enviarNotificacoesAosAlunos(canal) {
        return `Receiver: enviando notificacoes aos alunos pelo canal ${canal}.`;
    }
}
exports.Receiver = Receiver;
