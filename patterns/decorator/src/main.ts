import { Component } from "./Component";
import { ConcreteComponent } from "./ConcreteComponent";
import { EncryptionDecorator, SignatureDecorator } from "./ConcreteDecorators";

function mostrarSaidaDoComponente(componente: Component): void {
  console.log(componente.descreverConteudo());
}

function executarExemploDecorator(): void {
  const componenteSimples: Component = new ConcreteComponent();
  const componenteAssinado: Component = new SignatureDecorator(componenteSimples);
  const componenteProtegido: Component = new EncryptionDecorator(componenteAssinado);

  console.log("Decorator: o cliente depende apenas da interface Component.");
  console.log("");
  console.log("Componente simples:");
  mostrarSaidaDoComponente(componenteSimples);
  console.log("");
  console.log("Componente decorado dinamicamente:");
  mostrarSaidaDoComponente(componenteProtegido);
}

executarExemploDecorator();