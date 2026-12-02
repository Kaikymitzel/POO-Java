class Funcionario {
  #salario;

  constructor(nome, cargo, salario) {
    this.nome = nome;
    this.cargo = cargo;
    this.#salario = salario;
  }

  apresentar() {
    return `Olá, meu nome é ${this.nome} e meu cargo é ${this.cargo}.`;
  }

  calcularBonus() {
    return this.#salario * 0.1;
  }

  verSalario() {
    return this.#salario;
  }

  aumentarSalario(valor) {
    if (valor > 0) {
      this.#salario += valor;
    } else {
      console.log('O valor do aumento deve ser maior que zero.');
    }
  }
}

class Desenvolvedor extends Funcionario {
  constructor(nome, salario, linguagem) {
    super(nome, 'Desenvolvedor', salario);
    this.linguagem = linguagem;
  }

  apresentar() {
    return `${super.apresentar()} Programo em ${this.linguagem}.`;
  }

  calcularBonus() {
    return this.verSalario() * 0.2;
  }
}

class Designer extends Funcionario {
  constructor(nome, salario, ferramenta) {
    super(nome, 'Designer', salario);
    this.ferramenta = ferramenta;
  }

  apresentar() {
    return `${super.apresentar()} Trabalho com ${this.ferramenta}.`;
  }

  calcularBonus() {
    return this.verSalario() * 0.15;
  }
}

const dev = new Desenvolvedor('Ana', 6000, 'JavaScript');
const designer = new Designer('Carlos', 4500, 'Figma');

const funcionarios = [dev, designer];

for (const f of funcionarios) {
  console.log(f.apresentar());
  console.log(`Salário atual: R$ ${f.verSalario().toFixed(2)}`);
  console.log(`Bônus: R$ ${f.calcularBonus().toFixed(2)}`);
  console.log('-----------------------------');
}

dev.aumentarSalario(500);
console.log(`Novo salário da ${dev.nome}: R$ ${dev.verSalario().toFixed(2)}`);
