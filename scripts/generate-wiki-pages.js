import { mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = async path => readFile(new URL(path, root), 'utf8');
const outDir = new URL('../docs/wiki-pages/', import.meta.url);
await mkdir(outDir, { recursive: true });

const nav = '\n\n---\n\n[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)\n';
const save = async (name, title, body) => writeFile(new URL(name, outDir), `# ${title}\n\n${body.trim()}${nav}`, 'utf8');
const linked = value => value
  .replaceAll('../04-relatorio-execucao.md', '[[Execution report]]')
  .replaceAll('04-relatorio-execucao.md', '[[Execution report]]')
  .replaceAll('09-relatorio-final-qa.md', '[[QA final report]]')
  .replaceAll('04-matriz-rastreabilidade.md', '[[Traceability matrix]]')
  .replaceAll('03-cenarios-e-casos.md', '[[Test scenarios and cases]]')
  .replaceAll('02-plano-de-testes.md', '[[Test plan]]')
  .replaceAll('01-visao-e-requisitos.md', '[[Requirements specification]]')
  .replaceAll('05-politica-de-testes.md', '[[QA policy]]')
  .replaceAll('06-estrategia-de-testes.md', '[[QA strategy]]')
  .replaceAll('08-metricas.md', '[[Quality metrics]]')
  .replaceAll('07-selecao-automacao.md', '[[Automation strategy]]')
  .replaceAll('qa/01-aplicacao-tecnicas.md', '[[Test techniques]]')
  .replaceAll('qa/02-casos-manuais-complementares.md', '[[Test scenarios and cases]]')
  .replaceAll('qa/03-missoes-exploratorias.md', '[[Playwright exploration report]]')
  .replaceAll('qa/04-casos-automatizados-execucao.md', '[[Automation results]]')
  .replaceAll('defeitos/BUG-DOC-001.md', '[[BUG-DOC-001]]')
  .replaceAll('defeitos/BUG-QUESTION-001.md', '[[BUG-QUESTION-001]]')
  .replaceAll('defeitos/BUG-API-001.md', '[[BUG-API-001]]')
  .replaceAll('defeitos/BUG-API-002.md', '[[BUG-API-002]]')
  .replace(/\]\((?:\.\.\/)?evidencias\/([^)]+)\)/g, '] (https://github.com/LuciaHMrosa/QuizArena/blob/main/docs/evidencias/$1)'.replace('] ', ']'));

const requirements = await read('docs/01-visao-e-requisitos.md');
const casesA = await read('docs/03-cenarios-e-casos.md');
const casesB = await read('docs/qa/02-casos-manuais-complementares.md');
const allCases = [];
for (const source of [casesA, casesB]) {
  const matches = [...source.matchAll(/^### (CT-[^\r\n]+)$/gm)];
  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index;
    const end = matches[i + 1]?.index ?? source.length;
    allCases.push({ heading: matches[i][1], body: source.slice(start, end).trim() });
  }
}
if (allCases.length !== 63) throw new Error(`Expected 63 documented cases; parsed ${allCases.length}`);
const groups = {
  'Case-Authentication.md': ['Authentication and account cases', c => /CT-(AUTH|API-AUTH)-/.test(c.heading)],
  'Case-Quizzes.md': ['Quiz lifecycle cases', c => /CT-QUIZ-/.test(c.heading)],
  'Case-Questions.md': ['Questions and alternatives cases', c => /CT-(QUESTION|API-QUESTION)-/.test(c.heading)],
  'Case-Participation.md': ['Quiz participation cases', c => /CT-PLAY-/.test(c.heading) && !/resultado|resultados|percentual com divisão|arredondamento/i.test(c.heading)],
  'Case-Results.md': ['Results and scoring cases', c => /CT-(RESULT|API-RESULT|PLAY)-/.test(c.heading) && /resultado|resultados|percentual com divisão|arredondamento|acesso a resultado/i.test(c.heading)],
  'Case-Ranking.md': ['Ranking cases', c => /CT-RANK-/.test(c.heading)],
  'Case-UI-API-Integration.md': ['Interface, API, integration and compatibility cases', c => /CT-(DOC|UI|INT|API-(?!AUTH|QUESTION|RESULT)-)/.test(c.heading)],
};
const categorized = new Set();
for (const [filename, [title, predicate]] of Object.entries(groups)) {
  const selected = allCases.filter(predicate);
  for (const c of selected) categorized.add(c);
  await save(filename, title, selected.map(c => linked(c.body)).join('\n\n'));
}
if (categorized.size !== 63) {
  const missed = allCases.filter(c => !categorized.has(c)).map(c => c.heading);
  throw new Error(`Case pages do not cover all 63 cases; missing: ${missed.join(', ')}`);
}

const [readme, policy, strategy, plan, matrix, execution, finalReport, automation, techniques, missions, automated] = await Promise.all([
  read('README.md'), read('docs/05-politica-de-testes.md'), read('docs/06-estrategia-de-testes.md'),
  read('docs/02-plano-de-testes.md'), read('docs/04-matriz-rastreabilidade.md'), read('docs/04-relatorio-execucao.md'),
  read('docs/09-relatorio-final-qa.md'), read('docs/07-selecao-automacao.md'), read('docs/qa/01-aplicacao-tecnicas.md'),
  read('docs/qa/03-missoes-exploratorias.md'), read('docs/qa/04-casos-automatizados-execucao.md'),
]);
const splitSection = (text, heading) => {
  const start = text.indexOf(heading);
  if (start < 0) return '';
  const tail = text.slice(start);
  const next = tail.slice(heading.length).search(/^## /m);
  return tail.slice(0, next < 0 ? undefined : heading.length + next).trim();
};
await save('Home.md', 'QuizArena QA Wiki', `Welcome to the QuizArena QA knowledge base. QuizArena is a didactic quiz platform and a portfolio project focused on systematic software quality: requirements, reproducible tests, exploratory charters, API/UI automation, traceability and evidence.\n\n## Project\n\n- [[Project overview]] · [[Functional requirements]] · [[Nonfunctional requirements]] · [[Business rules]] · [[Technologies]] · [[Architecture]]\n\n## QA\n\n- [[QA policy]] · [[QA strategy]] · [[Test plan]] · [[Requirements specification]] · [[Test scenarios and cases]] · [[Test techniques]] · [[Traceability matrix]] · [[Quality metrics]] · [[QA final report]]\n\n## Test cases\n\nThe catalog contains **63 manually structured cases** distributed by feature: [[Authentication cases]], [[Quiz lifecycle cases]], [[Questions and alternatives cases]], [[Participation cases]], [[Results and scoring cases]], [[Ranking cases]], and [[UI API integration cases]]. Automation and exploration have separate pages: [[API automation]], [[Cypress automation]], [[Playwright automation]].\n\n## Quality status\n\nAPI automation: 22 executed, 19 passed and 3 failed on confirmed defects. Cypress: complete recorded run of 7, with 5 passed and 2 failed. Playwright MCP: exploratory mission EX-01 partial and EX-02 not fully executed. Four confirmed defects remain intentionally reproducible: [[BUG-DOC-001]], [[BUG-QUESTION-001]], [[BUG-API-001]], [[BUG-API-002]]. See [[Execution report]], [[Automation results]], [[API test report]], [[Cypress test report]], and [[Playwright exploration report]].`);
await save('Project-Overview.md', 'Project overview', `## Purpose\n\nQuizArena is a portfolio MVP for creating quizzes, participating once, viewing scores and comparing rankings. Its primary educational purpose is to demonstrate QA practice with traceable requirements, techniques, manual cases, exploratory testing, automation and reproducible defect reports.\n\n## Features\n\nRegistration/login/logout, quiz authoring, question and alternative management, publication/closure, participation, scoring, personal results, ranking, REST API, OpenAPI and a responsive web interface.\n\n## Quality status\n\nThe current local review records 63 structured test cases, 22 API tests (19 passed, 3 failed), 7 Cypress tests (5 passed, 2 failed), partial Playwright exploration and four confirmed open defects. Defects remain preserved by design.\n\n## Navigation\n\n[[Home]] · [[Requirements specification]] · [[QA final report]] · [[Defects]] · [[Automation results]]`);
await save('Functional-Requirements.md', 'Functional requirements', splitSection(requirements, '## Requisitos funcionais'));
await save('Nonfunctional-Requirements.md', 'Nonfunctional requirements', splitSection(requirements, '## Requisitos não funcionais'));
await save('Business-Rules.md', 'Business rules', splitSection(requirements, '## Regras de negócio e critérios'));
await save('Requirements-Specification.md', 'Requirements specification', linked(requirements));
await save('Technologies.md', 'Technologies', `Node.js 20+, Express, EJS, JavaScript, CSS, express-session, bcryptjs and OpenAPI 3. API tests use the built-in Node test runner; browser flows use Cypress; exploratory browser work uses Playwright MCP. The project stores state in memory and is intended for local educational use.\n\nSee [[Architecture]], [[Automation strategy]], and [project source](https://github.com/LuciaHMrosa/QuizArena).`);
await save('Architecture.md', 'Architecture and application behavior', `The Express process serves EJS web pages and JSON REST endpoints from a single application. The in-memory store contains users and quizzes; sessions are signed with a random per-process secret unless SESSION_SECRET is supplied. Passwords registered by users are bcrypt-hashed.\n\nThe quiz lifecycle is draft → published → closed. Quiz and question mutations require the owner; attempts are accepted once from eligible authenticated users. OpenAPI is in \`docs/openapi.yaml\`, served as YAML under \`/api-docs/openapi.yaml\`; the current Swagger UI issue is intentionally preserved as BUG-DOC-001.\n\nThe server seeds a public sample quiz. New accounts are created through registration; no fixed demo credentials are shipped. See [[Business rules]], [[Traceability matrix]], and [[BUG-DOC-001]].`);
await save('QA-Policy.md', 'QA policy', linked(policy));
await save('QA-Strategy.md', 'QA strategy', linked(strategy));
await save('Test-Plan.md', 'Test plan', linked(plan));
await save('Test-Scenarios.md', 'Test scenarios and cases', `The 63 manually structured cases are provided in functional pages. The source case descriptions retain objective, traceability, preconditions, data, steps, expected behavior and observed status/evidence when executed.\n\n${linked(casesA)}\n\n${linked(casesB)}`);
await save('Test-Techniques.md', 'Test techniques', linked(techniques));
await save('Traceability-Matrix.md', 'Traceability matrix', linked(matrix));
await save('Quality-Metrics.md', 'Quality metrics', `${linked(await read('docs/08-metricas.md'))}\n\n## Current execution snapshot\n\n${execution.split('## API — execução real')[0]}`);
await save('Execution-Report.md', 'Execution report', linked(execution));
await save('QA-Final-Report.md', 'QA final report', linked(finalReport));
await save('API-Test-Report.md', 'API test report', `${automated.slice(automated.indexOf('## API —'), automated.indexOf('## Cypress —'))}\n\nThe current complete run is recorded in [[Execution report]].`);
await save('Cypress-Test-Report.md', 'Cypress test report', `${automated.slice(automated.indexOf('## Cypress —'))}\n\nThe current complete run is recorded in [[Execution report]].`);
await save('Playwright-Exploration-Report.md', 'Playwright MCP exploration report', linked(missions));
await save('Automation-Strategy.md', 'Automation strategy', `${linked(automation)}\n\n## Tool roles\n\n- **Node test runner + fetch:** deterministic API contract, integration, validation, state and authorization checks.\n- **Cypress:** repeatable browser-level flows and basic responsive regression.\n- **Playwright MCP:** human-guided exploration of the running application, navigation, visual state, browser console and unexpected behavior. Exploration is documented separately and is not treated as automated pass/fail coverage.`);
await save('API-Automation.md', 'API automation', `${automated.slice(automated.indexOf('## API —'), automated.indexOf('## Cypress —'))}\n\nSource: \`tests/api/quizarena.test.js\`.`);
await save('Cypress-Automation.md', 'Web automation with Cypress', `${automated.slice(automated.indexOf('## Cypress —'))}\n\nSource: \`tests/web/core-flows.cy.js\`.`);
await save('Playwright-Automation.md', 'Interface exploration with Playwright MCP', linked(missions));
await save('Automation-Results.md', 'Automation results', linked(automated));
await save('Automation-Limitations.md', 'Automation limitations', `The API suite covers selected backend rules and runs with ephemeral in-process state. Cypress covers seven chosen web flows and one mobile-width viewport, not all screens or browsers. A later rerun ended after five cases without a final runner summary; it is not counted as a complete run. Playwright missions are exploratory and EX-02 is incomplete. Performance, concurrency, offensive security and broad compatibility have not been assessed. Store persistence does not survive a process restart.\n\nSee [[Execution report]], [[API test report]], [[Cypress test report]], and [[Playwright exploration report]].`);

const defects = ['BUG-DOC-001','BUG-QUESTION-001','BUG-API-001','BUG-API-002'];
const issueUrls = {
  'BUG-DOC-001':'https://github.com/LuciaHMrosa/QuizArena/issues/1',
  'BUG-API-002':'https://github.com/LuciaHMrosa/QuizArena/issues/2',
  'BUG-QUESTION-001':'https://github.com/LuciaHMrosa/QuizArena/issues/3',
  'BUG-API-001':'https://github.com/LuciaHMrosa/QuizArena/issues/4',
};
await save('Defects.md', 'Defects index', `Four confirmed reproducible defects remain open. The corresponding public GitHub Issues are linked below.\n\n${defects.map(id => `- [[${id}]] — [GitHub Issue](${issueUrls[id]})`).join('\n')}\n\nReproduction records and evidence are also stored under \`docs/defeitos/\` and \`docs/evidencias/\` in the project repository.`);
for (const id of defects) {
  const path = `docs/defeitos/${id}.md`;
  await save(`${id}.md`, id, `${linked(await read(path))}\n\n## GitHub issue\n\n[Open ${id}](${issueUrls[id]})`);
}

const sidebar = `## QuizArena\n- [[Home]]\n- [[Project overview]]\n- [[Requirements specification]]\n  - [[Functional requirements]]\n  - [[Nonfunctional requirements]]\n  - [[Business rules]]\n  - [[Technologies]]\n  - [[Architecture]]\n\n## QA documentation\n- [[QA policy]]\n- [[QA strategy]]\n- [[Test plan]]\n- [[Test scenarios and cases]]\n- [[Test techniques]]\n- [[Traceability matrix]]\n- [[Quality metrics]]\n- [[Execution report]]\n- [[QA final report]]\n\n## Cases (63)\n- [[Authentication cases]]\n- [[Quiz lifecycle cases]]\n- [[Questions and alternatives cases]]\n- [[Participation cases]]\n- [[Results and scoring cases]]\n- [[Ranking cases]]\n- [[UI API integration cases]]\n\n## Automation and exploration\n- [[Automation strategy]]\n- [[API automation]]\n- [[Cypress automation]]\n- [[Playwright automation]]\n- [[Automation results]]\n- [[API test report]]\n- [[Cypress test report]]\n- [[Playwright exploration report]]\n- [[Automation limitations]]\n\n## Defects\n- [[Defects]]\n${defects.map(id => `- [[${id}]]`).join('\n')}`;
await writeFile(new URL('_Sidebar.md', outDir), sidebar, 'utf8');
await writeFile(new URL('_Footer.md', outDir), 'QuizArena · QA learning project · Defects preserved for reproducible practice · [Repository](https://github.com/LuciaHMrosa/QuizArena) · [README](https://github.com/LuciaHMrosa/QuizArena#readme)', 'utf8');
const linkTargets = new Map(Object.entries({
  Home:'Home', 'Project overview':'Project-Overview', 'Functional requirements':'Functional-Requirements',
  'Nonfunctional requirements':'Nonfunctional-Requirements', 'Business rules':'Business-Rules', Technologies:'Technologies',
  Architecture:'Architecture', 'QA policy':'QA-Policy', 'QA strategy':'QA-Strategy', 'Test plan':'Test-Plan',
  'Requirements specification':'Requirements-Specification', 'Test scenarios and cases':'Test-Scenarios',
  'Test techniques':'Test-Techniques', 'Traceability matrix':'Traceability-Matrix', 'Quality metrics':'Quality-Metrics',
  'QA final report':'QA-Final-Report', 'Execution report':'Execution-Report', 'Authentication cases':'Case-Authentication',
  'Quiz lifecycle cases':'Case-Quizzes', 'Questions and alternatives cases':'Case-Questions', 'Participation cases':'Case-Participation',
  'Results and scoring cases':'Case-Results', 'Ranking cases':'Case-Ranking', 'UI API integration cases':'Case-UI-API-Integration',
  'Automation strategy':'Automation-Strategy', 'API automation':'API-Automation', 'Cypress automation':'Cypress-Automation',
  'Playwright automation':'Playwright-Automation', 'Automation results':'Automation-Results', 'API test report':'API-Test-Report',
  'Cypress test report':'Cypress-Test-Report', 'Playwright exploration report':'Playwright-Exploration-Report',
  'Automation limitations':'Automation-Limitations', Defects:'Defects', 'BUG-DOC-001':'BUG-DOC-001',
  'BUG-QUESTION-001':'BUG-QUESTION-001', 'BUG-API-001':'BUG-API-001', 'BUG-API-002':'BUG-API-002',
}));
const fs = await import('node:fs/promises');
const files = await fs.readdir(outDir);
for (const file of files) {
  const path = new URL(file, outDir);
  const content = await readFile(path, 'utf8');
  const normalized = content
    .replace(/\[\[([^\]]+)\]\]/g, (_match, label) => `[${label}](${linkTargets.get(label) ?? label})`)
    .replace(/\[([^\]]+)\]\(\[([^\]]+)\]\(([^)]+)\)\)/g, '[$1]($3)');
  if (normalized !== content) await writeFile(path, normalized, 'utf8');
}
console.log(`Generated ${files.length} Wiki pages; ${allCases.length} cases covered across ${Object.keys(groups).length} functional case pages.`);
