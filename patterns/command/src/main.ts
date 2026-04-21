import { GenerateReportCommand, NotifyStudentsCommand } from "./ConcreteCommands";
import { Invoker } from "./Invoker";
import { Receiver } from "./Receiver";

function executarExemploCommand(): void {
  const receiver = new Receiver();
  const invoker = new Invoker();

  invoker.agendarComando(new GenerateReportCommand(receiver, "2026.1"));
  invoker.agendarComando(new NotifyStudentsCommand(receiver, "email"));

  console.log("Command: o invoker executa objetos pela interface Command.");
  console.log("");
  console.log("Execucao:");
  invoker.executarTodos().forEach((resultado) => console.log(resultado));
}

executarExemploCommand();