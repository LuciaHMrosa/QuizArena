import express from 'express';
import session from 'express-session';
import bcrypt from 'bcryptjs';
import { randomBytes } from 'node:crypto';
import swaggerUi from 'swagger-ui-express';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { store, resetStore, seed } from './src/store.js';

const app = express();
const PORT = process.env.PORT || 3000;
app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.use(session({ secret: process.env.SESSION_SECRET || randomBytes(32).toString('hex'), resave: false, saveUninitialized: false, cookie: { httpOnly: true, sameSite: 'lax' } }));
app.use((req, res, next) => { res.locals.user = store.users.find(u => u.id === req.session.userId) || null; res.locals.flash = req.session.flash; delete req.session.flash; next(); });

const fail = (res, status, error) => res.status(status).json({ error });
const requireAuth = (req, res, next) => req.session.userId ? next() : req.path.startsWith('/api/') ? fail(res, 401, 'Autenticação necessária.') : res.redirect('/login');
const owns = (quiz, userId) => quiz && quiz.ownerId === userId;
const slugId = prefix => `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const flash = (req, type, message) => { req.session.flash = { type, message }; };

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/api', (_req, res) => res.json({ name: 'QuizArena API', docs: '/api-docs' }));

app.post('/api/auth/register', async (req, res) => {
  const name = String(req.body.name || '').trim(), email = String(req.body.email || '').trim().toLowerCase(), password = String(req.body.password || '');
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) return fail(res, 400, 'Informe nome, e-mail válido e senha com ao menos 8 caracteres.');
  if (store.users.some(u => u.email === email)) return fail(res, 409, 'Este e-mail já está cadastrado.');
  const user = { id: slugId('usr'), name, email, passwordHash: await bcrypt.hash(password, 10) }; store.users.push(user); req.session.userId = user.id;
  res.status(201).json({ id: user.id, name, email });
});
app.post('/api/auth/login', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase(), user = store.users.find(u => u.email === email);
  if (!user || !await bcrypt.compare(String(req.body.password || ''), user.passwordHash)) return fail(res, 401, 'E-mail ou senha inválidos.');
  req.session.userId = user.id; res.json({ id: user.id, name: user.name, email: user.email });
});
app.post('/api/auth/logout', (req, res) => req.session.destroy(() => res.status(204).end()));
app.get('/api/auth/me', requireAuth, (req, res) => { const { id, name, email } = res.locals.user; res.json({ id, name, email }); });

app.get('/api/quizzes', (_req, res) => res.json(store.quizzes.filter(q => q.status === 'published').map(({ questions, ...q }) => ({ ...q, questionCount: questions.length }))));
app.get('/api/quizzes/:id', (req, res) => { const q = store.quizzes.find(q => q.id === req.params.id); if (!q || q.status !== 'published') return fail(res, 404, 'Quiz não encontrado.'); res.json({ ...q, questions: q.questions.map(({ correctOption, ...question }) => question) }); });
app.post('/api/quizzes', requireAuth, (req, res) => {
  const title = String(req.body.title || '').trim(), description = String(req.body.description || '').trim();
  if (title.length < 3 || title.length > 80) return fail(res, 400, 'O título deve ter entre 3 e 80 caracteres.');
  const quiz = { id: slugId('quiz'), title, description, ownerId: req.session.userId, status: 'draft', questions: [], attempts: [], createdAt: new Date().toISOString() };
  store.quizzes.push(quiz); res.status(201).json(quiz);
});
app.patch('/api/quizzes/:id', requireAuth, (req, res) => {
  const q = store.quizzes.find(q => q.id === req.params.id); if (!q) return fail(res, 404, 'Quiz não encontrado.'); if (!owns(q, req.session.userId)) return fail(res, 403, 'Somente o proprietário pode alterar este quiz.'); if (q.status !== 'draft') return fail(res, 409, 'Somente rascunhos podem ser editados.');
  const title = String(req.body.title ?? q.title).trim(); if (title.length < 3 || title.length > 80) return fail(res, 400, 'O título deve ter entre 3 e 80 caracteres.'); q.title = title; q.description = String(req.body.description ?? q.description).trim(); res.json(q);
});
app.delete('/api/quizzes/:id', requireAuth, (req, res) => { const i = store.quizzes.findIndex(q => q.id === req.params.id); if (i < 0) return fail(res, 404, 'Quiz não encontrado.'); const q = store.quizzes[i]; if (!owns(q, req.session.userId)) return fail(res, 403, 'Somente o proprietário pode excluir este quiz.'); if (q.status !== 'draft' || q.attempts.length) return fail(res, 409, 'Somente rascunhos sem participações podem ser excluídos.'); store.quizzes.splice(i, 1); res.status(204).end(); });
app.post('/api/quizzes/:id/questions', requireAuth, (req, res) => {
  const q = store.quizzes.find(q => q.id === req.params.id); if (!q) return fail(res, 404, 'Quiz não encontrado.'); if (!owns(q, req.session.userId)) return fail(res, 403, 'Somente o proprietário pode alterar este quiz.'); if (q.status !== 'draft') return fail(res, 409, 'Somente rascunhos podem ser editados.');
  const prompt = String(req.body.prompt || '').trim(), options = Array.isArray(req.body.options) ? req.body.options.map(v => String(v).trim()) : [], correctOption = Number(req.body.correctOption);
  if (!prompt || options.length < 2 || options.some(v => !v) || !Number.isInteger(correctOption) || correctOption < 0 || correctOption >= options.length) return fail(res, 400, 'Pergunta exige texto, ao menos 2 alternativas preenchidas e uma correta válida.');
  const question = { id: slugId('q'), prompt, options, correctOption }; q.questions.push(question); res.status(201).json(question);
});
app.patch('/api/quizzes/:id/questions/:questionId', requireAuth, (req,res) => {const q=store.quizzes.find(q=>q.id===req.params.id);if(!q)return fail(res,404,'Quiz não encontrado.');if(!owns(q,req.session.userId))return fail(res,403,'Somente o proprietário pode alterar este quiz.');if(q.status!=='draft')return fail(res,409,'Somente rascunhos podem ser editados.');const question=q.questions.find(x=>x.id===req.params.questionId);if(!question)return fail(res,404,'Pergunta não encontrada.');const prompt=String(req.body.prompt??question.prompt).trim(),options=Array.isArray(req.body.options)?req.body.options.map(v=>String(v).trim()):question.options,correctOption=Number(req.body.correctOption??question.correctOption);if(!prompt||options.length<2||options.some(v=>!v)||!Number.isInteger(correctOption)||correctOption<0||correctOption>=options.length)return fail(res,400,'Pergunta exige texto, ao menos 2 alternativas preenchidas e uma correta válida.');Object.assign(question,{prompt,options,correctOption});res.json(question);});
app.post('/api/quizzes/:id/publish', requireAuth, (req, res) => { const q = store.quizzes.find(q => q.id === req.params.id); if (!q) return fail(res, 404, 'Quiz não encontrado.'); if (!owns(q, req.session.userId)) return fail(res, 403, 'Somente o proprietário pode publicar este quiz.'); if (q.status !== 'draft') return fail(res, 409, 'Este quiz não está em rascunho.'); if (!q.questions.length || q.questions.some(x => x.options.length < 2)) return fail(res, 422, 'Adicione perguntas válidas antes de publicar.'); q.status = 'published'; res.json(q); });
app.post('/api/quizzes/:id/close', requireAuth, (req, res) => { const q = store.quizzes.find(q => q.id === req.params.id); if (!q) return fail(res, 404, 'Quiz não encontrado.'); if (!owns(q, req.session.userId)) return fail(res, 403, 'Somente o proprietário pode encerrar este quiz.'); if (q.status !== 'published') return fail(res, 409, 'Somente quizzes publicados podem ser encerrados.'); q.status = 'closed'; res.json(q); });
app.post('/api/quizzes/:id/attempts', requireAuth, (req, res) => {
  const q = store.quizzes.find(q => q.id === req.params.id); if (!q || q.status !== 'published') return fail(res, 404, 'Quiz indisponível.'); if (q.ownerId === req.session.userId) return fail(res, 403, 'Você não pode responder ao próprio quiz.'); if (q.attempts.some(a => a.userId === req.session.userId)) return fail(res, 409, 'Você já participou deste quiz.');
  const answers = req.body.answers; if (!Array.isArray(answers) || answers.length !== q.questions.length || answers.some((v, i) => !Number.isInteger(v) || v < 0 || v >= q.questions[i].options.length)) return fail(res, 400, 'Envie uma alternativa válida para cada pergunta.');
  const score = answers.reduce((sum, answer, i) => sum + (answer === q.questions[i].correctOption ? 1 : 0), 0), attempt = { id: slugId('att'), userId: req.session.userId, score, total: q.questions.length, answers, completedAt: new Date().toISOString() }; q.attempts.push(attempt); res.status(201).json({ id: attempt.id, score, total: attempt.total, percentage: Math.round(score / attempt.total * 100) });
});
app.get('/api/quizzes/:id/results', requireAuth, (req, res) => { const q = store.quizzes.find(q => q.id === req.params.id); if (!q) return fail(res, 404, 'Quiz não encontrado.'); const attempt = q.attempts.find(a => a.userId === req.session.userId); if (!attempt && q.ownerId !== req.session.userId) return fail(res, 404, 'Resultado não encontrado.'); res.json(attempt ? { score: attempt.score, total: attempt.total, percentage: Math.round(attempt.score / attempt.total * 100) } : { attempts: q.attempts.length }); });
app.get('/api/ranking', (_req, res) => { const rows = store.quizzes.flatMap(q => q.attempts.map(a => ({ quizId: q.id, quizTitle: q.title, name: store.users.find(u => u.id === a.userId)?.name || 'Participante', score: a.score, total: a.total, percentage: Math.round(a.score / a.total * 100), completedAt: a.completedAt }))); rows.sort((a,b) => b.percentage-a.percentage || a.completedAt.localeCompare(b.completedAt) || a.name.localeCompare(b.name)); res.json(rows); });

app.get('/', (_req, res) => res.render('home', { quizzes: store.quizzes.filter(q => q.status === 'published').slice(0, 3) }));
app.get('/register', (_req, res) => res.render('auth', { mode: 'register' }));
app.get('/login', (_req, res) => res.render('auth', { mode: 'login' }));
app.post('/register', async (req, res) => { const name=String(req.body.name||'').trim(),email=String(req.body.email||'').trim().toLowerCase(),password=String(req.body.password||'');if(!name||name.length<2||!/^\S+@\S+\.\S+$/.test(email)||password.length<8){flash(req,'error','Informe nome, e-mail válido e senha com ao menos 8 caracteres.');return res.redirect('/register');}if(store.users.some(u=>u.email===email)){flash(req,'error','Este e-mail já está cadastrado.');return res.redirect('/register');}const user={id:slugId('usr'),name,email,passwordHash:await bcrypt.hash(password,10)};store.users.push(user);req.session.userId=user.id;res.redirect('/quizzes'); });
app.post('/login', async (req, res) => { const user = store.users.find(u => u.email === String(req.body.email || '').trim().toLowerCase()); if (!user || !await bcrypt.compare(String(req.body.password || ''), user.passwordHash)) { flash(req, 'error', 'E-mail ou senha inválidos.'); return res.redirect('/login'); } req.session.userId = user.id; res.redirect('/quizzes'); });
app.post('/logout', (req, res) => req.session.destroy(() => res.redirect('/')));
app.get('/quizzes', (_req, res) => res.render('quizzes', { quizzes: store.quizzes }));
app.get('/quizzes/new', requireAuth, (_req, res) => res.render('quiz-form', { quiz: null }));
app.post('/quizzes', requireAuth, (req, res) => { const title = String(req.body.title || '').trim(); if (title.length < 3) { flash(req,'error','O título precisa ter pelo menos 3 caracteres.'); return res.redirect('/quizzes/new'); } const q={id:slugId('quiz'),title,description:String(req.body.description||'').trim(),ownerId:req.session.userId,status:'draft',questions:[],attempts:[],createdAt:new Date().toISOString()};store.quizzes.push(q);res.redirect(`/quizzes/${q.id}/edit`); });
app.get('/quizzes/:id/edit', requireAuth, (req,res) => { const q=store.quizzes.find(x=>x.id===req.params.id); if(!owns(q,req.session.userId)) return res.status(404).render('error',{message:'Quiz não encontrado.'});res.render('quiz-form',{quiz:q}); });
app.post('/quizzes/:id/edit', requireAuth, (req,res) => { const q=store.quizzes.find(x=>x.id===req.params.id);if(!owns(q,req.session.userId))return res.status(404).render('error',{message:'Quiz não encontrado.'});if(q.status!=='draft'){flash(req,'error','Somente rascunhos podem ser editados.');return res.redirect(`/quizzes/${q.id}/edit`);}const title=String(req.body.title||'').trim();if(title.length<3||title.length>80){flash(req,'error','O título deve ter entre 3 e 80 caracteres.');return res.redirect(`/quizzes/${q.id}/edit`);}q.title=title;q.description=String(req.body.description||'').trim();res.redirect(`/quizzes/${q.id}/edit`); });
app.post('/quizzes/:id/questions', requireAuth,(req,res)=>{const q=store.quizzes.find(x=>x.id===req.params.id);if(!owns(q,req.session.userId)||q.status!=='draft')return res.status(403).send('Operação não permitida.');const options=[req.body.option1,req.body.option2,req.body.option3,req.body.option4].map(v=>String(v||'').trim()).filter(Boolean), correctOption=Number(req.body.correctOption);if(!String(req.body.prompt||'').trim()||options.length<2||correctOption<0||correctOption>=options.length){flash(req,'error','Informe a pergunta e ao menos duas alternativas válidas.');return res.redirect(`/quizzes/${q.id}/edit`);}q.questions.push({id:slugId('q'),prompt:String(req.body.prompt).trim(),options,correctOption});res.redirect(`/quizzes/${q.id}/edit`);});
app.post('/quizzes/:id/questions/:questionId/edit',requireAuth,(req,res)=>{const q=store.quizzes.find(x=>x.id===req.params.id);if(!owns(q,req.session.userId)||q.status!=='draft')return res.status(403).send('Operação não permitida.');const question=q.questions.find(x=>x.id===req.params.questionId);if(!question)return res.status(404).send('Pergunta não encontrada.');const options=[req.body.option1,req.body.option2,req.body.option3,req.body.option4].map(v=>String(v||'').trim()).filter(Boolean),correctOption=Number(req.body.correctOption);if(!String(req.body.prompt||'').trim()||options.length<2||correctOption<0||correctOption>=options.length){flash(req,'error','Informe a pergunta e ao menos duas alternativas válidas.');return res.redirect(`/quizzes/${q.id}/edit`);}Object.assign(question,{prompt:String(req.body.prompt).trim(),options,correctOption});res.redirect(`/quizzes/${q.id}/edit`);});
app.post('/quizzes/:id/publish',requireAuth,(req,res)=>{const q=store.quizzes.find(x=>x.id===req.params.id);if(!owns(q,req.session.userId))return res.status(403).send('Operação não permitida.');if(!q.questions.length){flash(req,'error','Adicione ao menos uma pergunta antes de publicar.');return res.redirect(`/quizzes/${q.id}/edit`);}q.status='published';res.redirect('/quizzes');});
app.post('/quizzes/:id/close',requireAuth,(req,res)=>{const q=store.quizzes.find(x=>x.id===req.params.id);if(!owns(q,req.session.userId))return res.status(403).send('Operação não permitida.');if(q.status!=='published'){flash(req,'error','Somente quizzes publicados podem ser encerrados.');return res.redirect('/quizzes');}q.status='closed';res.redirect('/quizzes');});
app.post('/quizzes/:id/delete',requireAuth,(req,res)=>{const index=store.quizzes.findIndex(x=>x.id===req.params.id),q=store.quizzes[index];if(!owns(q,req.session.userId))return res.status(403).send('Operação não permitida.');if(q.status!=='draft'||q.attempts.length){flash(req,'error','Somente rascunhos sem participações podem ser excluídos.');return res.redirect('/quizzes');}store.quizzes.splice(index,1);res.redirect('/quizzes');});
app.get('/quizzes/:id/play',requireAuth,(req,res)=>{const q=store.quizzes.find(x=>x.id===req.params.id&&x.status==='published');if(!q)return res.status(404).render('error',{message:'Quiz não encontrado.'});if(q.ownerId===req.session.userId||q.attempts.some(a=>a.userId===req.session.userId))return res.redirect(`/quizzes/${q.id}/result`);res.render('play',{quiz:q});});
app.post('/quizzes/:id/play',requireAuth,(req,res)=>{const q=store.quizzes.find(x=>x.id===req.params.id&&x.status==='published');if(!q)return res.status(404).render('error',{message:'Quiz não encontrado.'});if(q.ownerId===req.session.userId)return res.status(403).send('Não é possível responder ao próprio quiz.');if(q.attempts.some(a=>a.userId===req.session.userId))return res.redirect(`/quizzes/${q.id}/result`);const answers=q.questions.map(x=>Number(req.body[`answer_${x.id}`]));if(answers.some((v,i)=>!Number.isInteger(v)||v<0||v>=q.questions[i].options.length)){flash(req,'error','Responda todas as perguntas antes de finalizar.');return res.redirect(`/quizzes/${q.id}/play`);}q.attempts.push({id:slugId('att'),userId:req.session.userId,score:answers.reduce((s,a,i)=>s+(a===q.questions[i].correctOption?1:0),0),total:q.questions.length,answers,completedAt:new Date().toISOString()});res.redirect(`/quizzes/${q.id}/result`);});
app.get('/quizzes/:id/result',requireAuth,(req,res)=>{const q=store.quizzes.find(x=>x.id===req.params.id);if(!q)return res.status(404).render('error',{message:'Quiz não encontrado.'});const attempt=q.attempts.find(a=>a.userId===req.session.userId);res.render('result',{quiz:q,attempt});});
app.get('/ranking',(_req,res)=>{const ranking=store.quizzes.flatMap(q=>q.attempts.map(a=>({quiz:q.title,name:store.users.find(u=>u.id===a.userId)?.name||'Participante',score:a.score,total:a.total,percentage:Math.round(a.score/a.total*100),completedAt:a.completedAt}))).sort((a,b)=>b.percentage-a.percentage||a.completedAt.localeCompare(b.completedAt)||a.name.localeCompare(b.name));res.render('ranking',{ranking});});
app.get('/api-docs',async(_req,res,next)=>{try{const spec=YAML.parse(await readFile(new URL('./docs/openapi.yaml',import.meta.url),'utf8'));return swaggerUi.setup(spec)(_req,res,next);}catch(e){next(e);}});
app.get('/api-docs/openapi.yaml',(_req,res)=>res.sendFile(fileURLToPath(new URL('./docs/openapi.yaml',import.meta.url))));
app.use((err,_req,res,_next)=>{console.error(err);res.status(500).json({error:'Erro interno do servidor.'});});

await seed();
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) app.listen(PORT, '0.0.0.0', () => console.log(`QuizArena em http://localhost:${PORT}`));
export { app, store, resetStore };
