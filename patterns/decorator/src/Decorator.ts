import { Component } from "./Component";

export abstract class Decorator implements Component {
  public constructor(protected readonly componenteBase: Component) {}

  public descreverConteudo(): string {
    return this.componenteBase.descreverConteudo();
  }
}