// Motor do Derico OS: janelas, temas, cases, terminal e fundos animados.
// Primeira versão portada da prévia aprovada; a ideia é ir quebrando em componentes React.
// @ts-nocheck
let mounted = false;

export function mountDericoOS(): void {
  if (mounted) return;
  mounted = true;
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- pixel icons ---------- */
const PAL={k:'#000000',w:'#ffffff',g:'#c3c3c3',d:'#7b7b7b',y:'#f0d060',o:'#b09030',b:'#1f4fa0',r:'#c03030',e:'#e6dcc0',M:'#c9d8ee',N:'#b86b2e',X:'#1d1a24',W:'#fbf6ea',Y:'#ffc83d',R:'#ff5a36',G:'#3b8a3e',K:'#2b2f3a',T:'#1f7f80',L:'#9be37a',S:'#f2c39a',B:'#ffd23f',C:'#1f6fe0'};
const ICONS={
doc:["..XXXXXXX...","..XWWWWWXX..","..XWWWWWXWX.","..XWWWWWXXXX","..XWYYYYWWWX","..XWWWWWWWWX","..XWYYYYYWWX","..XWWWWWWWWX","..XWYYYWWWWX","..XWWWWWWWWX","..XXXXXXXXXX","............"],
folder:["............",".XXXXX......",".XYYYYX.....",".XYYYYXXXXXX",".XYYYYYYYYYX",".XXXXXXXXXXX",".XYYYYYYYYYX",".XYYYYYYYYYX",".XYYYYYYYYYX",".XYYYYYYYYYX",".XXXXXXXXXXX","............"],
flag:["..X.........","..XRRRRR....","..XRRRRRR...","..XRRRRR....","..X.........","..X.........","..X.........","..X.........",".GGGGGGGGG..","GGGGGGGGGGGG","GGGGGGGGGGGG","............"],
gear:["....XXXX....","..X.XTTX.X..",".XXXTTTTXXX.","..XTTTTTTX..",".XTTTXXTTTX.","XXTTX..XTTXX","XXTTX..XTTXX",".XTTTXXTTTX.","..XTTTTTTX..",".XXXTTTTXXX.","..X.XTTX.X..","....XXXX...."],
term:["XXXXXXXXXXXX","XKKKKKKKKKKX","XKLKKKKKKKKX","XKKLKKKKKKKX","XKLKKLLLKKKX","XKKKKKKKKKKX","XKKKKKKKKKKX","XXXXXXXXXXXX","....XXXX....","..XXXXXXXX..","............","............"],
mail:["............","XXXXXXXXXXXX","XXWWWWWWWWXX","XWXWWWWWWXWX","XWWXWWWWXWWX","XWWWXYYXWWWX","XWWWWXXWWWWX","XWWWWWWWWWWX","XWWWWWWWWWWX","XXXXXXXXXXXX","............","............"],
"w_doc":["..kkkkkkkkkkk...", "..kbbbbbbbbbk...", "..kwwwwwwwwwkk..", "..kwddddddwwkwk.", "..kwwwwwwwwwkkkk", "..kwddddddddwwdk", "..kwwwwwwwwwwwdk", "..kwdddddddwwwdk", "..kwwwwwwwwwwwdk", "..kwddddddddwwdk", "..kwwwwwwwwwwwdk", "..kwdddddwwwwwdk", "..kwwwwwwwwwwwdk", "..kddddddddddddk", "..kkkkkkkkkkkkkk", "................"],
"w_folder":["................", "................", ".kkkkkk.........", "kyyyyyykkkkkkk..", "kywwwwwwwwwwwyk.", "kkkkkkkkkkkkkkkk", "kyyyyyyyyyyyyyok", "kyyyyyyyyyyyyyok", "kyyyyyyyyyyyyyok", "kyyyyyyyyyyyyyok", "kyyyyyyyyyyyyyok", "kyyyyyyyyyyyyyok", "kooooooooooooook", "kkkkkkkkkkkkkkkk", "................", "................"],
"w_joy":["................", ".......kk.......", "......krrk......", "......krrk......", ".......kk.......", ".......dk.......", ".......dk.......", ".......dk.......", "...kkkkkkkkkk...", "..kgggggggggwk..", "..kgrrggggggdk..", "..kggggggggggdk.", "..kddddddddddk..", "...kkkkkkkkkk...", "................", "................"],
"w_comp":["................", "..kkkkkkkkkkkk..", "..keeeeeeeeeek..", "..kekkkkkkkkek..", "..kekbbbbbbkek..", "..kekbwwbbbkek..", "..kekbbbwwbkek..", "..kekkkkkkkkek..", "..keeeeeeeegek..", "..kkkkkkkkkkkk..", "......kddk......", "....kkkkkkkk....", "..keeeeeeeeeek..", "..keeeeeeeggek..", "..kkkkkkkkkkkk..", "................"],
"w_dos":["................", "dddddddddddddddd", "dbbbbbbbbbbbbgbd", "dkkkkkkkkkkkkkkd", "dkwkkkkkkkkkkkkd", "dkkwkkwwwkkkkkkd", "dkwkkkkkkkkkkkkd", "dkkkkkkkkkkkkkkd", "dkwwwwkwwkkkkkkd", "dkkkkkkkkkkkkkkd", "dkwwkwwwwkkkkkkd", "dkkkkkkkkkkkkkkd", "dddddddddddddddd", "................", "................", "................"],
"w_mail":["................", "................", "................", "kkkkkkkkkkkkkkkk", "kkwwwwwwwwwwwwkk", "kwkwwwwwwwwwwkwk", "kwwkwwwwwwwwkwwk", "kwwwkwwwwwwkwwwk", "kwwwwkwwwwkwwwwk", "kwwwwwkkkkwwwwwk", "kwwwwwwwwwwwwwwk", "kwwwwwwwwwwwwwgk", "kwwwwwwwwwwwwggk", "kkkkkkkkkkkkkkkk", "................", "................"],
"w_trash":["................", "......kkkk......", "..kkkkggggkkkk..", ".kwwwwwwwwwwwwk.", ".kddddddddddddk.", "..kgwgdgwgdgwk..", "..kgwgdgwgdgwk..", "..kgwgdgwgdgwk..", "..kgwgdgwgdgwk..", "..kgwgdgwgdgwk..", "..kgwgdgwgdgwk..", "..kgwgdgwgdgwk..", "..kgwgdgwgdgwk..", "...kkkkkkkkkk...", "................", "................"],
"trash":["....XXXX....", "XXXXXXXXXXXX", "XWWWWWWWWWWX", ".XWTWTWTWTX.", ".XWTWTWTWTX.", ".XWTWTWTWTX.", ".XWTWTWTWTX.", ".XWTWTWTWTX.", ".XWTWTWTWTX.", "..XXXXXXXX..", "............", "............"],
"rocket":[".....RR.....","....RMMR....","....MMMM....","....MTTM....","....MTTM....","....MMMM....","...RMMMMR...","..RRMMMMRR..","..R.MMMM.R..",".....YY.....","....YRRY....",".....YY....."],
chip:["..X.X.X.X...",".XXXXXXXXX..","XXKKKKKKKXX.",".XKTTTTTKX..","XXKTKKKTKXX.",".XKTKKKTKX..","XXKTTTTTKXX.",".XKKKKKKKX..","XXXXXXXXXXX.","..X.X.X.X...","............","............"],
chest:["............","..XXXXXXXX..",".XNNNNNNNNX.",".XNNNNNNNNX.","XXXXXXXXXXXX","XNNNNYYNNNNX","XNNNNYYNNNNX","XNNNNNNNNNNX","XNNNNNNNNNNX","XXXXXXXXXXXX","............","............"],
hero:["..XXXX..",".XCCCCXX",".XSSSSX.",".XSKSKX.",".XSSSSX.","..XXXX..",".XBBBBX.","XSBBBBSX",".XBBBBX.",".XX..XX."]};
const CP={K:'#1a1416',H:'#3d302d',S:'#e3a982',s:'#c4855f',E:'#2a1a14',B:'#2a1d1a',W:'#f4f6fb',L:'#c9d8ee',C:'#22283a',c:'#161a27',P:'#1b1d24',O:'#3a2a22',R:'#b8644a',V:'#0b0f1f',Q:'#38e1ff'};
const CHAR={fut:{suf:'v',pal:{C:'#1b2350',c:'#10163a',L:'#38e1ff'}},plat:{suf:'',pal:{C:'#1f6fe0',c:'#1856b0',L:'#ffffff',W:'#ffffff',P:'#2d3f7a',O:'#f4f6fb'}},ofc:{suf:'o',pal:{C:'#eeeeee',c:'#cfcfcf',L:'#8a1f1f',W:'#ffffff',P:'#4a4a4a',O:'#1a1a1a',G:'#111111',g:'#cfe3f0'}}};
const charSVG=k=>{const cf=CHAR[document.documentElement.dataset.skin]||{suf:'',pal:{}};const rows=SPR[k+cf.suf]||SPR[k];const w=rows[0].length,h=rows.length;let r='';
 const pal=Object.assign({},CP,cf.pal);
 rows.forEach((row,y)=>[...row].forEach((c,x)=>{if(pal[c])r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${pal[c]}"/>`}));
 return `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`};
function drawChars(){document.querySelectorAll('[data-char]').forEach(e=>e.innerHTML=charSVG(e.dataset.char))}
const ICOSKIN={fut:{pal:{X:'#38e1ff',W:'#0b1030',Y:'#ff7a8a',R:'#ff7a8a',G:'#38e1ff',K:'#05060f',L:'#38e1ff',T:'#38e1ff'},map:{flag:'rocket',gear:'chip'}},
 plat:{pal:{X:'#20160f',W:'#fffdf5',Y:'#ffd23f',R:'#ff4b3e',G:'#4fc24f',K:'#20160f',L:'#ffd23f',T:'#1f6fe0',N:'#b86b2e'},map:{folder:'chest'}},
 ofc:{pal:{X:'#000000',W:'#ffffff',Y:'#e8d070',R:'#c03030',G:'#3a8a3a',K:'#1f3550',L:'#c3c3c3',T:'#7b7b7b'},map:{doc:'w_doc',folder:'w_folder',flag:'w_joy',gear:'w_comp',term:'w_dos',mail:'w_mail',trash:'w_trash'}}};
function drawIcons(scope){const sk=ICOSKIN[document.documentElement.dataset.skin]||{pal:{},map:{}};(scope||document).querySelectorAll('[data-ico]').forEach(e=>{const n=sk.map[e.dataset.ico]||e.dataset.ico;const o=Object.assign({},sk.pal);if(e.dataset.y&&document.documentElement.dataset.skin!=='ofc')o.Y=e.dataset.y;e.innerHTML=px(n,o)})}
const px=(name,over={})=>{const g=ICONS[name],w=g[0].length,h=g.length;let r='';g.forEach((row,y)=>[...row].forEach((c,x)=>{if(c!=='.')r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${over[c]||PAL[c]}"/>`}));return `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`};

/* ---------- content ---------- */
const CASES=[
{g:'c',id:'zafety',name:'Zafety',sub:'Segurança do trabalho',color:'#ff5a36',
 tag:'Formulários e documentos de segurança do trabalho no digital. Hoje, a plataforma sai do no-code para código próprio.',
 stack:['TypeScript','React','Supabase','Python','Vercel'],
 p:'Formulários em papel e planilhas deixavam lento registrar e consultar as rotinas de segurança. Depois, cada empresa cliente ganhou um app próprio no no-code, com dados diferentes, mensalidade alta e manutenção difícil.',
 d:'Construí com o fundador um app simples para preencher e consultar tudo no celular. Agora levo a plataforma para código próprio, web primeiro e mobile depois, com base comum, painel central e especificações escritas antes do código.',
 hl:['Formulários e registros de segurança digitalizados','Documentos organizados num só lugar','Usada por 10 empresas','Migração para código em andamento, versão web na frente'],
 todo:'Acrescentar o que já mudou em custo e tempo de manutenção.',
 role:'Criei o produto com o fundador e hoje conduzo a migração como full stack e responsável técnico.'},
{g:'c',id:'bovichain',name:'Bovichain',sub:'Agro e rastreabilidade',color:'#ffc83d',
 tag:'Rastreabilidade bovina e inteligência artificial para apoiar o produtor, do campo ao consumidor.',
 stack:['Bubble.io','Supabase','Mobile','IA','n8n'],
 p:'Acompanhar a trajetória de um animal exige juntar informações de várias etapas da criação e da cadeia produtiva.',
 d:'Organizar os registros do nascimento do animal ao consumo da carne numa visão só, com IA gerando sugestões para o manejo do rebanho no dia a dia.',
 hl:['Histórico de cada etapa da vida do animal','Informações centralizadas para consulta e rastreabilidade','Sugestões de IA para a criação e o manejo'],
 role:'Full stack: módulo de IA treinado para o negócio e atendimento no WhatsApp que executa funções do sistema, com n8n e Chatwoot.'},
{g:'c',id:'gspeed',name:'Gspeed',sub:'Operações e gestão',color:'#1f7f80',
 tag:'Uma operação inteira conectada: vendas, logística e processos num único sistema.',
 stack:['Bubble','APIs'],
 p:'A empresa tocava a operação com documentos, planilhas e mais de três aplicativos. A informação ficava espalhada e decidir era difícil.',
 d:'Reunir vendas, logística, importação e exportação numa plataforma só, com os dados da empresa centralizados.',
 hl:['Controles que viviam em várias ferramentas agora num lugar','Vendas, logística, importação e exportação acompanhadas juntas','Visão integrada da operação para decidir'],
 role:'Projeto da minha software house, a Arte & Inovação.'},
{g:'c',id:'hostgenius',name:'Hostgenius',sub:'SaaS de imóveis',color:'#ff5a36',
 tag:'Imóveis, anúncios e reservas organizados numa plataforma de gestão.',
 stack:['Bubble','APIs','Airbnb','Vrbo'],
 p:'Quem administra muitos imóveis de locação precisa acompanhar anúncios, disponibilidade, valores, taxas e relatórios em canais diferentes.',
 d:'Uma plataforma SaaS que centraliza as propriedades e gerencia os anúncios em canais como Airbnb e Vrbo, com a operação num só lugar.',
 hl:['Cadastro, edição e publicação de imóveis','Disponibilidade e valores das diárias','Taxas e relatórios','Informações de vários canais juntas'],
 role:'Construí a versão da plataforma em Bubble. A versão seguinte, em código, foi uma entrega separada.'},
{g:'c',id:'lumy',name:'Lumy',sub:'Gestão de salões',color:'#ffc83d',
 tag:'Da agenda às comissões: a gestão do salão sem comandas de papel.',
 stack:['Next.js','TypeScript','Supabase','React Query','shadcn/ui'],
 p:'Agendamentos, comandas, fechamento de caixa e cálculo de comissões eram feitos à mão pela dona do salão.',
 d:'Um sistema para a rotina do salão: clientes e serviços, valores a cobrar, caixa, relatórios e comissões de cada profissional.',
 hl:['Agenda e comandas digitais','Clientes, serviços e valores registrados','Controle de caixa e relatórios em PDF e Excel','Comissões calculadas pelo sistema'],
 quote:'O nível de rigor técnico e a sensibilidade de design da A&I transformaram nosso produto.',
 role:'Produto e desenvolvimento full stack.'},
{g:'c',id:'jobsbet',name:'Jobs.bet',sub:'Recrutamento com IA',color:'#1f7f80',
 tag:'Inteligência artificial para simplificar candidaturas e ligar talentos às vagas de iGaming.',
 stack:['Bubble','n8n','Supabase','IA'],
 p:'Cadastrar o currículo à mão toma tempo de quem procura emprego, e achar vagas que combinem com o perfil também é difícil.',
 d:'A IA lê o currículo em PDF e preenche o perfil sozinha, recomenda vagas pelo currículo, e a área administrativa ganhou ferramentas para campanhas e métricas.',
 hl:['Perfil preenchido a partir do PDF','Vagas recomendadas com análise de IA','Campanhas e métricas na área administrativa'],
 role:'Evolução da plataforma e implementação dos recursos com IA.'},
{g:'c',id:'bestbefore',name:'BestBefore',sub:'Marketplace B2B',color:'#ff5a36',
 tag:'Um marketplace B2B que transforma produtos perto do vencimento em negócio.',
 stack:['Bubble.io'],
 p:'Empresas com produtos perto do vencimento precisam vender a tempo, e outras querem comprar com desconto para revender rápido.',
 d:'Um marketplace entre empresas que junta as duas pontas: quem precisa escoar estoque e quem compra com valor reduzido.',
 hl:['Compra e venda entre empresas','Ofertas de produtos perto do vencimento','Escoamento de estoque e compra para revenda'],
 role:'Projeto da minha software house, a Arte & Inovação.'},
{g:'c',id:'izicasa',name:'Izicasa',sub:'Marketplace de reformas',color:'#ffc83d',
 tag:'Profissionais, portfólios e serviços para quem quer construir ou reformar.',
 stack:['Bubble.io'],
 p:'Quem vai contratar alguém para obra ou reforma quer ver trabalhos anteriores e saber onde a pessoa atende. O profissional precisa mostrar o que faz.',
 d:'Um marketplace de construção, design e reforma: o profissional divulga seu portfólio e o cliente busca por localização, com fotos e indicações.',
 hl:['Perfis e portfólios de profissionais','Fotos de serviços feitos','Busca por localização','Indicações para ajudar na escolha'],
 role:'Projeto da minha software house, a Arte & Inovação.'},
{g:'c',id:'spinrank',name:'SpinRank',sub:'Comunidade de esporte',color:'#1f7f80',
 tag:'Uma comunidade para conectar jogadores e organizar o tênis de mesa.',
 stack:['TypeScript','PL/pgSQL'],
 p:'Jogadores de tênis de mesa organizam clubes, partidas e torneios em lugares diferentes.',
 d:'Um app só para tudo isso: vínculo com clubes, amistosos, desafios, rankings, torneios e partidas de campeonato.',
 hl:['Comunidade de jogadores e clubes','Amistosos e desafios','Rankings','Torneios e partidas de campeonato'],
 role:'Projeto da minha software house, a Arte & Inovação.'},
{g:'p',id:'raiox',name:'Raio-X',sub:'Finanças pessoais',color:'#ff5a36',
 tag:'Painel financeiro pessoal com Open Finance, leitura de faturas e IA, pensado para privacidade.',
 stack:['Next.js 15','TypeScript','Postgres','Drizzle','Pluggy'],
 p:'Ver contas e cartões num lugar só costuma exigir entregar dados financeiros a um app de terceiros.',
 d:'Conectar os bancos por Open Finance e ler as faturas em PDF dentro do próprio navegador. A IA pode vir de vários provedores, para não depender de um só.',
 r:'Contas, cartões e faturas reunidos num painel, com a leitura dos PDFs feita no aparelho de quem usa.',todo:'Acrescentar quem usa e com que frequência.',
 role:'Projeto meu, do produto ao código.'},
{g:'p',id:'tribuna',name:'Tribuna',sub:'Teleprompter por voz',color:'#ffc83d',
 tag:'Teleprompter Android que acompanha a voz de quem fala, em tempo real e sem internet.',
 stack:['Kotlin','Jetpack Compose','Vosk'],
 p:'Teleprompter comum rola numa velocidade fixa. Quem fala pausa, improvisa um pouco e perde a linha.',
 d:'Reconhecer a fala no próprio celular, sem internet e sem mandar áudio para lugar nenhum, e rolar o texto conforme a pessoa avança.',
 r:'O texto anda junto com a voz, offline.',todo:'Acrescentar um vídeo curto do app em uso.',
 role:'Projeto meu, da ideia ao app.'},
{g:'p',id:'jw',name:'JW Gestão',sub:'Organização de congregações',color:'#1f7f80',
 tag:'Membros, reuniões, designações e escalas num só lugar, com avisos em tempo real.',
 stack:['React','TypeScript','Supabase','Capacitor'],
 p:'Designações e escalas mudam toda semana e circulam em papel e mensagens soltas, o que gera esquecimento e retrabalho.',
 d:'Um app web que também vira app Android com o mesmo código, com notificações em tempo real e escalas exportadas em PDF e JPG.',
 r:'Escalas montadas no sistema, avisos automáticos e exportação pronta para compartilhar.',todo:'Acrescentar quantas pessoas usam.',
 role:'Produto e desenvolvimento full stack.'},
{g:'p',id:'assiste',name:'Assiste Aí',sub:'Filmes e séries com amigos',color:'#7b5cff',
 tag:'App para pesquisar filmes e séries, dar nota, ver onde assistir e acompanhar o que os amigos estão vendo. Entrada só por convite.',
 stack:['Expo','TypeScript','TanStack Query','Supabase','TMDB'],
 p:'Para escolher o que ver, a gente pula entre o app de notas, a lista anotada no celular, a busca do streaming e a conversa com os amigos.',
 d:'A primeira versão foi feita só por agentes de IA, como teste: ficou lenta, cara e longe do que eu queria. Recomecei do zero com planejamento (PRD, documento técnico e protótipo antes do código) e um MVP enxuto: busca, nota com enredo, atuação e imagem e som, lista "Quero assistir", onde assistir no Brasil e temas visuais de ingresso de cinema. Web primeiro, com o código já pronto para virar app.',
 r:'V1 no ar em dezembro de 2026, com selo de recomendação e ranking da semana, do mês e do ano. A V2 traz "Assistindo agora" no feed e conversas por título.',todo:'Acrescentar quantas pessoas usam.',
 role:'Projeto meu, do produto ao código.'}];
const GROUPS={c:'Clientes · Arte & Inovação',p:'Projetos pessoais'};
const SPR={"p":["........................","........KKKKKKKK........","......KKKKKKHHHKKK......",".....KKKKHKKKKKHHKK.....",".....KKKKHKKKKKKKKK.....",".....HKSSSSSSSSSSKH.....",".....HSSSSSSSSSSSSH.....","....sHSSSSSSSSSSSSHs....","....sSSKKKSSSSKKKSSs....","....sSSSESSSSSSESSSs....","....sSSSSSSsSSSSSSSs....",".....SSSSSSssSSSSSS.....",".....SSSBBBBBBBBSSS.....",".....SSBSSWWWWSSBSS.....",".....sSSSSSSSSSSSSs.....","......sSSSBBBBSSSs......",".......sSSBBBBSSs.......","........sSSBBSSs........",".........sSSSSs.........",".......CCLWSSWLCC.......",".....CCCCcLWWLcCCCC.....","...CCCCCCCcLLcCCCCCCC...","..CCCCCCCCCcLcCCCCCCCC..","..CCCCCCCCCCLCCCCCCCCC.."],"pv":["........................","........KKKKKKKK........","......KKKKKKHHHKKK......",".....KKKKHKKKKKHHKK.....",".....KKKKHKKKKKKKKK.....",".....HKSSSSSSSSSSKH.....",".....HSSSSSSSSSSSSH.....","....sHSSSSSSSSSSSSHs....","....sSVVVVVVVVVVVVSs....","....sSVQQVVVVVQQVVSs....","....sSSSSSSsSSSSSSSs....",".....SSSSSSssSSSSSS.....",".....SSSBBBBBBBBSSS.....",".....SSBSSWWWWSSBSS.....",".....sSSSSSSSSSSSSs.....","......sSSSBBBBSSSs......",".......sSSBBBBSSs.......","........sSSBBSSs........",".........sSSSSs.........",".......CCLWSSWLCC.......",".....CCCCcLWWLcCCCC.....","...CCCCCCCcLLcCCCCCCC...","..CCCCCCCCCcLcCCCCCCCC..","..CCCCCCCCCCLCCCCCCCCC.."],"a":["...KKKKKK...","..KKKKKHHK..","..KKSSSSSK..",".sKSSSSSSSs.",".sSESSSSESs.","..SSSSsSSSS.","..SSBBBBSS..","..SSSSSSSS..","...SSBBSS...","....SBBS....","....CSSC....","..CCLWWLCC..",".CCCcLLcCCC.",".CCCCLLCCCC.",".SCCCLLCCCS.",".SCCCCCCCCS.","..CCCCCCCC..","..PPPPPPPP..","..PPP..PPP..","..PPP..PPP..",".OOOO..OOOO."],"b":["...KKKKKK...","..KKKKKHHK..","..KKSSSSSK..",".sKSSSSSSSs.",".sSESSSSESs.","..SSSSsSSSS.","..SSBBBBSS..","..SSSSSSSS..","...SSBBSS...","....SBBS....","....CSSC....","..CCLWWLCC..",".CCCcLLcCCC.",".CCCCLLCCCC.",".SCCCLLCCCS.",".SCCCCCCCCS.","..CCCCCCCC..","..PPPPPPPP..","...PPPPPP...","...PPP.PP...","...OOO.OOO.."],"av":["...KKKKKK...","..KKKKKHHK..","..KKSSSSSK..",".sKSSSSSSSs.",".sVVVVVVVVs.","..SSSSsSSSS.","..SSBBBBSS..","..SSSSSSSS..","...SSBBSS...","....SBBS....","....CSSC....","..CCLWWLCC..",".CCCcLLcCCC.",".CCCCLLCCCC.",".SCCCLLCCCS.",".SCCCCCCCCS.","..CCCCCCCC..","..PPPPPPPP..","..PPP..PPP..","..PPP..PPP..",".OOOO..OOOO."],"bv":["...KKKKKK...","..KKKKKHHK..","..KKSSSSSK..",".sKSSSSSSSs.",".sVVVVVVVVs.","..SSSSsSSSS.","..SSBBBBSS..","..SSSSSSSS..","...SSBBSS...","....SBBS....","....CSSC....","..CCLWWLCC..",".CCCcLLcCCC.",".CCCCLLCCCC.",".SCCCLLCCCS.",".SCCCCCCCCS.","..CCCCCCCC..","..PPPPPPPP..","...PPPPPP...","...PPP.PP...","...OOO.OOO.."],"po":["........................","........KKKKKKKK........","......KKKKKKHHHKKK......",".....KKKKHKKKKKHHKK.....",".....KKKKHKKKKKKKKK.....",".....HKSSSSSSSSSSKH.....",".....HSSSSSSSSSSSSH.....","....sHSSSSSSSSSSSSHs....","....sSSKKKSSSSKKKSSs....","....sSGgEgGGGGgEgGSs....","....sSGGGGGsSGGGGGSs....",".....SSSSSSssSSSSSS.....",".....SSSBBBBBBBBSSS.....",".....SSBSSWWWWSSBSS.....",".....sSSSSSSSSSSSSs.....","......sSSSBBBBSSSs......",".......sSSBBBBSSs.......","........sSSBBSSs........",".........sSSSSs.........",".......CCLWSSWLCC.......",".....CCCCcLWWLcCCCC.....","...CCCCCCCcLLcCCCCCCC...","..CCCCCCCCCcLcCCCCCCCC..","..CCCCCCCCCCLCCCCCCCCC.."],"ao":["...KKKKKK...","..KKKKKHHK..","..KKSSSSSK..",".sKSSSSSSSs.",".sGEGSSGEGs.","..SSSSsSSSS.","..SSBBBBSS..","..SSSSSSSS..","...SSBBSS...","....SBBS....","....CSSC....","..CCLWWLCC..",".CCCcLLcCCC.",".CCCCLLCCCC.",".SCCCLLCCCS.",".SCCCCCCCCS.","..CCCCCCCC..","..PPPPPPPP..","..PPP..PPP..","..PPP..PPP..",".OOOO..OOOO."],"bo":["...KKKKKK...","..KKKKKHHK..","..KKSSSSSK..",".sKSSSSSSSs.",".sGEGSSGEGs.","..SSSSsSSSS.","..SSBBBBSS..","..SSSSSSSS..","...SSBBSS...","....SBBS....","....CSSC....","..CCLWWLCC..",".CCCcLLcCCC.",".CCCCLLCCCC.",".SCCCLLCCCS.",".SCCCCCCCCS.","..CCCCCCCC..","..PPPPPPPP..","...PPPPPP...","...PPP.PP...","...OOO.OOO.."]};

const LEVELS=[
{x:8,yr:'2014',t:'Arte & Inovação',p:'Abro minha software house. Sites, sistemas web e os primeiros apps para clientes.',loot:'Negociar escopo com cliente'},
{x:24,yr:'2019',t:'Do zero ao produto',p:'Começo a construir produtos inteiros em plataformas no-code. É aqui que viro o profissional que sou hoje: da regra de negócio ao produto no ar.',loot:'Visão de produto ponta a ponta'},
{x:41,yr:'2020 a 2025',t:'Kital e HostGenius',p:'Muitos apps entregues para clientes e mais de quatro anos construindo e mantendo o app completo de uma empresa canadense.',loot:'Manter produto em produção'},
{x:58,yr:'Bovichain',t:'IA que trabalha',p:'Full stack num produto do agro: módulo de IA treinado para o negócio e um atendimento no WhatsApp que executa funções do sistema, com n8n e Chatwoot.',loot:'Agentes e automações'},
{x:76,yr:'2026',t:'Chefe da fase: a Migração',boss:1,p:'De volta à Zafety, levo para código próprio a plataforma que criei com o fundador. Web primeiro, mobile depois.',loot:'TypeScript e código próprio'},
{x:92,yr:'Próxima fase',t:'Em construção',p:'TypeScript a fundo agora e Python em seguida. O mapa continua.',loot:'?'}];

const STEPS=[
{t:'Entender o problema',v:25,p:'Converso com quem usa, aprendo a regra de negócio e escrevo o problema numa frase antes de pensar em tela.'},
{t:'Escrever a especificação',v:50,p:'PRD e TRD curtos: dados, permissões, telas e o que fica de fora da primeira versão. Protótipo clicável antes do código.'},
{t:'Construir com IA',v:75,p:'Claude Code e subagentes seguindo a especificação, com revisão em cada etapa. A IA acelera, a decisão continua comigo.'},
{t:'Entregar e medir',v:100,p:'Deploy contínuo, beta com pouca gente, feedback e a próxima versão já com a lista do que aprendemos.'}];

/* ---------- apps ---------- */
const APPS={
sobre:{title:'sobre.txt',icon:'doc',label:'Sobre',w:600,x:140,y:30,html:()=>`
<div class="hero"><div class="mono me" data-char="p" aria-label="Personagem do Giorgio em pixel art" role="img"></div><div><h1>Giorgio Derico</h1><p>Desenvolvedor full stack com visão de produto</p></div></div>
<p class="lead">Transformo regra de negócio em software que as pessoas usam no dia a dia. Penso o produto, desenho os dados e entrego em código, com IA no fluxo de trabalho.</p>
<ul class="facts">
<li><b>Desde 2014</b>Criando produtos digitais para empresas e para mim.</li>
<li><b>Agora</b>Conduzindo a migração da plataforma da Zafety para código próprio.</li>
<li><b>Stack</b>TypeScript, React, Next.js, Supabase, Node e n8n.</li>
<li><b>Onde</b>Nazaré Paulista, SP. Trabalho remoto.</li></ul>
<div class="row"><button class="btn hot" data-open="cases">Ver cases de produto</button><button class="btn" data-open="carreira">Jogar a carreira</button><button class="btn" data-open="contato">Contato</button></div>
<p class="hint">Arraste as janelas pela barra de título ou digite ajuda no terminal.</p>`},
cases:{title:'cases',icon:'folder',label:'Cases',w:860,x:230,y:70,html:()=>`
<div class="cases"><div class="clist" role="tablist" aria-label="Cases">${CASES.map((c,i)=>`<button role="tab" data-case="${i}" aria-selected="false"><span class="ic" data-ico="doc" data-y="${c.color}"></span><span>${esc(c.name)}<small>${esc(c.sub)}</small></span></button>`).join('')}</div><div class="case" role="tabpanel" id="casePane"></div></div>`,pad:0,
 init:w=>{w.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>showCase(w,+b.dataset.case));showCase(w,state.case||0)}},
carreira:{title:'carreira.exe',icon:'flag',label:'Carreira',w:760,x:190,y:50,html:()=>`
<div class="stage" id="stage"><div class="hill" style="left:-4%"></div><div class="hill" style="left:30%;height:120px"></div><div class="hill" style="left:62%;height:80px"></div><div class="path"></div><div class="ground"></div>
${LEVELS.map((l,i)=>`<button class="node${l.boss?' boss':''}" data-lv="${i}" style="left:${l.x}%" aria-label="${esc(l.yr+', '+l.t)}"><i></i><b>${esc(l.yr.split(' ')[0])}</b></button>`).join('')}
<div id="hero" data-char="a"></div></div>
<div class="dlg" aria-live="polite" id="dlg"></div>
<div class="ctrl"><button class="btn" id="prev" aria-label="Fase anterior">◀</button><button class="btn hot" id="next" aria-label="Próxima fase">▶</button><div class="inv" id="inv" aria-label="Inventário"></div></div>
<p class="hint">Use as setas do teclado, os botões ou toque numa bandeira.</p>`,
 init:w=>{w.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>go(w,+b.dataset.lv));w.querySelector('#prev').onclick=()=>go(w,state.lv-1);w.querySelector('#next').onclick=()=>go(w,state.lv+1);go(w,state.lv||0,true)}},
processo:{title:'como-eu-construo.app',icon:'gear',label:'Processo',w:660,x:320,y:90,html:()=>`
<h3 style="font-size:30px">Como eu construo um produto</h3>
<p style="margin:8px 0 0;color:var(--soft)">O mesmo caminho em projeto de cliente e em projeto meu.</p>
<div class="steps">${STEPS.map(s=>`<div class="step"><div><h4>${esc(s.t)}</h4><div class="bar"><i style="width:${s.v}%"></i></div></div><p>${esc(s.p)}</p></div>`).join('')}</div>`},
terminal:{title:'terminal',icon:'term',label:'Terminal',w:600,x:360,y:120,pad:0,html:()=>`
<div class="term"><div class="o" id="out"></div><form id="tf"><label for="cmd">giorgio@derico:~$</label><input id="cmd" autocomplete="off" spellcheck="false" aria-label="Comando"></form></div>`,
 init:w=>{const o=w.querySelector('#out'),f=w.querySelector('#tf'),i=w.querySelector('#cmd');
  const say=t=>{o.insertAdjacentHTML('beforeend',t+'\n');o.parentElement.parentElement.scrollTop=1e6};
  say('Derico OS 2.6. Digite <span class="c">ajuda</span> para ver os comandos.');
  f.onsubmit=e=>{e.preventDefault();const v=i.value.trim().toLowerCase();i.value='';if(!v)return;say('<span class="c">$ '+esc(v)+'</span>');run(v,say,o)};
  w.addEventListener('pointerup',()=>i.focus())}},
contato:{title:'contato',icon:'mail',label:'Contato',w:460,x:480,y:160,html:()=>`
<h3 style="font-size:28px;margin-bottom:14px">Fale comigo</h3>
<div class="ct">
<a href="https://www.linkedin.com/in/giorgioderico/" target="_blank" rel="noopener"><b>LinkedIn</b><span>in/giorgioderico</span></a>
<a href="https://github.com/GigioDerico" target="_blank" rel="noopener"><b>GitHub</b><span>GigioDerico</span></a>
<a href="tel:+5511976019844"><b style="display:flex;align-items:center;gap:8px"><svg class="ctic" viewBox="0 0 20 18" shape-rendering="crispEdges" aria-hidden="true"><rect x="5" y="1" width="1" height="1" fill="#1a1a1a"/><rect x="5" y="2" width="1" height="1" fill="#1a1a1a"/><rect x="10" y="2" width="1" height="1" fill="#ffffff"/><rect x="11" y="2" width="1" height="1" fill="#ffffff"/><rect x="12" y="2" width="1" height="1" fill="#ffffff"/><rect x="13" y="2" width="1" height="1" fill="#ffffff"/><rect x="14" y="2" width="1" height="1" fill="#ffffff"/><rect x="15" y="2" width="1" height="1" fill="#ffffff"/><rect x="16" y="2" width="1" height="1" fill="#ffffff"/><rect x="17" y="2" width="1" height="1" fill="#ffffff"/><rect x="5" y="3" width="1" height="1" fill="#1a1a1a"/><rect x="9" y="3" width="1" height="1" fill="#ffffff"/><rect x="10" y="3" width="1" height="1" fill="#2f7de1"/><rect x="11" y="3" width="1" height="1" fill="#2f7de1"/><rect x="12" y="3" width="1" height="1" fill="#2f7de1"/><rect x="13" y="3" width="1" height="1" fill="#2f7de1"/><rect x="14" y="3" width="1" height="1" fill="#2f7de1"/><rect x="15" y="3" width="1" height="1" fill="#2f7de1"/><rect x="16" y="3" width="1" height="1" fill="#2f7de1"/><rect x="17" y="3" width="1" height="1" fill="#2f7de1"/><rect x="18" y="3" width="1" height="1" fill="#ffffff"/><rect x="3" y="4" width="1" height="1" fill="#1a1a1a"/><rect x="4" y="4" width="1" height="1" fill="#1a1a1a"/><rect x="5" y="4" width="1" height="1" fill="#1a1a1a"/><rect x="6" y="4" width="1" height="1" fill="#1a1a1a"/><rect x="7" y="4" width="1" height="1" fill="#1a1a1a"/><rect x="9" y="4" width="1" height="1" fill="#ffffff"/><rect x="10" y="4" width="1" height="1" fill="#2f7de1"/><rect x="11" y="4" width="1" height="1" fill="#ffffff"/><rect x="12" y="4" width="1" height="1" fill="#2f7de1"/><rect x="13" y="4" width="1" height="1" fill="#2f7de1"/><rect x="14" y="4" width="1" height="1" fill="#ffffff"/><rect x="15" y="4" width="1" height="1" fill="#2f7de1"/><rect x="16" y="4" width="1" height="1" fill="#2f7de1"/><rect x="17" y="4" width="1" height="1" fill="#2f7de1"/><rect x="18" y="4" width="1" height="1" fill="#ffffff"/><rect x="2" y="5" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="5" width="1" height="1" fill="#3b3f46"/><rect x="4" y="5" width="1" height="1" fill="#3b3f46"/><rect x="5" y="5" width="1" height="1" fill="#3b3f46"/><rect x="6" y="5" width="1" height="1" fill="#3b3f46"/><rect x="7" y="5" width="1" height="1" fill="#3b3f46"/><rect x="8" y="5" width="1" height="1" fill="#1a1a1a"/><rect x="9" y="5" width="1" height="1" fill="#ffffff"/><rect x="10" y="5" width="1" height="1" fill="#2f7de1"/><rect x="11" y="5" width="1" height="1" fill="#2f7de1"/><rect x="12" y="5" width="1" height="1" fill="#2f7de1"/><rect x="13" y="5" width="1" height="1" fill="#2f7de1"/><rect x="14" y="5" width="1" height="1" fill="#2f7de1"/><rect x="15" y="5" width="1" height="1" fill="#2f7de1"/><rect x="16" y="5" width="1" height="1" fill="#2f7de1"/><rect x="17" y="5" width="1" height="1" fill="#2f7de1"/><rect x="18" y="5" width="1" height="1" fill="#ffffff"/><rect x="2" y="6" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="6" width="1" height="1" fill="#3b3f46"/><rect x="4" y="6" width="1" height="1" fill="#9be37a"/><rect x="5" y="6" width="1" height="1" fill="#9be37a"/><rect x="6" y="6" width="1" height="1" fill="#9be37a"/><rect x="7" y="6" width="1" height="1" fill="#3b3f46"/><rect x="8" y="6" width="1" height="1" fill="#1a1a1a"/><rect x="10" y="6" width="1" height="1" fill="#ffffff"/><rect x="11" y="6" width="1" height="1" fill="#ffffff"/><rect x="12" y="6" width="1" height="1" fill="#ffffff"/><rect x="13" y="6" width="1" height="1" fill="#ffffff"/><rect x="14" y="6" width="1" height="1" fill="#ffffff"/><rect x="15" y="6" width="1" height="1" fill="#2f7de1"/><rect x="16" y="6" width="1" height="1" fill="#ffffff"/><rect x="17" y="6" width="1" height="1" fill="#ffffff"/><rect x="2" y="7" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="7" width="1" height="1" fill="#3b3f46"/><rect x="4" y="7" width="1" height="1" fill="#9be37a"/><rect x="5" y="7" width="1" height="1" fill="#9be37a"/><rect x="6" y="7" width="1" height="1" fill="#9be37a"/><rect x="7" y="7" width="1" height="1" fill="#3b3f46"/><rect x="8" y="7" width="1" height="1" fill="#1a1a1a"/><rect x="15" y="7" width="1" height="1" fill="#ffffff"/><rect x="2" y="8" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="8" width="1" height="1" fill="#3b3f46"/><rect x="4" y="8" width="1" height="1" fill="#9be37a"/><rect x="5" y="8" width="1" height="1" fill="#9be37a"/><rect x="6" y="8" width="1" height="1" fill="#9be37a"/><rect x="7" y="8" width="1" height="1" fill="#3b3f46"/><rect x="8" y="8" width="1" height="1" fill="#1a1a1a"/><rect x="2" y="9" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="9" width="1" height="1" fill="#3b3f46"/><rect x="4" y="9" width="1" height="1" fill="#3b3f46"/><rect x="5" y="9" width="1" height="1" fill="#3b3f46"/><rect x="6" y="9" width="1" height="1" fill="#3b3f46"/><rect x="7" y="9" width="1" height="1" fill="#3b3f46"/><rect x="8" y="9" width="1" height="1" fill="#1a1a1a"/><rect x="2" y="10" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="10" width="1" height="1" fill="#5c6370"/><rect x="4" y="10" width="1" height="1" fill="#e8e8e8"/><rect x="5" y="10" width="1" height="1" fill="#5c6370"/><rect x="6" y="10" width="1" height="1" fill="#e8e8e8"/><rect x="7" y="10" width="1" height="1" fill="#5c6370"/><rect x="8" y="10" width="1" height="1" fill="#1a1a1a"/><rect x="2" y="11" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="11" width="1" height="1" fill="#5c6370"/><rect x="4" y="11" width="1" height="1" fill="#5c6370"/><rect x="5" y="11" width="1" height="1" fill="#5c6370"/><rect x="6" y="11" width="1" height="1" fill="#5c6370"/><rect x="7" y="11" width="1" height="1" fill="#5c6370"/><rect x="8" y="11" width="1" height="1" fill="#1a1a1a"/><rect x="2" y="12" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="12" width="1" height="1" fill="#5c6370"/><rect x="4" y="12" width="1" height="1" fill="#e8e8e8"/><rect x="5" y="12" width="1" height="1" fill="#5c6370"/><rect x="6" y="12" width="1" height="1" fill="#e8e8e8"/><rect x="7" y="12" width="1" height="1" fill="#5c6370"/><rect x="8" y="12" width="1" height="1" fill="#1a1a1a"/><rect x="2" y="13" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="13" width="1" height="1" fill="#5c6370"/><rect x="4" y="13" width="1" height="1" fill="#5c6370"/><rect x="5" y="13" width="1" height="1" fill="#5c6370"/><rect x="6" y="13" width="1" height="1" fill="#5c6370"/><rect x="7" y="13" width="1" height="1" fill="#5c6370"/><rect x="8" y="13" width="1" height="1" fill="#1a1a1a"/><rect x="2" y="14" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="14" width="1" height="1" fill="#5c6370"/><rect x="4" y="14" width="1" height="1" fill="#e8e8e8"/><rect x="5" y="14" width="1" height="1" fill="#5c6370"/><rect x="6" y="14" width="1" height="1" fill="#e8e8e8"/><rect x="7" y="14" width="1" height="1" fill="#5c6370"/><rect x="8" y="14" width="1" height="1" fill="#1a1a1a"/><rect x="2" y="15" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="15" width="1" height="1" fill="#5c6370"/><rect x="4" y="15" width="1" height="1" fill="#5c6370"/><rect x="5" y="15" width="1" height="1" fill="#5c6370"/><rect x="6" y="15" width="1" height="1" fill="#5c6370"/><rect x="7" y="15" width="1" height="1" fill="#5c6370"/><rect x="8" y="15" width="1" height="1" fill="#1a1a1a"/><rect x="3" y="16" width="1" height="1" fill="#1a1a1a"/><rect x="4" y="16" width="1" height="1" fill="#1a1a1a"/><rect x="5" y="16" width="1" height="1" fill="#1a1a1a"/><rect x="6" y="16" width="1" height="1" fill="#1a1a1a"/><rect x="7" y="16" width="1" height="1" fill="#1a1a1a"/></svg>Telefone</b><span>+55 11 97601-9844</span></a>
<div><b>E-mail</b><span>giorgio@arteinovacao.com.br</span><button class="btn" id="cp" style="min-height:40px;padding:4px 10px">Copiar</button></div></div>`,
 init:w=>{const b=w.querySelector('#cp');b.onclick=async()=>{try{await navigator.clipboard.writeText('giorgio@arteinovacao.com.br');b.textContent='Copiado'}catch(e){b.textContent='Selecione e copie'}}}}};
APPS.lixeira={title:'lixeira',icon:'trash',label:'Lixeira',w:520,x:420,y:120,html:()=>`
<div id="bin"><p style="margin:0 0 10px;color:var(--soft)">O que os sistemas que construí já tiraram da rotina dos clientes.</p>
<ul class="bin">${binList(BIN.concat(BIN2))}</ul></div>
<div class="row"><button class="btn" id="empty">Esvaziar lixeira</button></div>`,
 init:w=>{w.querySelector('#empty').onclick=()=>{w.querySelector('#bin').innerHTML='<ul class="bin"><li class="none">Lixeira vazia. Processos manuais restantes: 0.</li></ul>'}}};
const BIN=[['planilha_controle_FINAL_v7.xls','Virou o Gspeed: vendas, logística e importação num sistema'],['comandas_de_papel.pdf','Virou o Lumy: agenda, caixa e comissões do salão'],['formularios_seguranca_papel.doc','Virou o Zafety: formulários de segurança no celular'],['curriculo_digitado_a_mao.txt','Virou a leitura de currículo por IA do Jobs.bet']];
const BIN2=[
['copia_e_cola_entre_sistemas.txt','Integração por API: o dado entra uma vez e aparece em todo lugar'],
['cobranca_no_whatsapp_um_por_um.txt','Lembrete automático de pagamento com link de cobrança'],
['relatorio_de_sexta_feito_a_mao.xlsx','Painel que se atualiza sozinho, sem montar planilha toda semana'],
['agenda_no_caderno.jpg','Agendamento online com confirmação automática'],
['estoque_contado_na_prancheta.pdf','Baixa de estoque na venda e aviso quando está acabando'],
['nota_fiscal_digitada_um_por_um.xml','Emissão de nota integrada ao pedido'],
['atendimento_respondendo_a_mesma_duvida.txt','Atendente com IA que responde o básico e passa o resto para uma pessoa'],
['aprovacao_por_email_perdida.eml','Fluxo de aprovação com responsável, prazo e histórico'],
['proposta_copiada_do_word_anterior.docx','Proposta gerada a partir do cadastro do cliente'],
['lead_esquecido_na_caixa_de_entrada.msg','Lead cai direto no CRM com aviso para quem vai atender']];
const binList=a=>a.map(b=>`<li><span class="ic" data-ico="doc"></span><span><b>${esc(b[0])}</b><small>${esc(b[1])}</small></span></li>`).join('');
const ORDER=['sobre','cases','carreira','processo','terminal','contato','lixeira'];

const state={open:[],case:0,lv:0};
function showCase(w,i){state.case=i;const c=CASES[i];w.querySelectorAll('[data-case]').forEach(b=>b.setAttribute('aria-selected',+b.dataset.case===i));
 w.querySelector('#casePane').innerHTML=`<h3>${esc(c.name)}</h3><p class="tag">${esc(c.tag)}</p><ul class="chips">${c.stack.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
 <div class="pdr"><section><h4><i style="background:#ff5a36"></i>Problema</h4><p>${esc(c.p)}</p></section>
 <section><h4><i style="background:#1f7f80"></i>Decisão</h4><p>${esc(c.d)}</p></section>
 <section class="r"><h4><i style="background:#ffc83d"></i>${c.hl?'Destaques':'Resultado'}</h4>${c.hl?`<ul class="hl">${c.hl.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<p>${esc(c.r)}</p>`}</section></div>
 ${c.quote?`<blockquote class="qt">“${esc(c.quote)}”<cite>Depoimento do cliente no site da Arte & Inovação</cite></blockquote>`:''}
 <p class="role"><b>Meu papel:</b> ${esc(c.role)}</p>`;save()}
let walkT;function go(w,i,quiet){if(i<0||i>=LEVELS.length)return;const back=i<state.lv;state.lv=i;const L=LEVELS[i],h=w.querySelector('#hero');h.style.left=L.x+'%';h.style.transform=back?'scaleX(-1)':'';
 clearInterval(walkT);if(!quiet&&!reduce){let n=0;walkT=setInterval(()=>{h.dataset.char=n%2?'a':'b';h.innerHTML=charSVG(h.dataset.char);if(++n>7){clearInterval(walkT);h.dataset.char='a';h.innerHTML=charSVG('a')}},60)}else{h.dataset.char='a';h.innerHTML=charSVG('a')}if(!quiet&&!reduce){h.classList.remove('jump');void h.offsetWidth;h.classList.add('jump')}
 w.querySelectorAll('[data-lv]').forEach(b=>b.classList.toggle('done',+b.dataset.lv<i));
 w.querySelector('#dlg').innerHTML=`<span class="yr">${esc(L.yr)}</span><h4>${esc(L.t)}</h4><p>${esc(L.p)}</p><div class="loot">Item ganho: <b>${esc(L.loot)}</b></div>`;
 w.querySelector('#inv').innerHTML=LEVELS.slice(0,i+1).filter(l=>l.loot!=='?').map(l=>`<span>${esc(l.loot)}</span>`).join('');save()}
function run(v,say,o){const [c,...a]=v.split(/\s+/),arg=a.join(' ');
 const cmds={
 ajuda:()=>say('sobre      quem sou\ncases      lista os cases\nabrir X    abre um case (ex.: abrir lumy)\ncarreira   abre o mapa de fases\nprocesso   como eu construo\nstack      tecnologias\ncontato    onde me achar\nlimpar     limpa a tela'),
 sobre:()=>say('Giorgio Derico. Desenvolvedor full stack com visão de produto.\nDesde 2014 criando produtos digitais. Nazaré Paulista, SP.'),
 cases:()=>say(CASES.map(x=>'  '+x.id.padEnd(9)+x.sub).join('\n')),
 abrir:()=>{const i=CASES.findIndex(x=>x.id===arg||x.name.toLowerCase()===arg);if(i<0)return say('Case não encontrado. Digite cases para ver a lista.');state.case=i;openApp('cases');const w=wins.cases;if(w)showCase(w,i);say('Abrindo '+CASES[i].name+'...')},
 carreira:()=>{openApp('carreira');say('Abrindo o mapa de fases...')},
 processo:()=>{openApp('processo');say('Abrindo...')},
 stack:()=>say('TypeScript  React  Next.js  Node\nSupabase  Postgres  Drizzle\nKotlin  Jetpack Compose\nn8n  Chatwoot  APIs e webhooks\nClaude Code e agentes'),
 contato:()=>{openApp('contato');say('LinkedIn: in/giorgioderico\nGitHub: GigioDerico')},
 limpar:()=>{o.innerHTML=''},
 sudo:()=>say(arg==='contratar'?'Permissão concedida. Abrindo contato...':'Boa tentativa.')};
 if(c==='sudo'&&arg==='contratar')openApp('contato');
 (cmds[c]||(()=>say('Comando não encontrado: '+esc(c)+'. Digite ajuda.')))()}

/* ---------- window manager ---------- */
const wins={};let z=10,cascade=0;
const root=document.documentElement;
const narrow=()=>root.classList.contains('m');
function layout(){const real=innerWidth<=760;root.classList.toggle('real',real);root.classList.toggle('m',real||root.classList.contains('phone'))}
function setPhone(on){root.classList.toggle('phone',on);layout();if(!on){Object.values(wins).forEach(w=>{const d=$('#desk');w.style.left=Math.min(w.offsetLeft,d.clientWidth-120)+'px'})}
 $('#phoneBtn').textContent=on?'Ver no computador':'Ver no celular';state.phone=on;try{history.replaceState(null,'',on?'#celular':location.pathname+location.search)}catch(e){};save()}
layout();addEventListener('resize',layout);
function focusWin(id){Object.entries(wins).forEach(([k,w])=>w.classList.toggle('on',k===id));const w=wins[id];if(w){w.style.zIndex=++z;w.classList.remove('min')}renderTabs()}
function openApp(id){menu(false);if(wins[id]){focusWin(id);return}const A=APPS[id],w=document.createElement('section');
 w.className='win';w.setAttribute('aria-label',A.title);
 const dw=$('#desk').clientWidth,dh=$('#desk').clientHeight,ww=Math.min(A.w,dw-24);
 w.style.width=ww+'px';w.style.left=Math.max(8,Math.min(A.x+cascade,dw-ww-12))+'px';w.style.top=Math.max(8,Math.min(A.y+cascade/2,dh-200))+'px';cascade=(cascade+24)%96;
 w.innerHTML=`<div class="tb"><h2>${esc(A.title)}</h2><button data-a="min" aria-label="Minimizar">_</button><button data-a="x" aria-label="Fechar">×</button></div><div class="wb" style="${A.pad===0?'padding:0':''}">${A.html()}</div>`;
 $('#desk').appendChild(w);wins[id]=w;
 w.addEventListener('pointerdown',()=>{if(!w.classList.contains('on'))focusWin(id)});
 w.querySelector('[data-a=x]').onclick=()=>closeApp(id);
 w.querySelector('[data-a=min]').onclick=()=>{w.classList.add('min');w.classList.remove('on');renderTabs()};
 w.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openApp(b.dataset.open));
 w.querySelectorAll('[data-char]').forEach(e=>e.innerHTML=charSVG(e.dataset.char));drawIcons(w);drag(w);A.init&&A.init(w);focusWin(id);if(!state.open.includes(id))state.open.push(id);save()}
function closeApp(id){wins[id]?.remove();delete wins[id];state.open=state.open.filter(x=>x!==id);renderTabs();save()}
function drag(w){const t=w.querySelector('.tb');let sx,sy,ox,oy,on=false;
 t.addEventListener('pointerdown',e=>{if(e.target.closest('button')||narrow())return;on=true;sx=e.clientX;sy=e.clientY;ox=w.offsetLeft;oy=w.offsetTop;t.setPointerCapture(e.pointerId);t.style.cursor='grabbing'});
 t.addEventListener('pointermove',e=>{if(!on)return;const d=$('#desk');w.style.left=Math.max(-w.offsetWidth+80,Math.min(d.clientWidth-80,ox+e.clientX-sx))+'px';w.style.top=Math.max(0,Math.min(d.clientHeight-40,oy+e.clientY-sy))+'px'});
 const end=()=>{on=false;t.style.cursor=''};t.addEventListener('pointerup',end);t.addEventListener('pointercancel',end)}
function renderTabs(){$('#tabs').innerHTML=Object.entries(wins).map(([k,w])=>`<button data-tab="${k}" class="${w.classList.contains('on')?'on':''}">${esc(APPS[k].title)}</button>`).join('');
 $('#tabs').querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{const w=wins[b.dataset.tab];if(w.classList.contains('on')){w.classList.add('min');w.classList.remove('on');renderTabs()}else focusWin(b.dataset.tab)})}

/* ---------- skins ---------- */
const SKINS={fut:'Futuro 16 bits',plat:'Plataforma 8 bits',ofc:'Escritório 90'};
const SW={fut:['#0a0718','#38e1ff','#ff7a8a'],plat:['#8ec5ff','#4fc24f','#ff4b3e'],ofc:['#1b7f7e','#c3c3c3','#2b4a6a']};
function renderThemes(){$('#themes').innerHTML='<p>Escolha o tema</p>'+Object.keys(SKINS).map(k=>`<button role="menuitemradio" aria-checked="${state.skin===k}" data-skin="${k}"><i>${SW[k].map(c=>`<b style="background:${c}"></b>`).join('')}</i>${esc(SKINS[k])}</button>`).join('');
 $('#themes').querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>{setSkin(b.dataset.skin);themes(false)})}
function themes(open){$('#themes').classList.toggle('open',open);$('#skinBtn').setAttribute('aria-expanded',open);if(open)renderThemes()}
function setSkin(k){if(!SKINS[k])k='fut';root.dataset.skin=k;state.skin=k;$('#skinBtn').textContent='Tema: '+SKINS[k];try{localStorage.setItem('dos-skin3',k)}catch(e){};paint();drawChars();drawIcons();save()}
$('#skinBtn').onclick=e=>{e.stopPropagation();themes(!$('#themes').classList.contains('open'))};
/* ---------- desktop, menu, clock ---------- */
$('#phoneBtn').onclick=()=>setPhone(!root.classList.contains('phone'));$('#back').onclick=()=>setPhone(false);
addEventListener('hashchange',()=>setPhone(location.hash==='#celular'));
$('#icons').innerHTML=ORDER.map(k=>`<button class="ico" data-open="${k}"><span class="ic" data-ico="${APPS[k].icon}"></span><span>${esc(APPS[k].label)}</span></button>`).join('');
$('#icons').querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openApp(b.dataset.open));
$('#mascot').onclick=()=>openApp('sobre');
$('#menu').innerHTML='<p>Derico OS</p>'+ORDER.map(k=>`<button role="menuitem" data-open="${k}"><span class="ic" data-ico="${APPS[k].icon}"></span>${esc(APPS[k].label)}</button>`).join('');
$('#menu').querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openApp(b.dataset.open));
function menu(open){$('#menu').classList.toggle('open',open);$('#menuBtn').setAttribute('aria-expanded',open)}
$('#menuBtn').onclick=e=>{e.stopPropagation();menu(!$('#menu').classList.contains('open'))};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,#menuBtn'))menu(false);if(!e.target.closest('#themes,#skinBtn'))themes(false)});
const tick=()=>{const d=new Date();$('#time').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};tick();setInterval(tick,15000);
addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);themes(false)}const w=wins.carreira;if(!w||!w.classList.contains('on')||e.target.closest('input'))return;
 if(e.key==='ArrowRight'){e.preventDefault();go(w,state.lv+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(w,state.lv-1)}});

/* ---------- pixel wallpaper ---------- */
const cv=$('#wall'),g=cv.getContext('2d');
function dark(){const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
function paint(t){if(t===undefined)t=performance.now()/1000;const sk=root.dataset.skin;if(sk==='fut')return paintFut(t);if(sk==='ofc')return paintOfc();if(sk==='adv')return paintAdv();if(root.dataset.skin==='plat')return paintPlat(t);const D=dark(),W=192,H=108;
 const sky=D?['#140f22','#1d1430','#2a1a3d','#3d2148','#5a2a4a']:['#ffe6b8','#ffd59a','#ffc07c','#ffa866','#ff8f57'];
 const bh=14;sky.forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*bh,W,bh);if(i<sky.length-1){g.fillStyle=sky[i+1];for(let x=0;x<W;x+=2){g.fillRect(x+((i*bh+bh-2)%2),i*bh+bh-2,1,1);g.fillRect(x+1,i*bh+bh-1,1,1)}}});
 g.fillStyle=sky[sky.length-1];g.fillRect(0,5*bh,W,H);
 if(D){g.fillStyle='#f4ecda';for(let i=0;i<46;i++){const x=(i*73)%W,y=(i*37)%58;g.fillRect(x,y,1,1)}}
 const sx=140,sy=D?30:44,r=D?8:15;g.fillStyle=D?'#f4ecda':'#fff0b0';for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r&&!(D?false:(y>4&&(y%3===0))))g.fillRect(sx+x,sy+y,1,1);
 if(D){g.fillStyle=sky[0];for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++)if((x+4)*(x+4)+y*y<=49)g.fillRect(sx+x+4,sy+y-1,1,1)}
 const hill=(base,amp,f,ph,c)=>{g.fillStyle=c;for(let x=0;x<W;x++){const y=Math.round(base-amp*(Math.sin(x*f+ph)*0.6+Math.sin(x*f*2.3+ph*2)*0.4));g.fillRect(x,y,1,H)}};
 hill(70,12,.035,1,D?'#3d2148':'#d9704a');hill(78,9,.05,3,D?'#2a1530':'#a8483c');hill(84,5,.08,5,D?'#1d0f22':'#6e2b36');
 g.fillStyle=D?'#1d0f22':'#5a2230';for(let i=0;i<14;i++){const x=6+i*14+(i%3)*3,y=82-(i%2)*2;for(let k=0;k<5;k++)g.fillRect(x-k+2,y-5+k,k*2+1,1);g.fillRect(x+2,y,1,2)}
 g.fillStyle=D?'#1d2a44':'#3f7891';g.fillRect(0,88,W,H-88);
 g.fillStyle=D?'#2b3c5c':'#5d97ad';for(let y=90;y<H;y+=3)for(let x=(y*7)%11;x<W;x+=11)g.fillRect(x,y,4,1);
 g.fillStyle=D?'#f4ecda':'#fff0b0';for(let y=90;y<H;y+=2){const w=Math.max(2,16-(y-90));g.fillRect(sx-w/2+((y%4)?1:-1),y,w,1)}}
function paintFut(t){const W=192,H=108;
 const sky=['#07051a','#0b0824','#110b30','#1a0f3d','#26124a'];const bh=12;sky.forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*bh,W,bh+1)});
 for(let i=0;i<22;i++){g.fillStyle=Math.sin(t*1.7+i*2.3)>.55?'#ffffff':'#5a6290';g.fillRect((i*71+i*i)%W,(i*23)%44,1,1)}
 {const cx=((t*18)%300)-40,cy=14+((Math.floor(t*18/300))%3)*8;g.fillStyle='#1d3a5c';g.fillRect(Math.round(cx)-10,cy,10,1);g.fillStyle='#38e1ff';g.fillRect(Math.round(cx)-4,cy,4,1);g.fillStyle='#e8f1ff';g.fillRect(Math.round(cx),cy-1,2,3)}
 const sx=128,sy=62,sr=15;for(let y=-sr;y<=0;y++)for(let x=-sr;x<=sr;x++)if(x*x+y*y<=sr*sr){if(y>-7&&((-y)%4===1))continue;g.fillStyle=y<-8?'#ffd36b':'#ff7a8a';g.fillRect(sx+x,sy+y,1,1)}
 const bld=[[0,16,14],[18,10,22],[30,14,12],[46,9,26],[58,15,16],[150,12,20],[164,10,28],[176,16,14]];
 bld.forEach(([x,w,h])=>{g.fillStyle='#0d0a24';g.fillRect(x,62-h,w,h);g.fillStyle='#2f8fb0';for(let yy=62-h+4;yy<60;yy+=5)for(let xx=x+3;xx<x+w-2;xx+=4)if(((xx*7+yy*13)%9)<2)g.fillRect(xx,yy,1,1)});
 g.fillStyle='#0a0718';g.fillRect(0,62,W,H-62);g.fillStyle='#38e1ff';g.fillRect(0,62,W,1);
 g.fillStyle='#1d3a5c';{const N=7,ph=(t*.45)%1;for(let k=0;k<N;k++){const u=(k+ph)/N;g.fillRect(0,Math.round(63+(H-63)*u*u),W,1)}}
 for(let k=-6;k<=6;k++){const x0=96+k*5,x1=96+k*40;for(let y=63;y<H;y++){const t=(y-63)/(H-63);g.fillRect(Math.round(x0+(x1-x0)*t),y,1,1)}}}
function paintOfc(){g.fillStyle='#1b7f7e';g.fillRect(0,0,192,108)}
function paintAdv(){const W=192,H=108;g.fillStyle='#6fb85a';g.fillRect(0,0,W,H);
 g.fillStyle='#5aa34a';for(let i=0;i<160;i++){const x=(i*37+i*i*3)%W,y=(i*53)%H;g.fillRect(x,y,2,1);g.fillRect(x+1,y-1,1,1)}
 g.fillStyle='#c9a066';for(let y=0;y<H;y++){const cx=Math.round(70+Math.sin(y/14)*18);g.fillRect(cx-6,y,12,1)}
 for(let x=0;x<W;x++){const cy=Math.round(74+Math.sin(x/20)*5);if(x>64)g.fillRect(x,cy-4,1,8)}
 g.fillStyle='#a7824c';for(let i=0;i<40;i++){const y=(i*29)%H;const cx=Math.round(70+Math.sin(y/14)*18)+((i*7)%9)-4;g.fillRect(cx,y,1,1)}
 const pond=(cx,cy,rx,ry)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if((x*x)/(rx*rx)+(y*y)/(ry*ry)<=1){g.fillStyle=y<-ry/2?'#5f9fd6':'#4a86c2';g.fillRect(cx+x,cy+y,1,1)}g.fillStyle='#bfe0f5';g.fillRect(cx-6,cy-2,4,1);g.fillRect(cx+3,cy+2,5,1)};
 pond(150,30,20,10);
 const tree=(x,y)=>{g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x-4,y+5,10,3);g.fillStyle='#2f6b3a';for(let yy=-6;yy<=5;yy++)for(let xx=-6;xx<=6;xx++)if(xx*xx+yy*yy<=34)g.fillRect(x+xx,y+yy,1,1);g.fillStyle='#4f9a43';g.fillRect(x-3,y-4,4,3);g.fillRect(x-1,y-5,2,1)};
 [[18,14],[30,26],[12,40],[110,12],[120,60],[176,58],[184,86],[140,92],[22,90],[40,70],[100,96]].forEach(([x,y])=>tree(x,y));
 g.fillStyle='#8a8a8a';[[95,40],[160,72],[52,20]].forEach(([x,y])=>{g.fillRect(x,y,4,3);g.fillStyle='#b5b5b5';g.fillRect(x,y,2,1);g.fillStyle='#8a8a8a'});
 const fl=['#f3e4c0','#ff7a8a','#e0b032'];for(let i=0;i<30;i++){g.fillStyle=fl[i%3];g.fillRect((i*61+11)%W,(i*41+7)%H,1,1)}}
function paintPlat(t){const D=dark(),W=192,H=108;const ox=(t||0)*5;const wrap=x=>((x+ox)%(W+50))-35;
 const sky=D?['#0f1640','#15205a','#1b2a6b','#223474','#2a3d80']:['#a8d4ff','#9acbff','#8ec5ff','#82bdff','#78b6ff'];
 const bh=18;sky.forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*bh,W,bh+1)});
 if(D){g.fillStyle='#fff6e0';for(let i=0;i<40;i++)g.fillRect((i*67)%W,(i*29)%60,1,1);g.fillStyle='#fff6c8';g.fillRect(150,14,8,8);g.fillRect(149,15,10,6);g.fillStyle=sky[0];g.fillRect(153,13,6,6)}
 const cloud=(x,y,s)=>{const c=D?'#3b4a8a':'#ffffff',sh=D?'#2c3a75':'#d8ecff';g.fillStyle=c;g.fillRect(x,y+3*s,14*s,3*s);g.fillRect(x+2*s,y+1*s,5*s,3*s);g.fillRect(x+6*s,y,5*s,4*s);g.fillStyle=sh;g.fillRect(x,y+5*s,14*s,1*s)};
 cloud(wrap(16),12,1);cloud(wrap(70),6,1.4);cloud(wrap(128),22,1);cloud(wrap(170),8,.8);
 {const bx=((t*14)%(W+30))-15,by=34+Math.round(Math.sin(t*2)*3),up=Math.floor(t*6)%2;g.fillStyle=D?'#c9d8ee':'#20160f';g.fillRect(Math.round(bx),by,1,1);g.fillRect(Math.round(bx)+4,by,1,1);g.fillRect(Math.round(bx)+1,by+(up?-1:1),1,1);g.fillRect(Math.round(bx)+3,by+(up?-1:1),1,1);g.fillRect(Math.round(bx)+2,by+1,1,1)}
 const hill=(cx,r,c,d)=>{for(let y=-r;y<=0;y++){const w=Math.round(Math.sqrt(r*r-y*y));g.fillStyle=c;g.fillRect(cx-w,90+y,w*2,1)}g.fillStyle=d;for(let i=0;i<5;i++)g.fillRect(cx-r/2+i*(r/4),90-r/2+(i%2)*5,2,3)};
 hill(36,28,D?'#1d5c2a':'#3fae49',D?'#16481f':'#2d8a37');hill(150,20,D?'#277a35':'#5cc95a',D?'#1d5c2a':'#3fae49');hill(98,12,D?'#1d5c2a':'#3fae49',D?'#16481f':'#2d8a37');
 const plat=(x,y,w)=>{g.fillStyle=D?'#2a8a3a':'#5cc95a';g.fillRect(x,y,w,2);g.fillStyle='#b86b2e';g.fillRect(x,y+2,w,5);g.fillStyle='#8f5426';for(let i=2;i<w;i+=5)g.fillRect(x+i,y+4+(i%2),1,1)};
 plat(102,52,30);plat(58,64,18);
 {const T=t||0;
  // caracol original andando no chao
  const sx=Math.round(((T*6)%(W+30))-15),sy=84;g.fillStyle='#ffd27a';g.fillRect(sx,sy+4,10,2);g.fillRect(sx+9,sy+1,1,3);g.fillRect(sx+7,sy+2,1,2);g.fillStyle='#20160f';g.fillRect(sx+9,sy,1,1);g.fillRect(sx+7,sy+1,1,1);
  g.fillStyle='#b86b2e';g.fillRect(sx+1,sy,6,4);g.fillRect(sx+2,sy-1,4,1);g.fillStyle='#8f5426';g.fillRect(sx+3,sy+1,2,2);g.fillStyle='#e8a060';g.fillRect(sx+4,sy+1,1,1);
  // joaninha andando para o outro lado
  const lx=Math.round(W-((T*10+60)%(W+30))),ly=86;g.fillStyle='#e04a3a';g.fillRect(lx,ly,6,4);g.fillRect(lx+1,ly-1,4,1);g.fillStyle='#20160f';g.fillRect(lx-1,ly+1,1,2);g.fillRect(lx+3,ly,1,4);g.fillRect(lx+1,ly+1,1,1);g.fillRect(lx+5,ly+2,1,1);
  if(Math.floor(T*6)%2){g.fillRect(lx+1,ly+4,1,1);g.fillRect(lx+4,ly+4,1,1)}else{g.fillRect(lx+2,ly+4,1,1);g.fillRect(lx+5,ly+4,1,1)}
  // geleia azul pulando na plataforma
  const jx=110+Math.round(Math.sin(T*0.8)*8),jh=Math.round(Math.abs(Math.sin(T*3))*6),jy=46-jh;g.fillStyle='#7fd0ff';g.fillRect(jx,jy,8,5);g.fillRect(jx+1,jy-1,6,1);g.fillStyle='#c9ecff';g.fillRect(jx+1,jy,2,1);g.fillStyle='#20160f';g.fillRect(jx+2,jy+2,1,1);g.fillRect(jx+5,jy+2,1,1)}
 g.fillStyle=D?'#2a8a3a':'#4fc24f';g.fillRect(0,90,W,3);g.fillStyle='#c27a3a';g.fillRect(0,93,W,H-93);
 g.fillStyle='#8f5426';for(let y=96;y<H;y+=4)for(let x=(y*5)%9;x<W;x+=9)g.fillRect(x,y,1,1)}
let lastF=0;function loop(ts){const sk=root.dataset.skin;if(!reduce&&(sk==='fut'||sk==='plat')&&!document.hidden&&ts-lastF>83){lastF=ts;paint(ts/1000)}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
let saved='fut';try{saved=localStorage.getItem('dos-skin3')||'fut'}catch(e){}
if(!SKINS[saved])saved='fut';
root.dataset.skin=saved;state.skin=saved;
paint();matchMedia('(prefers-color-scheme: dark)').addEventListener('change',paint);new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

/* ---------- hot reload state ---------- */
function save(){}
function restore(d){if(d&&d.open&&d.open.length){state.case=d.case||0;state.lv=d.lv||0;d.open.forEach(openApp);return true}return false}

/* ---------- boot ---------- */
const boot=$('#boot');let booted=false;
function enter(){if(booted)return;booted=true;boot.remove();openApp('sobre')}
function start(d){setSkin(d?.skin||state.skin);drawChars();if(location.hash==='#celular'||d?.phone)setPhone(true);if(restore(d)){boot.remove();booted=true;return}
 if(reduce){enter();return}
 const lines=['Memória: 12 anos de produtos ... ok','Carregando cases de produto ... 5 encontrados','Montando o mapa da carreira ... ok','Conectando TypeScript, React e Supabase ... ok'];
 let i=0;const log=$('#bootlog');const step=()=>{if(booted)return;if(i<lines.length){log.insertAdjacentHTML('beforeend','<div>'+esc(lines[i++])+'</div>');setTimeout(step,380)}else{$('#bootgo').hidden=false;setTimeout(enter,1400)}};step();
 boot.onclick=enter;boot.onkeydown=enter;addEventListener('keydown',function k(){if(!booted)enter();removeEventListener('keydown',k)})}
start({});
}
}
