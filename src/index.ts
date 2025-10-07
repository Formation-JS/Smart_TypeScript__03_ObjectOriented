import { Person } from './models/person.model.js';

console.log('Hello Smart 🤠');

const p1 = new Person('Zaza', 'Vanderquack', 2001, 2, 13, 'Zaz');
console.log(p1);

// Utilisation d'une méthode de l'instance
// p1.sayHello();

// Utilisation en "cassant" le context "this" (RUNTIME !!!)
// Cas réel : Utilisation d'une méthode d'une instance dans un listener
const btnDemo = document.getElementById('btn-demo') as HTMLButtonElement;

btnDemo.addEventListener('click', p1.sayHello);
// → Le mot clef "this" est le context d'execution
//   Pour résoudre le probleme : 
//   - Ne pas casser le context 
//     • Définir un bloc de code qui execute le fonction
//     • Ne jamais transmettre la méthode directement
//   - Lier le context explicitement via
//     • Fonction fleché dans la déclaration
//     • Utilisation de la méthode ".bind(...)"
