# Derico OS · derico.dev

> Portfólio de **Giorgio Derico**, desenvolvedor full stack com visão de produto, em forma de sistema operacional retrô fictício.

🌐 **No ar:** [www.derico.dev](https://www.derico.dev)

Em vez de uma landing page comum, o site abre uma área de trabalho com janelas que dá para arrastar. Cada projeto é contado como um **case de produto**: o problema, a decisão tomada e o resultado. A ideia é mostrar o raciocínio de produto por trás de cada entrega, não só a lista de tecnologias.

---

## O que tem na área de trabalho

| Janela | O que mostra |
| --- | --- |
| `sobre.txt` | Quem sou, com meu personagem em pixel art |
| `cases` | Os cases de produto: problema, decisão, resultado e meu papel |
| `carreira.exe` | A carreira como um mapa de fases de jogo, de 2014 até hoje |
| `como-eu-construo.app` | O processo, da descoberta à entrega |
| `terminal` | Comandos como `ajuda`, `cases`, `abrir lumy` e `sudo contratar` |
| `depoimentos.txt` | O que clientes disseram (aparece quando há depoimentos no painel) |
| `contato` | LinkedIn, GitHub, e-mail e telefone |
| `lixeira` | Os processos manuais que os sistemas tiraram da rotina dos clientes |

### Três temas, todos originais

- **Plataforma 8 bits** (o tema inicial): céu, nuvens andando, morros e bichinhos.
- **Futuro 16 bits**: cidade à noite, nave passando e chão em grade.
- **Escritório 90**: janelas cinza em relevo, ícones de época e a bandeira com o D.

Cada tema troca as cores, as fontes, os ícones e a roupa do personagem. A escolha fica salva no navegador de quem visita. No celular o layout se ajusta sozinho, e quem prefere menos movimento vê os fundos parados.

---

## Stack

- **React 18 + Vite 6**, com React Router 7
- **TypeScript**
- **Pixel art e fundos animados desenhados em código** (SVG e Canvas), sem imagens geradas
- **Vercel Serverless Functions** em `/api`
- **Neon** (Postgres serverless) para os dados do painel
- **Tailwind CSS 4** no painel `/admin`

---

## Painel `/admin`

O painel, no mesmo estilo Plataforma 8 bits, cuida do conteúdo sem mexer no código:

- **Projetos:** cada projeto pode virar um case do Derico OS, com subtítulo, cor, ordem, problema, decisão, resultado (ou destaques), papel e depoimento. Um botão importa os cases que já vêm no código.
- **Depoimentos:** aparecem na janela `depoimentos.txt`.
- **Integrações:** GA4, Pixel da Meta e Hotjar entram em todas as páginas.

Enquanto o painel não tiver cases marcados para o Derico OS, o site usa os que estão em `src/app/derico-os/cases.ts`.

---

## Como rodar

Requisitos: Node.js 18 ou mais novo.

```bash
git clone https://github.com/GigioDerico/Lpdericodev.git
cd Lpdericodev
npm install
npm run dev
```

O site abre em http://localhost:5173. Para o painel e as rotas de `/api`, crie um `.env-dev` na raiz com a conexão do Neon:

```env
DATABASE_URL=postgresql://...
```

A coluna `os_case` da tabela `projects`, que guarda os dados dos cases, é criada sozinha na primeira chamada da API.

---

## Estrutura

```
api/                  rotas serverless (projetos, depoimentos, login, integrações)
src/app/derico-os/    o Derico OS
  DericoOS.tsx        componente que monta a área de trabalho
  engine.ts           janelas, temas, terminal, mapa da carreira e fundos animados
  cases.ts            cases que já vêm no site
  markup.ts           estrutura fixa da área de trabalho
  derico-os.css       estilos dos três temas
src/app/admin/        painel /admin
```

O `engine.ts` ainda é o código da primeira prévia, levado para dentro do React. O próximo passo é ir quebrando as janelas em componentes React tipados.

Mais detalhes técnicos em [docs/documentation.md](./docs/documentation.md).
