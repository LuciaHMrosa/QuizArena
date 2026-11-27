import { mkdir, readdir, readFile, unlink, writeFile } from 'node:fs/promises';
const root=new URL('../',import.meta.url), dir=new URL('../docs/wiki-pages/',import.meta.url);
const read=p=>readFile(new URL(p,root),'utf8');
await mkdir(dir,{recursive:true});
for(const f of await readdir(dir))if(f.endsWith('.md'))await unlink(new URL(f,dir));
const save=(f,t,b)=>writeFile(new URL(f,dir),'# '+t+'\n\n'+b.trim()+'\n','utf8');
const wikify=s=>s
.replaceAll('../04-relatorio-execucao.md','Resultados-da-Automacao').replaceAll('04-relatorio-execucao.md','Resultados-da-Automacao')
.replaceAll('09-relatorio-final-qa.md','Relatorio-Final-de-QA').replaceAll('04-matriz-rastreabilidade.md','Matriz-de-Rastreabilidade')
.replaceAll('03-cenarios-e-casos.md','Casos-de-Teste').replaceAll('02-plano-de-testes.md','Plano-de-Testes')
.replaceAll('01-visao-e-requisitos.md','Especificacao-de-Requisitos').replaceAll('05-politica-de-testes.md','Politica-de-Testes')
.replaceAll('06-estrategia-de-testes.md','Estrategia-de-Testes').replaceAll('08-metricas.md','Metricas')
.replaceAll('qa/01-aplicacao-tecnicas.md','Tecnicas-de-Teste').replaceAll('qa/02-casos-manuais-complementares.md','Casos-de-Teste')
.replaceAll('qa/03-missoes-exploratorias.md','Relatorio-de-Exploracao-Playwright').replaceAll('qa/04-casos-automatizados-execucao.md','Resultados-da-Automacao')
.replaceAll('defeitos/BUG-DOC-001.md','BUG-DOC-001').replaceAll('defeitos/BUG-QUESTION-001.md','BUG-QUESTION-001')
.replaceAll('defeitos/BUG-API-001.md','BUG-API-001').replaceAll('defeitos/BUG-API-002.md','BUG-API-002')
.replace(/]\((?:\.\.\/)?evidencias\/([^)]+)\)/g,'](https://github.com/LuciaHMrosa/QuizArena/blob/main/docs/evidencias/$1)')
.replace(/(?:\.\.\/)?evidencias\/([\w.-]+\.(?:png|log))/g,'[evidência $1](https://github.com/LuciaHMrosa/QuizArena/blob/main/docs/evidencias/$1)');
const [readme,req,policy,strategy,plan,matrix,execution,metrics,finalQa,techniques,missions,auto,extra,mainCases,autoStrategy]=await Promise.all([
read('README.md'),read('docs/01-visao-e-requisitos.md'),read('docs/05-politica-de-testes.md'),read('docs/06-estrategia-de-testes.md'),
read('docs/02-plano-de-testes.md'),read('docs/04-matriz-rastreabilidade.md'),read('docs/04-relatorio-execucao.md'),read('docs/08-metricas.md'),
read('docs/09-relatorio-final-qa.md'),read('docs/qa/01-aplicacao-tecnicas.md'),read('docs/qa/03-missoes-exploratorias.md'),
read('docs/qa/04-casos-automatizados-execucao.md'),read('docs/qa/02-casos-manuais-complementares.md'),read('docs/03-cenarios-e-casos.md'),read('docs/07-selecao-automacao.md')]);
const section=(s,h)=>{const i=s.indexOf(h);if(i<0)return '';const t=s.slice(i),n=t.slice(h.length).search(/^## /m);return t.slice(0,n<0?undefined:h.length+n).trim();};
const strip=s=>s.replace(/^# .*\n/,'').trim();
const decorate=s=>wikify(strip(s))
 .replace(/^## (Objetivo.*)$/gm,'## 🎯 $1')
 .replace(/^## (Escopo.*)$/gm,'## 🔎 $1')
 .replace(/^## (Resultado.*|Execução.*)$/gm,'## 📊 $1')
 .replace(/^## (Defeitos.*|Riscos.*)$/gm,'## 🐞 $1')
 .replace(/^## (Métricas.*)$/gm,'## 📈 $1')
 .replace(/^## (Automação.*)$/gm,'## 🤖 $1')
 .replace(/^## (Conclusão.*|Situação.*)$/gm,'## ✅ $1')
 .replace(/^## (Requisitos.*|Regras.*)$/gm,'## 📋 $1');
const found=[];
for(const src of [mainCases,extra]){const m=[...src.matchAll(/^### (CT-[^\r\n]+)$/gm)];for(let i=0;i<m.length;i++)found.push({h:m[i][1],b:src.slice(m[i].index,m[i+1]?.index??src.length).trim()});}
if(found.length!==63)throw Error('Expected 63 cases, found '+found.length);
const fld=(s,k)=>s.match(new RegExp('^- \\*\\*'+k+':\\*\\*\\s*(.*)$','m'))?.[1]?.trim()||'';
const cases=found.map(x=>{
const typ=x.h.match(/\(([PN])\)\s*$/)?.[1]||'',tech=x.h.match(/\((M\s*·\s*[^)]+|[^)]*(?:BVA|EP|DT|STM|UC|INT)[^)]*)\)/i)?.[1]||'';
const title=x.h.replace(/\s*\([PN]\)\s*$/,'').replace(/\s*\(M\s*·\s*[^)]+\)\s*$/,'').replace(/^CT-[^—]+—\s*/,'').trim();
const actual=fld(x.b,'Obtido/status/evidência')||fld(x.b,'Obtido / status / evidência');
let status='Não Executado';if(/reprovad|failed/i.test(actual))status='Reprovado';else if(/parcial/i.test(actual))status='Parcial';else if(/aprovad|passou/i.test(actual))status='Aprovado';else if(/bloquead/i.test(actual))status='Bloqueado';else if(/reproduzível com falha/i.test(actual))status='Falha reproduzível, status formal não indicado';else if(!/NE|não executado|pendente|não capturada/i.test(actual))status='Status formal não indicado';
const stepText=fld(x.b,'Passos');
const numberedSteps=[...stepText.matchAll(/(?:^|\s)(\d+)\.\s+([\s\S]*?)(?=\s+\d+\.\s+|$)/g)].map(a=>[a[1],a[2].trim().replace(/\.$/,'')]);
const steps=numberedSteps.length?numberedSteps:(stepText?[[1,stepText]]:[]);
let objective=fld(x.b,'Objetivo')||fld(x.b,'Objetivo/rastreabilidade');
let trace=fld(x.b,'Rastreabilidade');
if(!trace){const match=objective.match(/;\s*(RF\d+.*)$/);if(match){trace=match[1].replace(/\.$/,'');objective=objective.slice(0,match.index).trim();}}
const combined=fld(x.b,'Pré-condição/dados');
let pre=fld(x.b,'Pré-condições')||combined;
let data=fld(x.b,'Dados');
if(!data&&combined.includes(';')){const split=combined.indexOf(';');pre=combined.slice(0,split).trim();data=combined.slice(split+1).trim();}
return{id:x.h.match(/CT-[A-Z0-9-]+/)?.[0]||'',title,type:typ==='P'?'Manual — Positivo':typ==='N'?'Manual — Negativo':'Manual',tech,
objective,trace,pre,data,
steps,expected:fld(x.b,'Esperado'),actual,status};});
const groups=[
['Casos-de-Teste-Autenticacao.md','🔐 Casos de Teste — Autenticação e Conta',c=>/CT-(AUTH|API-AUTH)-/.test(c.id)],
['Casos-de-Teste-Quizzes.md','🏆 Casos de Teste — Ciclo de Vida dos Quizzes',c=>/CT-QUIZ-/.test(c.id)],
['Casos-de-Teste-Perguntas.md','❓ Casos de Teste — Perguntas e Alternativas',c=>/CT-(QUESTION|API-QUESTION)-/.test(c.id)],
['Casos-de-Teste-Participacao.md','🎮 Casos de Teste — Participação',c=>/CT-PLAY-/.test(c.id)&&!/resultado|percentual com divisão|arredondamento|acesso a resultado/i.test(c.title)],
['Casos-de-Teste-Resultados.md','📊 Casos de Teste — Resultados e Pontuação',c=>/CT-(RESULT|API-RESULT|PLAY)-/.test(c.id)&&/resultado|percentual com divisão|arredondamento|acesso a resultado/i.test(c.title)],
['Casos-de-Teste-Ranking.md','🏅 Casos de Teste — Classificação e Ranking',c=>/CT-RANK-/.test(c.id)],
['Casos-de-Teste-Interface-API.md','🖥️ Casos de Teste — Interface, API e Integração',c=>/CT-(DOC|UI|INT|API-(?!AUTH|QUESTION|RESULT)-)/.test(c.id)]];
const statusIcon={'Não Executado':'⚪','Aprovado':'🟢','Reprovado':'🔴','Bloqueado':'🟡','Parcial':'🟠','Falha reproduzível, status formal não indicado':'⚫','Status formal não indicado':'⚫'};
const render=c=>{
let b='## '+c.id+' — '+c.title+'\n\n| Campo | Descrição |\n|---|---|\n';
for(const [k,v] of [['ID',c.id],['Título',c.title],['Objetivo',c.objective||'Não individualizado no registro original.'],['Tipo',c.type],['Técnica aplicada',c.tech||'Não indicada no registro original.'],['Rastreabilidade',c.trace||'Não discriminada no registro original.'],['Status',statusIcon[c.status]+' '+c.status],['Pré-Condições',c.pre||'Não descritas no registro original.']])b+='| **'+k+'** | '+wikify(v)+' |\n';
if(c.data)b+='\n### 📦 Dados de Teste\n\n| Campo | Valor |\n|---|---|\n| Dados utilizados | '+wikify(c.data)+' |\n';
b+='\n### 👣 Passos\n\n| Passo | Ação | Resultado Esperado | Status |\n|---:|---|---|---|\n';
b+=c.steps.length?c.steps.map(a=>'| '+a[0]+' | '+wikify(a[1])+' | — | — |').join('\n'):'| — | Passos não detalhados no registro original. | — | — |';
b+='\n\n> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.';
b+='\n\n### ✅ Resultado Esperado\n\n'+wikify(fld(found.find(x=>x.h.includes(c.id)).b,'Esperado')||'Não descrito no registro original.');
b+='\n\n### 📋 Resultado Obtido\n\n'+wikify(c.actual||'Não registrado.')+'\n\n---';
return b;};
const classified=new Set();
for(const [file,title,pred] of groups){const selected=cases.filter(pred);selected.forEach(c=>classified.add(c.id));
const head='## 🏆 QuizArena — Sistema Web de Quizzes\n\n### 📌 Informações do documento\n\n| Informação | Detalhe |\n|---|---|\n| **Projeto** | QuizArena |\n| **Documento** | Casos de Teste |\n| **Base** | Estrutura adaptada do Wiki ArenaCup |\n| **Casos nesta página** | '+selected.length+' |\n\n---\n\n## 📊 Legenda de Status\n\n| Status | Significado |\n|---|---|\n| ⚪ **Não Executado** | Ainda não executado |\n| 🔵 **Em Execução** | Em execução |\n| 🟢 **Aprovado** | Resultado observado conforme esperado |\n| 🔴 **Reprovado** | Resultado observado diverge do esperado |\n| 🟡 **Bloqueado** | Impedimento não permite concluir |\n| 🟠 **Parcial** | Parte do critério verificada |\n| ⚫ **Status formal não indicado** | O registro não classifica formalmente o resultado |\n\n---\n\n';
await save(file,title,head+selected.map(render).join('\n\n'));}
if(classified.size!==63)throw Error('Functional pages cover '+classified.size+' of 63 cases');
const n=s=>cases.filter(c=>c.status===s).length;
let index='## 🏆 QuizArena — Sistema Web de Quizzes\n\n### 📌 Informações do documento\n\n| Informação | Detalhe |\n|---|---|\n| **Projeto** | QuizArena |\n| **Documento** | Casos de Teste |\n| **Total** | 63 casos organizados por funcionalidade |\n| **Base** | Apresentação consultada no Wiki ArenaCup |\n\n---\n\n## 📊 Legenda de Status\n\n| Status | Significado |\n|---|---|\n| ⚪ **Não Executado** | Ainda não executado |\n| 🔵 **Em Execução** | Em execução |\n| 🟢 **Aprovado** | Resultado observado conforme esperado |\n| 🔴 **Reprovado** | Diverge do esperado |\n| 🟡 **Bloqueado** | Execução impedida |\n| 🟠 **Parcial** | Cobertura incompleta |\n| ⚫ **Status formal não indicado** | O registro descreve o resultado sem classificar formalmente a execução |\n\n## 📈 Situação registrada\n\n| Status | Casos |\n|---|---:|\n| 🟢 Aprovado | '+n('Aprovado')+' |\n| 🟠 Parcial | '+n('Parcial')+' |\n| 🔴 Reprovado | '+n('Reprovado')+' |\n| 🟡 Bloqueado | '+n('Bloqueado')+' |\n| ⚪ Não Executado | '+n('Não Executado')+' |\n| ⚫ Status formal não indicado | '+(n('Status formal não indicado')+n('Falha reproduzível, status formal não indicado'))+' |\n| **Total** | **63** |\n\n';
index+=groups.map(g=>'## '+g[1]+'\n\n**'+cases.filter(g[2]).length+' casos** · ['+g[1].replace(/^.*Casos de Teste — /,'')+']('+g[0].replace('.md','')+')').join('\n\n');
index+='\n\n---\n\nResultados preservados. O relatório de execução contabiliza 56 casos restantes sem execução; CT-DOC-002 registra “Reproduzível com falha”, mas não apresenta status formal, por isso aparece separadamente. A fonte também não individualiza expectativa/status por etapa.';
await save('Casos-de-Teste.md','📝 Casos de Teste — QuizArena',index);
const issues=[['BUG-DOC-001','https://github.com/LuciaHMrosa/QuizArena/issues/1'],['BUG-API-002','https://github.com/LuciaHMrosa/QuizArena/issues/2'],['BUG-QUESTION-001','https://github.com/LuciaHMrosa/QuizArena/issues/3'],['BUG-API-001','https://github.com/LuciaHMrosa/QuizArena/issues/4']];
const statusBody=(s)=>s.replace(/^# .*\n/,'').trim();
await save('Home.md','🏠 Início',[
'Bem-vindo à documentação do **QuizArena**, aplicação web de criação e participação em quizzes, desenvolvida como projeto de portfólio com foco em **Testes e Qualidade de Software**.',
'','## 🏆 QuizArena','','### 🎯 Visão geral','','O QuizArena permite criar quizzes, cadastrar perguntas e alternativas, publicar desafios, registrar uma participação por usuário, consultar resultados e acompanhar o ranking. O projeto combina aplicação web, API REST e documentação OpenAPI em um MVP didático.',
'','- [Visão Geral do Projeto](Visao-Geral-do-Projeto)','- [Requisitos do Sistema](Requisitos-do-Sistema)','- [Tecnologias e Arquitetura](Tecnologias-e-Arquitetura)',
'','## 🧪 QA','','- [📜 Política de Testes](Politica-de-Testes)','- [🧭 Estratégia de Testes](Estrategia-de-Testes)','- [📋 Plano de Testes](Plano-de-Testes)','- [🗺️ Especificação de Requisitos](Especificacao-de-Requisitos)','- [🧭 Cenários de Teste](Cenarios-de-Teste)','- [📝 Casos de Teste](Casos-de-Teste)','- [🧪 Técnicas de Teste](Tecnicas-de-Teste)','- [🔗 Matriz de Rastreabilidade](Matriz-de-Rastreabilidade)','- [📈 Métricas](Metricas)','- [📑 Relatório Final de QA](Relatorio-Final-de-QA)',
'','## 🐞 Defeitos','','Os defeitos confirmados permanecem preservados para reprodução e acompanhamento:',issues.map(a=>'- ['+a[0]+'](Defeitos#'+a[0].toLowerCase()+') · [GitHub Issue]('+a[1]+')').join('\n'),
'','## 🤖 Automação','','- [Testes de API](Testes-de-API)','- [Testes Web com Cypress](Testes-Web-com-Cypress)','- [Exploração com Playwright MCP](Exploracao-com-Playwright-MCP)','- [Estratégia de Automação](Estrategia-de-Automacao)','- [Resultados da Automação](Resultados-da-Automacao)','- [Relatório de Testes da API](Relatorio-de-Testes-da-API)','- [Relatório de Testes Cypress](Relatorio-de-Testes-Cypress)','- [Relatório de Exploração Playwright](Relatorio-de-Exploracao-Playwright)',
'','## 📊 Situação geral da qualidade','','| Frente | Resultado registrado |','|---|---|','| Casos de teste | 63 casos; 7 com resultado registrado e os demais não executados |','| API | 22 testes: 19 aprovados e 3 reprovados |','| Cypress | 7 testes: 5 aprovados e 2 reprovados |','| Playwright MCP | EX-01 parcialmente executada; EX-02 não concluída integralmente |','| Defeitos | 4 confirmados, publicados como Issues e não corrigidos |',
'','---','','> **QuizArena — Projeto de Portfólio | Mentoria de Testes e Qualidade de Software**'].join('\n'));
await save('Visao-Geral-do-Projeto.md','🏆 Visão Geral do Projeto — QuizArena','O QuizArena é uma aplicação web para criação e participação em quizzes. Criadores montam perguntas, publicam desafios e acompanham resultados; participantes respondem uma vez e consultam seu desempenho e ranking.\n\n## 🎯 Objetivo\n\nProjeto de portfólio para prática de Quality Assurance, com requisitos verificáveis, cenários e casos, execução manual e automatizada, exploração, documentação rastreável e registro de defeitos reproduzíveis.\n\n## 🧭 Escopo\n\nMVP com autenticação, quizzes, perguntas, participação, pontuação, resultados, ranking, API REST e Swagger. O estado é mantido em memória. Consulte [Requisitos do Sistema](Requisitos-do-Sistema) e [Tecnologias e Arquitetura](Tecnologias-e-Arquitetura).');
await save('Requisitos-do-Sistema.md','📋 Requisitos do Sistema — QuizArena',[section(req,'## Requisitos funcionais'),section(req,'## Requisitos não funcionais'),section(req,'## Regras de negócio e critérios')].join('\n\n'));
await save('Tecnologias-e-Arquitetura.md','⚙️ Tecnologias e Arquitetura — QuizArena','## Tecnologias\n\nNode.js 20+, Express, EJS, JavaScript, CSS, express-session, bcryptjs, OpenAPI 3, Cypress e Playwright MCP. A API usa o test runner nativo do Node.\n\n## Arquitetura e funcionamento\n\nA aplicação Express serve páginas EJS e endpoints REST JSON no mesmo processo. Usuários, quizzes e participações ficam em memória. A sessão usa segredo aleatório por processo, salvo configuração por SESSION_SECRET. A especificação OpenAPI está em docs/openapi.yaml.\n\n## Limitações\n\nOs dados não persistem após reiniciar o processo. Projeto didático para execução local.');
await save('Politica-de-Testes.md','🧪 Política de Testes — QuizArena',decorate(policy));
await save('Estrategia-de-Testes.md','🧭 Estratégia de Testes — QuizArena',decorate(strategy));
await save('Plano-de-Testes.md','📋 Plano de Testes — QuizArena',decorate(plan));
await save('Especificacao-de-Requisitos.md','🗺️ Especificação de Requisitos — QuizArena',wikify(strip(req)));
await save('Matriz-de-Rastreabilidade.md','🔗 Matriz de Rastreabilidade — QuizArena',decorate(matrix));
await save('Metricas.md','📈 Métricas — QuizArena',decorate(metrics));
await save('Tecnicas-de-Teste.md','🧪 Técnicas de Teste — QuizArena',decorate(techniques));
await save('Cenarios-de-Teste.md','🧭 Cenários de Teste — QuizArena','Os cenários organizam condições e objetivos por funcionalidade. Os casos detalhados, dados, passos e resultados estão no [Catálogo de Casos de Teste](Casos-de-Teste).\n\n| Funcionalidade | Cenário | Requisitos e regras |\n|---|---|---|\n| 🔐 Autenticação | CTN-AUTH — cadastro, login, logout, campos e sessão | RF01, RN01–RN02 |\n| 🏆 Quizzes | CTN-QUIZ — criação, edição, propriedade, publicação e encerramento | RF02, RF04, RN03–RN06 |\n| ❓ Perguntas | CTN-QUESTION — alternativas, gabarito, edição e remoção | RF03, RN04–RN05 |\n| 🎮 Participação | CTN-PLAY — elegibilidade, respostas e tentativa única | RF05–RF06, RN07–RN09 |\n| 📊 Resultados | CTN-RESULT — cálculo e consulta | RF07, RN09–RN10 |\n| 🏅 Ranking | CTN-RANK — ordenação e desempates | RF08, RN10 |\n| 🖥️ Interface/API | CTN-DOC, CTN-UI e CTN-INT — contrato, navegação e integração | RF09, RNF01–RNF05 |\n\n## 📌 Situação\n\nO planejamento não representa execução. Consulte o status individual dos casos e os relatórios.');
await save('Relatorio-Final-de-QA.md','📑 Relatório Final de QA — QuizArena',decorate(finalQa.replace('Nenhuma publicação remota realizada.','A documentação foi publicada no repositório público. Esta publicação não alterou a aplicação nem corrigiu os defeitos registrados.').replace('A publicação no GitHub aguarda autorização da usuária.','O repositório e o Wiki estão publicados. Esta revisão reorganiza a documentação e preserva os resultados e defeitos da aplicação.').replace('docs/04-relatorio-execucao.md','Resultados-da-Automacao')));
await save('Resultados-da-Automacao.md','📊 Resultados da Automação — QuizArena',decorate(execution)+'\n\n'+decorate(auto));
await save('Testes-de-API.md','🤖 Testes de API — QuizArena','## 🎯 Objetivo\n\nValidar contrato REST, autenticação, autorização, regras de negócio, respostas HTTP, resultados e cenários negativos sem depender da interface.\n\n## ⚙️ Ferramenta\n\nTest runner nativo do Node, servidor temporário e comando npm run test:api.\n\n## 📊 Resultado registrado\n\n22 testes: 19 aprovados e 3 reprovados por defeitos confirmados. Consulte o [Relatório de Testes da API](Relatorio-de-Testes-da-API).');
await save('Testes-Web-com-Cypress.md','🤖 Testes Web com Cypress — QuizArena','## 🎯 Objetivo\n\nValidar fluxos selecionados pela interface, incluindo autenticação, navegação, participação, resultado, Swagger e viewport mobile.\n\n## ⚙️ Execução\n\nCypress com aplicação disponível em http://localhost:3000; comando npm run test:e2e.\n\n## 📊 Resultado registrado\n\nA execução completa documentada contém 7 testes: 5 aprovados e 2 reprovados. Consulte o [Relatório de Testes Cypress](Relatorio-de-Testes-Cypress).');
await save('Exploracao-com-Playwright-MCP.md','🔎 Exploração com Playwright MCP — QuizArena','## 🎯 Objetivo\n\nExplorar a aplicação real pelo navegador, observar fluxos, feedback, navegação, interface e comportamentos de risco.\n\n## 🧭 Missões\n\n- **EX-01:** parcialmente executada; observou cadastro, criação de quiz/pergunta, ausência de ação para remover pergunta e Swagger UI sem operações renderizadas.\n- **EX-02:** responsividade/compatibilidade não concluída integralmente.\n\nBUG-QUESTION-001 e BUG-DOC-001 foram confirmados e preservados. Consulte o [Relatório de Exploração Playwright](Relatorio-de-Exploracao-Playwright).');
await save('Estrategia-de-Automacao.md','🤖 Estratégia de Automação — QuizArena',decorate(autoStrategy));
await save('Relatorio-de-Testes-da-API.md','📑 Relatório de Testes da API — QuizArena',auto.slice(auto.indexOf('## API — 22 testes'),auto.indexOf('## Cypress')));
await save('Relatorio-de-Testes-Cypress.md','📑 Relatório de Testes Cypress — QuizArena',auto.slice(auto.indexOf('## Cypress'),auto.indexOf('## Playwright')));
await save('Relatorio-de-Exploracao-Playwright.md','📑 Relatório de Exploração Playwright MCP — QuizArena',decorate(missions));
await save('Limitacoes-da-Automacao.md','⚠️ Limitações da Automação — QuizArena','- API cobre regras selecionadas, não todas as entradas e combinações.\n- Cypress tem sete fluxos registrados e não cobre todas as telas, dispositivos ou navegadores.\n- EX-01 está parcial; EX-02 não foi concluída integralmente.\n- Não há avaliação registrada de carga, concorrência, segurança ofensiva ou compatibilidade ampla.\n- O armazenamento em memória não comprova persistência após reinício.\n- Automação complementa testes manuais e exploração.');
await save('Defeitos.md','🐞 Índice de Defeitos — QuizArena','Os quatro defeitos confirmados permanecem reproduzíveis e não foram corrigidos nesta revisão.\n\n| ID | Defeito | GitHub Issue |\n|---|---|---|\n| BUG-DOC-001 | Swagger UI não carrega CSS e JavaScript estáticos | [Issue #1](https://github.com/LuciaHMrosa/QuizArena/issues/1) |\n| BUG-API-002 | API converte alternativas numéricas para texto | [Issue #2](https://github.com/LuciaHMrosa/QuizArena/issues/2) |\n| BUG-QUESTION-001 | Não é possível remover pergunta de um rascunho | [Issue #3](https://github.com/LuciaHMrosa/QuizArena/issues/3) |\n| BUG-API-001 | Cadastro aceita nome numérico fora do contrato | [Issue #4](https://github.com/LuciaHMrosa/QuizArena/issues/4) |\n\n'+issues.map(a=>'- ['+a[0]+']('+a[0]+') · [GitHub Issue]('+a[1]+')').join('\n'));
for(const [id,url] of issues){const s=await read('docs/defeitos/'+id+'.md');await save(id+'.md','🐞 '+id,wikify(strip(s))+'\n\n## 🔗 GitHub Issue\n\n[Consultar '+id+']('+url+')');}
const sidebar=[
'## 📚 Menu Principal','', '- [🏠 Home](Home)','',
'### 🏆 Projeto QuizArena','', '- [Visão Geral do Projeto](Visao-Geral-do-Projeto)','- [Requisitos do Sistema](Requisitos-do-Sistema)','- [Tecnologias e Arquitetura](Tecnologias-e-Arquitetura)','',
'### 🧪 QA','', '- [📜 Política de Testes](Politica-de-Testes)','- [🧭 Estratégia de Testes](Estrategia-de-Testes)','- [📋 Plano de Testes](Plano-de-Testes)','- [🗺️ Especificação de Requisitos](Especificacao-de-Requisitos)','- [🧭 Cenários de Teste](Cenarios-de-Teste)','- [📝 Casos de Teste (63)](Casos-de-Teste)','- [🧪 Técnicas de Teste](Tecnicas-de-Teste)',
'  - [🔐 Autenticação e Conta](Casos-de-Teste-Autenticacao)','  - [🏆 Ciclo de Vida dos Quizzes](Casos-de-Teste-Quizzes)','  - [❓ Perguntas e Alternativas](Casos-de-Teste-Perguntas)','  - [🎮 Participação](Casos-de-Teste-Participacao)','  - [📊 Resultados e Pontuação](Casos-de-Teste-Resultados)','  - [🏅 Classificação e Ranking](Casos-de-Teste-Ranking)','  - [🖥️ Interface, API e Integração](Casos-de-Teste-Interface-API)',
'- [🔗 Matriz de Rastreabilidade](Matriz-de-Rastreabilidade)','- [📈 Métricas](Metricas)','- [📑 Relatório Final de QA](Relatorio-Final-de-QA)','',
'### 🐞 Defeitos','', '- [Índice de Defeitos](Defeitos)','- [BUG-DOC-001](BUG-DOC-001)','- [BUG-API-002](BUG-API-002)','- [BUG-QUESTION-001](BUG-QUESTION-001)','- [BUG-API-001](BUG-API-001)','',
'### 🤖 Automação','', '- [Testes de API](Testes-de-API)','- [Testes Web com Cypress](Testes-Web-com-Cypress)','- [Exploração com Playwright MCP](Exploracao-com-Playwright-MCP)','- [Estratégia de Automação](Estrategia-de-Automacao)','- [Resultados da Automação](Resultados-da-Automacao)','- [Relatório de Testes da API](Relatorio-de-Testes-da-API)','- [Relatório de Testes Cypress](Relatorio-de-Testes-Cypress)','- [Relatório de Exploração Playwright](Relatorio-de-Exploracao-Playwright)','- [Limitações da Automação](Limitacoes-da-Automacao)'
].join('\n');
await writeFile(new URL('_Sidebar.md',dir),sidebar,'utf8');
await writeFile(new URL('_Footer.md',dir),'> **QuizArena — Projeto de Portfólio | Mentoria de Testes e Qualidade de Software**\n\n[🏠 Início](Home) · [📚 Repositório](https://github.com/LuciaHMrosa/QuizArena) · [🐞 Issues](https://github.com/LuciaHMrosa/QuizArena/issues)','utf8');
const files=(await readdir(dir)).filter(f=>f.endsWith('.md')),targets=new Set(files.map(f=>f.slice(0,-3))),missing=[];
for(const f of files){const t=await readFile(new URL(f,dir),'utf8');for(const m of t.matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)){if(/^https?:/.test(m[1])||m[1].startsWith('#'))continue;if(!targets.has(decodeURIComponent(m[1])))missing.push(f+' -> '+m[1]);}}
if(missing.length)throw Error('Broken internal links: '+missing.join('; '));
console.log('Generated '+files.length+' pages; '+cases.length+' cases in 7 feature pages; internal links checked.');
