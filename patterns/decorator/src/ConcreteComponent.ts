import { Component } from "./Component";

export class ConcreteComponent implements Component {
  public descreverConteudo(): string {
    return "Conteudo base do documento";
  }
}