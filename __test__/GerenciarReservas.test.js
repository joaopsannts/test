const { default: expect } = require("expect");
const {
  criarReserva,
  obterEstadoInicial,
  ObterReservas,
  obterSalaPorId,
  obterSalas,
  ResetarBancoDeDados,
  resetarBancoDados,
} = require("../gerenciadorReservas");

let estadoInicial;

beforeEach(() => {
  estadoInicial = obterEstadoInicial();
});
afterEach(() => {
  resetarBancoDados(estadoInicial);
});

describe("teste inicial", () => {
  test("RF-01 - VALIDAÇÃO DE SALA", () => {
    const resultado = criarReserva(
      "SALA999",
      "2025-11-05T16:30:00Z",
      "2025-11-05T19:00:00Z",
      5,
      false
    );
    expect(resultado.erro).toBe('Sala não encontrada.')
  });
});
