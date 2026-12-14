// npm run agenda: mostra a agenda no terminal.
// Com uma palavra no fim, busca: npm run agenda mar
import { contatos } from '../data/contatos.js';
import { descreverContato, formatarAniversario, } from '../regras/contato.js';
import { buscarContatos, ordenarPorNome, agruparPorLetra, nomesDosContatos } from '../regras/lista.js';

let termo = '';
if (process.argv[2]) {
  termo = process.argv[2];
}
const encontrados = buscarContatos(contatos, termo);
const ordenados = ordenarPorNome(encontrados)


console.log(`Agenda: ${contatos.length} contatos`);
console.log(`Encontrados: ${encontrados.length}`);



for (const contato of ordenados) {
  console.log(`${descreverContato(contato)}, aniversario ${formatarAniversario(contato)}`);
}

// aula sem rasurar a original
console.log('');
const porLetra = agruparPorLetra(encontrados);
for (const [letra, daLetra] of Object.entries(porLetra)) {
  console.log(`${letra}: ${nomesDosContatos(daLetra).join(', ')}`);
}
