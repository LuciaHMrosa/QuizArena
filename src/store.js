export const store = { users: [], quizzes: [] };
export function resetStore() { store.users.length = 0; store.quizzes.length = 0; }
let seeded = false;
export async function seed() {
  if (seeded) return;
  seeded = true;
  store.quizzes.push({ id: 'quiz_demo', title: 'Conhecimentos gerais', description: 'Um desafio rápido para aquecer a mente.', ownerId: 'usr_host', status: 'published', questions: [{ id: 'q_1', prompt: 'Qual planeta é conhecido como planeta vermelho?', options: ['Vênus', 'Marte', 'Júpiter', 'Mercúrio'], correctOption: 1 }, { id: 'q_2', prompt: 'Quantos lados tem um hexágono?', options: ['Cinco', 'Seis', 'Sete', 'Oito'], correctOption: 1 }], attempts: [], createdAt: new Date().toISOString() });
}
