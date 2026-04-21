"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ConcreteCommands_1 = require("./ConcreteCommands");
const Invoker_1 = require("./Invoker");
const Receiver_1 = require("./Receiver");
function executarExemploCommand() {
    const receiver = new Receiver_1.Receiver();
    const invoker = new Invoker_1.Invoker();
    invoker.agendarComando(new ConcreteCommands_1.GenerateReportCommand(receiver, "2026.1"));
    invoker.agendarComando(new ConcreteCommands_1.NotifyStudentsCommand(receiver, "email"));
    console.log("Command: o invoker executa objetos pela interface Command.");
    console.log("");
    console.log("Execucao:");
    invoker.executarTodos().forEach((resultado) => console.log(resultado));
}
executarExemploCommand();
