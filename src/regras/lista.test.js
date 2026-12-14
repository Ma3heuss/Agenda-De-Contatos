import { contatos } from '../data/contatos.js';
import { nomesDosContatos, buscarPorId, buscarContatos, ordenarPorNome, agruparPorLetra, aniversariantesDoMes } from './lista.js';


test('nomesDosContatos devolve os 15 nomes, na ordem da lista', () => {
  const nomes = nomesDosContatos(contatos);
  expect(nomes.length).toBe(15);
  expect(nomes[0]).toBe('Mariana Souza');
});

test('nomesDosContatos de uma lista com dois contatos', () => {
  expect(nomesDosContatos([contatos[0], contatos[1]])).toEqual(['Mariana Souza', 'Bruno Carvalho']);
});

// teste do buscar pro ID
test('buscarPorId acha o Álvaro, de id 4', () => {
  expect(buscarPorId(contatos, 4).nome).toBe('Álvaro Mendes');
});

test('buscarPorId de um id que não existe: undefined', () => {
  expect(buscarPorId(contatos, 99)).toBe(undefined);
});

// cinco testes para a buscarContatos
// Os ids de uma lista de contatos: deixa os resultados fáceis de comparar.
// aula: listas a fundo

const ids = (lista) => lista.map((contato) => contato.id);

test.each([
  ['ana', [1, 5, 7]],
  ['MAR', [1, 3, 15]],
  ['9876', [1, 10, 11]],
  ['zé', []],
])('buscarContatos com "%s"', (termo, esperado) => {
  expect(ids(buscarContatos(contatos, termo))).toEqual(esperado);
});

test('buscarContatos com termo vazio devolve todos', () => {
  expect(buscarContatos(contatos, '   ').length).toBe(15);
});


/// teste ordem por nome
//aula: listas a fundo

test('ordena os contatos por nome',() => {
    const resultado = ordenarPorNome(contatos);

    expect(resultado[0].nome).toBe('Álvaro Mendes');
    expect(resultado[14].nome).toBe('Rafael Gomes');

})

test('não modifica a lista original', () => {
  ordenarPorNome(contatos);

  expect(contatos[0].nome).toBe('Mariana Souza');
});


// aula sem rasurar a original
test('agruparPorLetra: as 12 letras, em ordem, com a lista ordenada', () => {
  const grupos = agruparPorLetra(ordenarPorNome(contatos));
  expect(Object.keys(grupos).join('')).toBe('ABCDEFGHJMPR');
});

test('agruparPorLetra: Álvaro e Ana juntos no A', () => {
  const grupos = agruparPorLetra(ordenarPorNome(contatos));
  expect(nomesDosContatos(grupos.A)).toEqual(['Álvaro Mendes', 'Ana Beatriz Costa']);
});



//teste aniversario do mes

test('aniversariantes de outubro (10) em ordem crescente', () => {
  expect(nomesDosContatos(aniversariantesDoMes(contatos, 10))).toEqual([ 'Juliana Ribeiro', 'Mariana Souza']);
});

test('aniversariantes de março (3) em ordem crescente', () => {
  expect(nomesDosContatos(aniversariantesDoMes(contatos, 3))).toEqual([ 'Fernanda Lima', 'Bruno Carvalho']);
});

test('verificar se o null funciona', () => {
  expect(nomesDosContatos(aniversariantesDoMes([contatos[10]], 3))).toEqual([]);
});