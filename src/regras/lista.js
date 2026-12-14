// Etapas 2 e 3 (E14 e E15): perguntas para a lista de contatos.
// Nenhuma delas muda a lista que recebe.
//
// Etapa 2 (E14), com export:
//   nomesDosContatos(contatos)       a lista só com os nomes
//   buscarPorId(contatos, id)        o contato daquele id, ou undefined
//   buscarContatos(contatos, termo)  os contatos com o termo no nome ou no telefone
//   ordenarPorNome(contatos)         uma lista nova, em ordem alfabética
//
// Etapa 3 (E15), com export:
//   agruparPorLetra(contatos)            { A: [...], B: [...] }
//   aniversariantesDoMes(contatos, mes)  quem faz aniversário no mês, do dia menor ao maior
//
// O que cada uma recebe e devolve, com exemplos, está no enunciado do Projeto 2.


// a função nomesDosContatos(contatos), que devolve a lista só com os nomes, na mesma ordem
// aula lista a fundo
import { inicial } from './texto.js';


export function nomesDosContatos(contatos) {
  return contatos.map((contato) => contato.nome);
}


// a função buscarPorId(contatos, id), que devolve a ficha do contato com aquele id, ou undefined


export function buscarPorId(contatos, id) {
  return contatos.find((contato) => contato.id === id);
}

// a função buscarContatos(contatos, termo), que devolve quem tem o termo no nome ou no telefone
// Os contatos que têm o termo no nome (sem diferenciar maiúsculas) ou no telefone.
// Termo vazio, ou só com espaços, devolve todos.
// aula: listas a fundo

export function buscarContatos(contatos, termo) {
  const procurado = termo.trim().toLowerCase();
  return contatos.filter((contato) => {
    const noNome = contato.nome.toLowerCase().includes(procurado);
    const noTelefone = contato.telefone.includes(procurado);
    return noNome || noTelefone;
  });
}
// a função ordenarPorNome(contatos), que devolve uma cópia da lista em ordem alfabética
// aula: listas a fundo
export function ordenarPorNome(contatos){
    const copiaOrdem = [...contatos];
    copiaOrdem.sort((a,b) => a.nome.localeCompare(b.nome));
    return copiaOrdem
}

// Os contatos separados pela inicial do nome: { A: [...], B: [...] }.
// Cada letra guarda os contatos na ordem em que vieram.
// aula sem rasurar o original
export function agruparPorLetra(contatos) {
  return contatos.reduce((grupos, contato) => {
    const letra = inicial(contato.nome);
    if (grupos[letra] === undefined) {
      grupos[letra] = [];
    }
    grupos[letra].push(contato);
    return grupos;
  }, {});
}
// devolve quem faz aniversario no mes, no dia menoar ao maior

export function aniversariantesDoMes(contatos, mes) {
  let listaMes = contatos.filter((contato) => (contato.aniversario !== null && contato.aniversario.mes === mes));
  listaMes = listaMes.sort((a, b) => a.aniversario.dia - b.aniversario.dia);
  return listaMes
}

