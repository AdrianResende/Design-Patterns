import { Decorator } from "./Decorator";

export class SignatureDecorator extends Decorator {
  public descreverConteudo(): string {
    return `${super.descreverConteudo()} | assinatura da secretaria`;
  }
}

export class EncryptionDecorator extends Decorator {
  public descreverConteudo(): string {
    return `${super.descreverConteudo()} | criptografia ativa`;
  }
}