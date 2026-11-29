# Central Educa Lumen

<!DOCTYPE html>

<html lang="pt-BR">

<head>

<meta charset="utf-8">

<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">

<title>Lumen · Plataforma de estudos</title>

<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:wght@400;500&family=Manrope:wght@400;500;600&display=swap">

<style>

:root,:root[data-theme="dark"]{--bg:#09090b;--panel:#17171b;--elev:#111114;--line:#292929;--hot:#d4af37;--crim:#d4af37;--gold2:#f0d98a;--text:#f5f5f5;--muted:#a1a1aa;--ok:#4fb286;--bad:#e5675f;color-scheme:dark;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}

html{scroll-padding-top:env(safe-area-inset-top,0px);background:var(--bg)}

*,*::before,*::after{box-sizing:inherit}

body{margin:0;background:var(--bg);color:var(--text);font:400 15px/1.6 "IBM Plex Sans",system-ui,-apple-system,"Segoe UI",sans-serif}

h1,h2,h3{font-family:"Chakra Petch","Segoe UI",system-ui,sans-serif;font-weight:600;margin:0}

.wrap{max-width:760px;margin:0 auto;padding:20px 16px 40px}

header{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:16px}

h1{font-size:24px}h2{font-size:18px;margin-bottom:8px}h3{font-size:15px;margin-bottom:6px}

.sub,.sm{color:var(--muted);font-size:13px;margin:2px 0 0}

.chip{font-size:12px;border:1px solid var(--hot);color:var(--hot);border-radius:20px;padding:3px 12px;white-space:nowrap}

.chip.ok{border-color:var(--ok);color:var(--ok)}

.subjects{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:16px}

button{font:500 14px "IBM Plex Sans",system-ui,sans-serif;cursor:pointer;color:var(--text);min-height:44px}

button:focus-visible,textarea:focus-visible,input:focus-visible{outline:2px solid var(--hot);outline-offset:2px}

.sb{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:10px 12px;text-align:left}

.sb[aria-pressed="true"]{border-color:var(--hot);box-shadow:0 0 14px rgba(255,45,74,.25)}

.sb small{display:block;color:var(--muted);font-weight:400;font-size:12px}

.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:12px}

.card.hero{border-color:var(--crim)}

ul{margin:0 0 4px;padding-left:20px}

.q{border-top:1px solid var(--line);padding-top:12px;margin-top:12px}

textarea,input[type=text],input[type=date]{width:100%;background:var(--bg);color:var(--text);border:1px solid var(--crim);border-radius:10px;padding:10px;font:400 15px "IBM Plex Sans",system-ui,sans-serif}

textarea{min-height:64px;resize:vertical;margin-top:6px}

.go{background:var(--crim);border:1px solid var(--hot);border-radius:10px;padding:8px 18px}

.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}

.key{color:var(--ok);font-size:14px;margin-top:8px}

.peer{border-left:2px solid var(--crim);padding:2px 0 2px 10px;margin-top:8px;font-size:14px;border-radius:0}

.peer b{font-weight:500;color:var(--hot)}

.bar{height:6px;background:var(--line);border-radius:3px;margin-top:8px}

.bar i{display:block;height:100%;background:var(--hot);border-radius:3px}

#msg{min-height:20px;font-size:13px;color:var(--ok);margin:6px 0 0}

#ans{white-space:pre-wrap;margin-top:10px;font-size:15px}

.no{color:var(--bad);font-size:14px;margin-top:8px}

.nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:12px}

.nav .sb{padding:6px 8px;min-height:40px;font-size:13px;text-align:center}

.kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}

.kpis .card{margin:0;padding:12px}

.big{font:600 24px "Chakra Petch",system-ui,sans-serif}

.go{color:#fff}

:root[data-theme="light"]{--bg:#f6f4ef;--panel:#fff;--elev:#f0ede5;--line:#e2ddd0;--hot:#8a6a1f;--crim:#8a6a1f;--text:#1c1a15;--muted:#6a6556;--ok:#2f7d58;--bad:#b3443c;color-scheme:light}

:root[data-hc="1"]{--muted:#e6c9ce;--line:#8f1428}

:root[data-theme="light"][data-hc="1"]{--muted:#2b1317;--line:#c1122f}

:root[data-big="1"] body{font-size:18px}

:root[data-rm="1"] *{animation:none!important;transition:none!important}

select{background:var(--bg);color:var(--text);border:1px solid var(--crim);border-radius:10px;padding:8px 12px;min-height:44px;font:500 15px "IBM Plex Sans",system-ui,sans-serif}

select:focus-visible{outline:2px solid var(--hot);outline-offset:2px}

:root{--acc:var(--hot);--r:14px;--sh:0 1px 0 rgba(255,255,255,.04) inset,0 10px 30px rgba(0,0,0,.28)}

:root :is(body,button,input,textarea,select){font-family:'Manrope',system-ui,-apple-system,'Segoe UI',sans-serif}

:root :is(h1,h2,.big){font-family:'Newsreader',Georgia,serif;font-weight:500;letter-spacing:-.01em}

body{-webkit-font-smoothing:antialiased}

h1{font-size:26px;line-height:1.2}h2{font-size:21px;margin-bottom:10px}h3{font-size:15px;font-weight:600;font-family:'Manrope',system-ui,sans-serif}

.big{font-size:30px}

.wrap{max-width:880px;padding:0 16px 56px}

.top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:20px 0 16px;margin:0}

.ttl{display:flex;align-items:center;gap:12px}

.card{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--sh);padding:20px;margin-bottom:16px}

.card.hero{border-color:rgba(214,178,94,.32)}

.kpis{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:14px 0}

.kpis .card{background:var(--elev);box-shadow:none;padding:14px}

.chip{border-color:var(--line);color:var(--muted);background:var(--panel)}

.chip.ok{color:var(--ok);border-color:rgba(79,178,134,.4)}

.sb{background:var(--panel);border:1px solid var(--line);border-radius:10px;transition:border-color .15s,background .15s,transform .1s}

.sb:hover{border-color:#3a4356;background:var(--elev)}

.sb:active,.go:active{transform:scale(.97)}

.sb[aria-pressed="true"]{border-color:var(--acc);background:rgba(214,178,94,.09);box-shadow:none}

.go{background:var(--acc);color:#1a1405;border:0;border-radius:10px;font-weight:600;transition:filter .15s,transform .1s}

.go:hover{filter:brightness(1.08)}

:root[data-theme="light"] .go{color:#fff}

textarea,input[type=text],input[type=date],select{border-color:var(--line);border-radius:10px}

textarea:focus,input:focus,select:focus{border-color:var(--acc);box-shadow:0 0 0 3px rgba(214,178,94,.15)}

.q{border-top-color:var(--line)}.peer{border-left-color:var(--line)}

.bar{height:6px;background:var(--elev);border-radius:6px;overflow:hidden}

.bar i{background:var(--acc);border-radius:6px;transform-origin:left;animation:grow .8s cubic-bezier(.2,.8,.2,1) both}

@keyframes grow{from{transform:scaleX(0)}}

@keyframes up{from{opacity:0;transform:translateY(8px)}}

#app.anim>*{animation:up .45s cubic-bezier(.2,.8,.2,1) both}

#app.anim>*:nth-child(2){animation-delay:.06s}#app.anim>*:nth-child(3){animation-delay:.12s}#app.anim>*:nth-child(n+4){animation-delay:.18s}

.subjects{grid-template-columns:repeat(2,minmax(0,1fr))}

.nav:not(#nav){display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}

.nav:not(#nav) .sb{border-radius:999px;padding:6px 14px;min-height:36px;font-size:13px}

.ic{display:inline-flex;flex:none}.ic svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}

#side{position:fixed;inset:0 auto 0 0;width:264px;background:var(--panel);border-right:1px solid var(--line);display:flex;flex-direction:column;padding:20px 14px;z-index:30;transform:translateX(-102%);visibility:hidden;transition:transform .28s cubic-bezier(.2,.8,.2,1),visibility 0s .28s}

#side.open{transform:none;visibility:visible;transition-delay:0s}

#scrim{position:fixed;inset:0;background:rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:opacity .25s;z-index:20}

#scrim.on{opacity:1;pointer-events:auto}

.brand{display:flex;align-items:center;gap:10px;padding:4px 8px 20px;font:500 24px 'Newsreader',Georgia,serif}

.brand svg{width:30px;height:30px}

#nav{display:flex;flex-direction:column;gap:2px;margin:0;flex:1;overflow-y:auto}

#nav .sb{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;border-radius:10px;padding:10px 12px;min-height:42px;text-align:left;color:var(--muted);font-size:14px;font-weight:500;position:relative}

#nav .sb:hover{background:var(--elev);color:var(--text)}

#nav .sb[aria-pressed="true"]{background:rgba(214,178,94,.1);color:var(--text)}

#nav .sb[aria-pressed="true"]::before{content:'';position:absolute;left:-14px;top:9px;bottom:9px;width:3px;border-radius:0 3px 3px 0;background:var(--acc)}

#uc{border-top:1px solid var(--line);padding-top:14px;margin-top:12px;display:flex;gap:10px;align-items:center}

.av{width:38px;height:38px;border-radius:50%;background:var(--elev);border:1px solid var(--line);display:grid;place-items:center;color:var(--acc);flex:none}

#mb{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;background:var(--panel);border:1px solid var(--line);border-radius:10px;color:var(--text);cursor:pointer;transition:background .15s}

#mb:hover{background:var(--elev)}

#mb svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round}

.ill{float:right;width:96px;margin:-2px 0 8px 12px;opacity:.95}.ill svg{width:100%;height:auto;display:block}

.kpis{clear:both}

.chart svg{width:100%;height:auto;display:block}

.chart .gl{stroke:var(--line);stroke-width:1}.chart .gt{fill:var(--muted);font-size:9px}

.chart .ar{fill:var(--acc);opacity:.12}

.chart .ln{fill:none;stroke:var(--acc);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:1000;stroke-dashoffset:1000;animation:dr 1.2s ease forwards}

@keyframes dr{to{stroke-dashoffset:0}}

.chart .pt{fill:var(--bg);stroke:var(--acc);stroke-width:2;cursor:pointer;transition:r .15s}.chart .pt:hover,.chart .pt:focus{r:6.5;outline:none}

#boot{position:fixed;inset:0;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;z-index:100;transition:opacity .5s}

#boot.off{opacity:0;pointer-events:none}

#boot svg{width:48px;height:48px}

#boot .bt{font:500 28px 'Newsreader',Georgia,serif;letter-spacing:.02em}

#boot .bl{width:140px;height:3px;background:var(--line);border-radius:3px;overflow:hidden}

#boot .bl i{display:block;height:100%;width:40%;background:var(--acc);border-radius:3px;animation:ld 1.1s ease-in-out infinite}

@keyframes ld{0%{transform:translateX(-100%)}100%{transform:translateX(350%)}}

@media (min-width:700px){.kpis{grid-template-columns:repeat(4,minmax(0,1fr))}.subjects{grid-template-columns:repeat(4,minmax(0,1fr))}.wrap{padding:0 28px 64px}}

@media (min-width:960px){#side{transform:none;visibility:visible}.main{margin-left:264px}#mb{display:none}#scrim{display:none}}

@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.chart .ln{stroke-dashoffset:0}}

[hidden]{display:none!important}

.card.hero{border-color:rgba(212,175,55,.3)}

.sb[aria-pressed="true"]{background:rgba(212,175,55,.09)}

textarea:focus,input:focus,select:focus{box-shadow:0 0 0 3px rgba(212,175,55,.15)}

#nav .sb[aria-pressed="true"]{background:rgba(212,175,55,.1)}

#side{background:var(--elev)}

.brand span,#boot .bt{color:var(--gold2)}

.kpis .big{color:var(--gold2)}

.top{position:relative}.tr{display:flex;gap:8px;align-items:center}

#bell{position:relative;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;background:var(--panel);border:1px solid var(--line);border-radius:10px;color:var(--text);cursor:pointer;transition:background .15s}

#bell:hover{background:var(--elev)}#bell svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}

#bc{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:var(--acc);color:#1a1405;font-size:11px;font-weight:700;display:grid;place-items:center}

#np{position:absolute;right:0;top:68px;width:min(340px,100%);background:var(--panel);border:1px solid var(--line);border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.5);padding:14px;z-index:15;animation:up .25s ease both}

.g2x{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;margin-bottom:16px}.g2x .card{margin-bottom:0}

@media (min-width:700px){.g2x{grid-template-columns:1fr 1fr}}

#board{display:flex;flex-direction:column;gap:8px;max-height:60vh;overflow-y:auto;margin-top:12px;padding-right:4px}

.bub{max-width:88%;padding:10px 14px;border-radius:14px;white-space:pre-wrap;font-size:14.5px;line-height:1.55}

.bub.me{align-self:flex-end;background:rgba(212,175,55,.14);border:1px solid rgba(212,175,55,.3);border-bottom-right-radius:4px}

.bub.ai{align-self:flex-start;background:var(--elev);border:1px solid var(--line);border-bottom-left-radius:4px}

</style>

</head>

<body>

<div id='boot'><svg viewBox='0 0 32 32' fill='none' aria-hidden='true'><rect x='1.5' y='1.5' width='29' height='29' rx='9' stroke='var(--acc)' stroke-width='1.5'/><path d='M10 9v13h8' stroke='var(--acc)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><circle cx='21' cy='11' r='2.2' fill='var(--acc)'/></svg><div class='bt'>Lumen</div><div class='bl'><i></i></div></div>

<div id='scrim'></div>

<aside id='side' aria-label='Navegação principal'><div class='brand'><svg viewBox='0 0 32 32' fill='none' aria-hidden='true'><rect x='1.5' y='1.5' width='29' height='29' rx='9' stroke='var(--acc)' stroke-width='1.5'/><path d='M10 9v13h8' stroke='var(--acc)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><circle cx='21' cy='11' r='2.2' fill='var(--acc)'/></svg><span>Lumen</span></div><nav id='nav' aria-label='Menu'></nav><div id='uc'></div></aside>

<div class='main'>

<main class="wrap">

  <header class='top'>

    <div class='ttl'><button type='button' id='mb' aria-label='Abrir menu' aria-expanded='false'><svg viewBox='0 0 24 24' aria-hidden='true'><path d='M4 7h16M4 12h16M4 17h16'/></svg></button><div><h1 id='pt1'>Início</h1><p class='sub' id='pt2'></p></div></div>

    <div class='tr'><button type='button' id='bell' aria-label='Notificações' aria-expanded='false'><svg viewBox='0 0 24 24' aria-hidden='true'><path d='M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7'/><path d='M10 20a2 2 0 0 0 4 0'/></svg><span id='bc' hidden></span></button><span class="chip" id="chip">Modo individual</span></div><div id='np' hidden></div>

  </header>

  <div class="card" id="progCard"><div class="sm" id="prog"></div><div class="bar"><i id="pb" style="width:0%"></i></div></div>

  <div class="card" id="gradeCard"><div class="row"><label for="grade" style="font-weight:500">Série</label><select id="grade" aria-label="Série"><option value="1">1º ano</option><option value="2">2º ano</option><option value="3">3º ano</option><option value="4">4º ano</option><option value="5">5º ano</option><option value="6">6º ano</option><option value="7">7º ano</option><option value="8">8º ano</option><option value="9">9º ano</option></select></div><p class="sm">As respostas do quadro de perguntas se adaptam à série escolhida.</p></div>

  <div class="subjects" id="subs" role="group" aria-label="Matérias"></div>

  <div id="app"></div>

</main></div>

<script>

(function(){

var S=[

{id:"math",n:"Matemática",d:"Álgebra e geometria",p:["Resolva equações do 1º grau fazendo a mesma operação nos dois lados.","A área de um círculo é π vezes o raio ao quadrado."],q:[["Resolva 3x + 7 = 22.","x = 5"],["Qual é a área de um círculo de raio 4? Deixe o π na resposta.","16π, cerca de 50,3"],["Quanto é 15% de 200?","30"],["Qual é o valor de 2³ + 4²?","24"],["Qual é o perímetro de um quadrado de lado 6?","24"]]},

{id:"phys",n:"Física",d:"Movimento e força",p:["Velocidade é a distância dividida pelo tempo.","Força é massa vezes aceleração."],q:[["Um carro percorre 150 km em 2 horas. Qual é a velocidade média?","75 km/h"],["Que força acelera uma massa de 5 kg a 3 m/s²?","15 N"],["Qual é a unidade de força no Sistema Internacional?","Newton (N)"],["Quanto tempo leva um objeto a 20 m/s para percorrer 100 m?","5 s"],["Qual é o valor aproximado da aceleração da gravidade na Terra?","9,8 m/s²"]]},

{id:"chem",n:"Química",d:"Átomos e reações",p:["Átomos de um mesmo elemento têm o mesmo número de prótons.","Ácidos têm pH menor que 7."],q:[["Qual é o pH de uma solução neutra?","7"],["Qual é a fórmula química da água?","H2O"],["Qual é o símbolo químico do sódio?","Na"],["Quantos elétrons tem um átomo neutro de carbono (Z = 6)?","6"],["Qual gás as plantas absorvem na fotossíntese?","Gás carbônico (CO₂)"]]},

{id:"bio",n:"Biologia",d:"Células e genes",p:["A fotossíntese transforma luz, gás carbônico e água em glicose e oxigênio.","O DNA guarda as instruções genéticas."],q:[["Qual organela realiza a fotossíntese?","Cloroplasto"],["Cite as quatro bases do DNA.","Adenina, timina, citosina e guanina"],["Qual é a unidade básica da vida?","A célula"],["Qual organela produz a maior parte da energia da célula?","Mitocôndria"],["Como se chama o processo em que uma célula se divide em duas células-filhas idênticas?","Mitose"]]},

{id:"hist",n:"História",d:"Fatos e épocas",p:["A Revolução Industrial começou na Inglaterra no fim dos anos 1700.","A Segunda Guerra Mundial terminou em 1945."],q:[["Onde começou a Revolução Industrial?","Inglaterra (Grã-Bretanha)"],["Em que ano terminou a Segunda Guerra Mundial?","1945"],["Em que ano o Brasil proclamou a independência?","1822"],["Quem proclamou a independência do Brasil?","Dom Pedro I"],["Em que ano foi proclamada a República no Brasil?","1889"]]},

{id:"geo",n:"Geografia",d:"Mapas e lugares",p:["A Terra tem seis ou sete continentes, conforme o modelo adotado.","A latitude mede a posição ao norte ou ao sul do Equador."],q:[["Qual é o maior continente em área?","Ásia"],["Como se chama a linha de latitude 0°?","Equador"],["Qual é o maior país da América do Sul?","Brasil"],["Qual é o maior oceano do planeta?","Oceano Pacífico"],["Qual é a capital do Brasil?","Brasília"]]},

{id:"eng",n:"Português",d:"Gramática e redação",p:["O substantivo dá nome a pessoas, lugares e coisas.","A tese apresenta o argumento principal de uma redação."],q:[["Identifique o verbo: O cachorro perseguiu a bola.","perseguiu"],["Qual é a função da tese em uma redação?","Apresentar o argumento principal do texto"],["Qual é a classe gramatical da palavra rapidamente?","Advérbio"],["Qual é o plural de cidadão?","cidadãos"],["Qual figura de linguagem aparece em: Ela é um anjo?","Metáfora"]]},

{id:"cs",n:"Computação",d:"Código e lógica",p:["Um algoritmo é um passo a passo para resolver um problema.","O sistema binário usa apenas 0 e 1."],q:[["Converta o binário 101 para decimal.","5"],["O que faz um laço de repetição?","Repete um bloco de código até a condição mudar"],["Qual é o resultado de 10 % 3 na maioria das linguagens?","1"],["Como se chama um conjunto ordenado de itens guardado sob um único nome?","Lista (array)"],["O que significa a sigla CPU?","Unidade central de processamento"]]}

];

var X={

math:[["Quanto é 7 × 8?","56"],["Quanto é 144 ÷ 12?","12"],["Quanto é 3/4 + 1/4?","1"],["Qual é o MMC de 4 e 6?","12"],["Qual é o MDC de 12 e 18?","6"],["Quanto é 25% de 80?","20"],["Quanto é (−5) + 8?","3"],["Qual é a raiz quadrada de 81?","9"],["Quanto é 2⁵?","32"],["Quanto soma os ângulos internos de um triângulo?","180°"],["Qual é a área de um retângulo de 5 cm por 3 cm?","15 cm²"],["Resolva 2x − 4 = 10.","x = 7"],["Quais são os números primos entre 10 e 14?","11 e 13"],["Escreva 0,5 como fração.","1/2"],["Quanto é 10² − 6²?","64"],["Qual é o volume de um cubo de aresta 3?","27"],["Qual é a média de 4, 6 e 8?","6"],["Um triângulo retângulo tem catetos 3 e 4. Qual é a hipotenusa?","5"],["Resolva x² = 49.","x = 7 ou x = −7"],["Quantos graus tem um ângulo reto?","90°"]],

phys:[["Qual é a unidade de energia no SI?","Joule (J)"],["Qual é a unidade de potência no SI?","Watt (W)"],["Qual é a velocidade aproximada da luz no vácuo?","300.000 km/s"],["Qual é a fórmula da energia cinética?","m·v²/2"],["Como se calcula a densidade?","Massa ÷ volume"],["Qual lei de Newton trata de ação e reação?","3ª lei"],["Em que unidade se mede  tire todos os bugs do meu projeto

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://central-educa-lumen.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6a3dc7f7-b21d-4340-876d-d4ce2fda7bf9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
