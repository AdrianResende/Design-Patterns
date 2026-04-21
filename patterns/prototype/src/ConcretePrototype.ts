import { Prototype } from "./Prototype";

export class ConcretePrototypeA implements Prototype {
  public constructor(
    private readonly nome: string,
    private readonly area: string,
  ) {}

  public clonar(): Prototype {
    return new ConcretePrototypeA(this.nome, this.area);
  }

  public descrever(): string {
    return `ConcretePrototypeA => nome: ${this.nome}, area: ${this.area}`;
  }
}

export class ConcretePrototypeB implements Prototype {
  public constructor(
    private readonly titulo: string,
    private readonly categoria: string,
    private readonly etiquetas: string[],
  ) {}

  public clonar(): Prototype {
    return new ConcretePrototypeB(this.titulo, this.categoria, [...this.etiquetas]);
  }

  public descrever(): string {
    return `ConcretePrototypeB => titulo: ${this.titulo}, categoria: ${this.categoria}, etiquetas: ${this.etiquetas.join(", ")}`;
  }
}