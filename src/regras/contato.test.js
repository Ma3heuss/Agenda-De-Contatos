// teste que confere a ficha inteira que a criarCOntato devolve
// aula: objeto

import { contatos } from '../data/contatos.js';
import { criarContato, descreverContato } from './contato.js';
import { formatarAniversario } from './contato.js';


const dados = {
  nome: '  Rafaela Lopes ',
  telefone: '(11) 91234-5678',
  email: '',
  grupo: 'amigos',
  aniversario: { dia: 2, mes: 9 },
};

test('criarContato monta a ficha, sem os espaços das pontas', () => {
  expect(criarContato(16, dados)).toEqual({
    id: 16,
    nome: 'Rafaela Lopes',
    telefone: '(11) 91234-5678',
    email: '',
    grupo: 'amigos',
    aniversario: { dia: 2, mes: 9 },
    favorito: false,
  });
});


// o teste que le o dia e o mes na ficha de dentro
// aula: objeto

test('criarContato guarda o aniversário, uma ficha dentro da ficha', () => {
  const contato = criarContato(16, dados);
  expect(contato.aniversario.dia).toBe(2);
  expect(contato.aniversario.mes).toBe(9);
});


//testar a descreverContato
// aula: Objeto

test('descreverContato da Mariana', () => {
  expect(descreverContato(contatos[0])).toBe('Mariana Souza, (11) 98765-4321, Amigos');
});

test('descreverContato da Helena, do grupo familia', () => {
  expect(descreverContato(contatos[2])).toBe('Helena Martins, (11) 3456-7890, Família');
});

// o teste formatarAniversaio 3
// aula: objeto

test('formata aniversario da mariana', () => {
    expect(formatarAniversario(contatos[0])).toBe('30/10')
});

test('formata aniversario da fernanda', () => {
    expect(formatarAniversario(contatos[8])).toBe('03/03')
});

test('retorna sem data para daniel', () => {
    expect(formatarAniversario(contatos[10])).toBe("sem data")
});
