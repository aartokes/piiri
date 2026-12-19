'use strict';
function makeFrac(num,den){
  const strip=s=>{
    s=s.trim();
    if(!s.startsWith('(')||!s.endsWith(')')||/[²³]$/.test(s))return s;
    let d=0;
    for(let i=0;i<s.length-1;i++){if(s[i]==='(')d++;else if(s[i]===')')d--;if(d===0)return s;}
    return s.slice(1,-1).trim();
  };
  return `<span class="frac"><span class="frac-num">${strip(num)}</span><span class="frac-sep">/</span><span class="frac-den">${strip(den)}</span></span>`;
}
const MATH_ATOM='(?:[A-Za-z0-9_Α-Ωα-ωΔΣΦφωτμŨĨÛÎ\\u0302₀₁₂₃₄₅₆₇₈₉ₖₘₑ₊₋⁰¹²³⁴⁵⁶⁷⁸⁹∠°*|]+(?:[.,]\\d+[°%]?)*|\\([^()]+\\)[²³]?)';
const MATH_UNIT='(?:V|A|Ω|C|s|W|J|Hz|mH|µF|kΩ|mA)(?![A-Za-zÄÖÅäöå])';
const MATH_NUM='(?:' + MATH_ATOM + '(?:\\s+[RULICZQ]_[A-Za-z0-9Δ]+|\\s+' + MATH_UNIT + ')?)';
const MATH_DEN='(?:√\\([^()]+\\)|√\\d+|' + MATH_ATOM + '(?:\\s+' + MATH_UNIT + ')?)';
const MATH_FRAC_RE=new RegExp('(' + MATH_NUM + ')\\s*\\/\\s*(' + MATH_DEN + ')','g');
function formatSimpleFracs(str){return str.replace(MATH_FRAC_RE,(_,a,b)=>makeFrac(a,b));}
function formatMath(str){
  let s=String(str??'');
  if(!/[\/½_]/.test(s))return s;
  const ph=[];
  s=s.replace(/<[^>]+>|\b(?:sisään\/ulos|nousu\/lasku|Thévenin\/Norton|ensiö\/toisio|KCL\/KVL|energian\/potentiaalin|rad\/s|dB\/dekadi|dB\/oktaavi|J\/s|J\/C)\b/g,m=>{ph.push(m);return `\uE000${ph.length-1}\uE001`;});
  s=s.replace(/½/g,()=>makeFrac('1','2'));
  s=s.replace(/\(([^()]*\/[^()]*)\)\s*\/\s*\(([^()]+)\)/g,(_,a,b)=>makeFrac(formatSimpleFracs(a),formatSimpleFracs(b)));
  s=formatSimpleFracs(s);
  s=s.replace(/([A-Za-zΑ-Ωα-ωφω])_([A-Za-z0-9Α-Ωα-ωΔφ+-]+)/g,'$1<sub>$2</sub>');
  s=s.replace(/\uE000(\d+)\uE001/g,(_,i)=>ph[Number(i)]);
  return s;
}
function foundationFor(l){return window.PIIRI_FOUNDATIONS?.[l.id];}
function showFoundation(l,s){return s.stage===0&&!s.foundationReady&&!!foundationFor(l);}
function foundationDiagram(l,s){
  const p=defaults(l.id),m=metrics(l.id,p);
  if(LABS[l.id])return LABS[l.id].draw(p,m);
  return diagram(l.id,p,m).replace(/<circle\b[^>]*class="dot[^\"]*"[^>]*>.*?<\/circle>/gs,'');
}
function lessonStart(l,s){
  const a=foundationFor(l),q=a.check,answer=s.foundationAnswer,answered=answer!==null;
  return `<article class="foundation-card"><span class="small-label">Ensin käsite · Tutki 1/2</span><h2>${esc(a.title)}</h2><p class="foundation-definition">${esc(a.definition)}</p><p class="foundation-why"><strong>Mihin tätä tarvitaan?</strong> ${esc(a.why)}</p><h3>Sanat tutuksi</h3><dl class="foundation-terms">${a.terms.map(t=>`<div><dt>${formatMath(esc(t.term))}</dt><dd>${formatMath(esc(t.text))}</dd></div>`).join('')}</dl><figure class="foundation-figure"><div class="diagram-wrap">${foundationDiagram(l,s)}</div><figcaption><strong>Näin luet piirikuvaa.</strong> ${formatMath(esc(a.read))}</figcaption></figure></article><section class="concept-card" aria-labelledby="concept-question"><span class="small-label">Pieni ajatuskoe</span><h2 id="concept-question" tabindex="-1">${esc(q.question)}</h2><div class="concept-options" role="group" aria-labelledby="concept-question">${q.options.map((o,i)=>`<button type="button" class="prediction ${answer===i?'selected':''}" id="concept-${i}" data-concept="${i}" aria-pressed="${answer===i}">${esc(o)}</button>`).join('')}</div><div id="concept-feedback" aria-live="polite">${answered?`<div class="concept-feedback ${answer===q.correct?'correct':'learn'}"><strong>${answer===q.correct?'Juuri näin.':'Katsotaan yhdessä.'}</strong><p>${formatMath(esc(q.explanation))}</p></div>`:'<p class="concept-help">Kokeile ajatustasi. Saat heti selityksen, ja voit muuttaa vastaustasi.</p>'}</div></section><div class="lesson-footer"><span class="footer-caption">Seuraavaksi kokeilet tätä itse piirissä.</span><button type="button" class="primary" id="begin-experiment">Jatka piirikokeiluun</button></div>`;
}
function foundationReference(l){return `<aside class="aside foundation-aside" aria-label="Oppimisen tuki"><div class="reference"><h3>Tämän tunnin jälkeen</h3><ul class="objectives">${l.objectives.map(o=>`<li><span class="objective-icon" aria-hidden="true">◇</span>${o}</li>`).join('')}</ul><p>Kaavat tulevat piirikokeilun yhteydessä. Aloita käsitteen merkityksestä.</p></div></aside>`;}
function chooseConcept(index){const s=currentSession(),q=foundationFor(currentLesson())?.check;if(!showFoundation(currentLesson(),s)||!Number.isInteger(index)||index<0||index>=q.options.length)return;s.foundationAnswer=index;render('concept-'+index);}
function beginExperiment(){currentSession().foundationReady=true;render('experiment-heading');}
function returnToFoundation(){currentSession().foundationReady=false;render('lesson-heading');}

window.PIIRI_REQUIRES = {
  current: [],
  ohm: ['current'],
  series: ['ohm'],
  parallel: ['ohm'],
  kirchhoff: ['series', 'parallel'],
  power: ['ohm'],
  sources: ['ohm', 'kirchhoff'],
  divider: ['series', 'parallel'],
  delta: ['series', 'parallel'],
  nodal: ['kirchhoff', 'sources'],
  mesh: ['kirchhoff', 'series'],
  superposition: ['sources', 'kirchhoff'],
  thevenin: ['sources', 'divider'],
  capacitor: ['ohm', 'power'],
  inductor: ['ohm', 'capacitor'],
  phasors: ['current', 'ohm'],
  impedance: ['phasors', 'capacitor', 'inductor'],
  filters: ['divider', 'impedance'],
  resonance: ['impedance'],
  acpower: ['power', 'impedance'],
  matching: ['thevenin', 'acpower'],
  transformer: ['inductor', 'acpower'],
  opamp: ['kirchhoff', 'divider', 'nodal'],
  threephase: ['phasors', 'delta', 'acpower']
};

window.PIIRI_FADING = {
  current: { title: 'Täydennä itse: varauksesta virraksi', setup: 'Johtimen poikkileikkauksen läpi kulkee ΔQ = 15 C varausta ajassa Δt = 5 s.', stepPrompt: 'Laske virta I = ΔQ / Δt:', answer: 3, unit: 'A', hint: 'Jaa varaus 15 C ajalla 5 s.', summary: 'I = 15 C / 5 s = 3 A. Jokaisessa sekunnissa kulkee 3 coulombia varausta.' },
  ohm: { title: 'Täydennä itse: jännitteen ratkaisu', setup: 'Vastuksen resistanssi on R = 50 Ω ja sen läpi kulkee virta I = 0,40 A.', stepPrompt: 'Laske vastuksen jännite U = R · I:', answer: 20, unit: 'V', hint: 'Kerro resistanssi 50 Ω virralla 0,40 A.', summary: 'U = 50 Ω · 0,40 A = 20 V.' },
  series: { title: 'Täydennä itse: sarjapiirin virta', setup: '18 V lähteeseen on kytketty sarjaan R₁ = 20 Ω ja R₂ = 40 Ω, joten Rₑq = 60 Ω.', stepPrompt: 'Laske sarjapiirin yhteinen virta I = U / Rₑq:', answer: 0.3, unit: 'A', hint: 'Jaa lähdejännite 18 V korvaavalla resistanssilla 60 Ω.', summary: 'I = 18 V / 60 Ω = 0,30 A. Sama 0,30 A kulkee molempien vastusten läpi.' },
  parallel: { title: 'Täydennä itse: rinnankytkennän korvaava vastus', setup: 'Rinnan on kytketty R₁ = 30 Ω ja R₂ = 60 Ω vastukset.', stepPrompt: 'Laske korvaava resistanssi Rₑq = (R₁ · R₂) / (R₁ + R₂):', answer: 20, unit: 'Ω', hint: 'Laske (30 · 60) / (30 + 60) = 1800 / 90.', summary: 'Rₑq = 1800 / 90 = 20 Ω, joka on pienempi kuin kumpikaan yksittäinen vastus.' },
  kirchhoff: { title: 'Täydennä itse: solmun virtatasapaino', setup: 'Solmuun saapuu I = 1,20 A ja haarasta 1 poistuu I₁ = 0,75 A.', stepPrompt: 'Laske haarasta 2 poistuva virta I₂ = I − I₁:', answer: 0.45, unit: 'A', hint: 'Vähennä 1,20 A − 0,75 A.', summary: 'I₂ = 1,20 A − 0,75 A = 0,45 A. Solmun virtojen summa säilyy.' },
  power: { title: 'Täydennä itse: vastuksen teho', setup: 'Vastuksen R = 10 Ω läpi kulkee virta I = 2 A (jännite U = 20 V).', stepPrompt: 'Laske vastuksen vastaanottama teho P = R · I²:', answer: 40, unit: 'W', hint: 'Laske 10 Ω · (2 A)² = 10 · 4.', summary: 'P = 10 · 2² = 40 W (tai U · I = 20 V · 2 A = 40 W).' },
  sources: { title: 'Täydennä itse: lähdemuunnos', setup: 'Epäideaalisen jännitelähteen V_s = 15 V sarjavastus on R_s = 5 Ω.', stepPrompt: 'Laske vastaavan Norton-virtalähteen virta I_s = V_s / R_s:', answer: 3, unit: 'A', hint: 'Jaa 15 V sisäisellä vastuksella 5 Ω.', summary: 'I_s = 15 V / 5 Ω = 3 A rinnan 5 Ω vastuksen kanssa.' },
  divider: { title: 'Täydennä itse: jännitejakaja', setup: 'Sarjajakajassa U = 20 V, R₁ = 10 kΩ ja R₂ = 30 kΩ.', stepPrompt: 'Laske R₂:n jännite U₂ = U · R₂ / (R₁ + R₂):', answer: 15, unit: 'V', hint: 'Laske 20 V · 30 / (10 + 30).', summary: 'U₂ = 20 · (30/40) = 15 V, ja R₁:n yli jää 5 V.' },
  delta: { title: 'Täydennä itse: kolmiosta tähteen', setup: 'Tasasuuressa kolmiossa jokainen vastus on R_Δ = 45 Ω.', stepPrompt: 'Laske vastaavan tähtikytkennän haaravastus R_Y = R_Δ / 3:', answer: 15, unit: 'Ω', hint: 'Jaa kolmiovastus 45 Ω luvulla 3.', summary: 'R_Y = 45 Ω / 3 = 15 Ω.' },
  nodal: { title: 'Täydennä itse: solmujännite KCL:llä', setup: 'Solmuun syötetään 6 mA, ja solmusta maahan on kaksi 2 kΩ vastusta rinnan (Rₑq = 1 kΩ).', stepPrompt: 'Laske solmujännite v = I_s · Rₑq:', answer: 6, unit: 'V', hint: 'Kerro 6 mA rinnankytkennän resistanssilla 1 kΩ.', summary: 'v = 6 mA · 1 kΩ = 6 V.' },
  mesh: { title: 'Täydennä itse: yhteisen haaran virta', setup: 'Jaetussa keskiharassa silmukkavirta i₁ = 3,5 A kulkee alas ja i₂ = 1,5 A kulkee ylös.', stepPrompt: 'Laske keskiharassa alaspäin kulkeva todellinen virta i = i₁ − i₂:', answer: 2, unit: 'A', hint: 'Vähennä vastakkaissuuntaiset silmukkavirrat: 3,5 A − 1,5 A.', summary: 'i = 3,5 A − 1,5 A = 2,0 A alaspäin.' },
  superposition: { title: 'Täydennä itse: osavirtojen yhdistäminen', setup: 'Lähde 1 tuottaa vastukseen virran I₁ = +2,5 A ja lähde 2 vastakkaissuuntaisen virran I₂ = −1,0 A.', stepPrompt: 'Laske kokonaisvirta I = I₁ + I₂:', answer: 1.5, unit: 'A', hint: 'Laske etumerkillinen summa 2,5 + (−1,0).', summary: 'I = 2,5 A − 1,0 A = 1,5 A. Vasta tästä kokonaisvirrasta lasketaan teho.' },
  thevenin: { title: 'Täydennä itse: kuormavirta Thévenin-mallilla', setup: 'Verkon Thévenin-malli on V_Th = 16 V ja R_Th = 3 Ω. Napoihin kytketään kuorma R_L = 5 Ω.', stepPrompt: 'Laske kuormavirta I_L = V_Th / (R_Th + R_L):', answer: 2, unit: 'A', hint: 'Jaa 16 V kokonaisresistanssilla (3 + 5) Ω.', summary: 'I_L = 16 V / 8 Ω = 2 A ja kuormajännite on U_L = 2 A · 5 Ω = 10 V.' },
  capacitor: { title: 'Täydennä itse: RC-aikavakio', setup: 'RC-piirissä vastus on R = 4 kΩ ja kondensaattori C = 5 µF.', stepPrompt: 'Laske aikavakio τ = R · C millisekunteina (kΩ · µF = ms):', answer: 20, unit: 'ms', hint: 'Kerro 4 kΩ · 5 µF.', summary: 'τ = 4 · 5 = 20 ms.' },
  inductor: { title: 'Täydennä itse: kelan magneettienergia', setup: 'Kelan induktanssi on L = 10 mH ja sen läpi kulkee virta I = 4 A.', stepPrompt: 'Laske varastoitunut energia W_L = ½ · L · I² millijouleina:', answer: 80, unit: 'mJ', hint: 'Laske 0,5 · 10 mH · (4 A)².', summary: 'W_L = 0,5 · 10 · 16 = 80 mJ.' },
  phasors: { title: 'Täydennä itse: osoittimen itseisarvo', setup: 'Jänniteosoitin suorakulmaisessa muodossa on U = 6 + j8 V.', stepPrompt: 'Laske osoittimen itseisarvo |U| = √(6² + 8²):', answer: 10, unit: 'V', hint: 'Laske √(36 + 64) = √100.', summary: '|U| = 10 V ja vaihekulma φ = arctan(8/6) ≈ 53,1°.' },
  impedance: { title: 'Täydennä itse: sarja-RL-impedanssi', setup: 'Sarjassa on vastus R = 6 Ω ja kela, jonka reaktanssi on X_L = 8 Ω, joten Z = 6 + j8 Ω.', stepPrompt: 'Laske impedanssin itseisarvo |Z| = √(R² + X_L²):', answer: 10, unit: 'Ω', hint: 'Laske √(6² + 8²).', summary: '|Z| = 10 Ω. Kun U = 20 V, virran itseisarvo on I = 20 V / 10 Ω = 2 A.' },
  filters: { title: 'Täydennä itse: jännite rajataajuudella', setup: 'RC-alipäästösuodattimen tulojännite on U_in = 14,14 V RMS, ja taajuus on rajataajuudella f = f_c.', stepPrompt: 'Laske ulostulojännite U_out = U_in / √2 (pyöristä kokonaislukuun):', answer: 10, unit: 'V', hint: 'Jaa 14,14 luvulla √2 ≈ 1,414.', summary: 'U_out ≈ 10 V RMS, mikä vastaa −3 dB vaimennusta (puolikasta tehoa).' },
  resonance: { title: 'Täydennä itse: virta sarjaresonanssissa', setup: 'Sarja-RLC-piirissä U = 15 V, R = 5 Ω, X_L = 25 Ω ja X_C = 25 Ω (resonanssi).', stepPrompt: 'Laske piirin virta I resonanssissa:', answer: 3, unit: 'A', hint: 'Resonanssissa X_L − X_C = 0, joten Z = R = 5 Ω ja I = U / R.', summary: 'I = 15 V / 5 Ω = 3 A. Reaktanssit kumoavat toisensa kokonaan.' },
  acpower: { title: 'Täydennä itse: tehokolmio', setup: 'Kuorman pätöteho on P = 600 W ja loisteho Q = 800 var.', stepPrompt: 'Laske näennäisteho S = √(P² + Q²):', answer: 1000, unit: 'VA', hint: 'Laske √(600² + 800²).', summary: 'S = 1000 VA = 1 kVA ja tehokerroin on cosφ = P/S = 600/1000 = 0,60.' },
  matching: { title: 'Täydennä itse: suurin kuormateho', setup: 'Lähteen Thévenin-jännite on V_Th = 12 V ja sisäinen vastus R_Th = 9 Ω.', stepPrompt: 'Laske sovitetun kuorman (R_L = 9 Ω) maksimiteho P_max = V_Th² / (4 · R_Th):', answer: 4, unit: 'W', hint: 'Laske 12² / (4 · 9) = 144 / 36.', summary: 'P_max = 144 / 36 = 4 W.' },
  transformer: { title: 'Täydennä itse: impedanssin muuntuminen', setup: 'Ideaalisen muuntajan kierrossuhde on n = N₁/N₂ = 3 ja toisiossa on kuorma R_L = 8 Ω.', stepPrompt: 'Laske ensiöstä nähty resistanssi R_in = n² · R_L:', answer: 72, unit: 'Ω', hint: 'Kerro 3² · 8 Ω = 9 · 8 Ω.', summary: 'R_in = 9 · 8 Ω = 72 Ω. Impedanssi skaalautuu aina muuntosuhteen neliöllä.' },
  opamp: { title: 'Täydennä itse: ei-invertoiva vahvistin', setup: 'Ei-invertoivassa vahvistimessa R_f = 30 kΩ, R_g = 10 kΩ ja tulojännite v_in = 2 V.', stepPrompt: 'Laske lähtöjännite v_out = (1 + R_f/R_g) · v_in:', answer: 8, unit: 'V', hint: 'Vahvistus on 1 + 30/10 = 4. Kerro sillä tulojännite 2 V.', summary: 'v_out = (1 + 3) · 2 V = 8 V (syöttörajojen ±15 V sisällä).' },
  threephase: { title: 'Täydennä itse: tähtikuorman vaihevirta', setup: 'Symmetrisessä 400 V kolmivaiheverkossa tähtikytketyn kuorman vaihejännite on U_φ ≈ 230 V ja vaihevastus R = 23 Ω.', stepPrompt: 'Laske vaihevirta I_φ = U_φ / R:', answer: 10, unit: 'A', hint: 'Jaa vaihejännite 230 V vaihevastuksella 23 Ω.', summary: 'I_φ = 230 V / 23 Ω = 10 A, ja tähtikytkennässä myös johtovirta on I_L = 10 A.' }
};

window.PIIRI_STEPS = {
  current: ['1. Tunnista kysytty suure: virta I = ΔQ/Δt, varaus ΔQ = I·Δt vai jännite U = ΔW/ΔQ.', '2. Tarkista onko virtareitti suljettu: avoimessa haarassa tasavirta on 0 A, mutta lähdejännite säilyy.', '3. Sijoita perusyksiköt (C, s, J) ja tarkista tuloksen suuruusluokka.'],
  ohm: ['1. Kirjoita tunnetut arvot ja muunna etuliitteet perusyksiköihin (mA → A, kΩ → Ω).', '2. Valitse Ohmin lain muoto: I = U/R, U = R·I tai R = U/I.', '3. Tarkista onko tuloksen suunta järkevä: suurempi R pienentää virtaa vakiojännitteellä.'],
  series: ['1. Varmista että vastusten välissä ei ole haaraa, jolloin niissä kulkee sama virta I.', '2. Laske korvaava resistanssi Rₑq = R₁ + R₂ + … ja yhteinen virta I = U / Rₑq.', '3. Laske yksittäisen vastuksen jännite Uₖ = Rₖ · I ja tarkista että ΣUₖ = U.'],
  parallel: ['1. Tunnista samat kaksi solmua: rinnakkaisilla haaroilla on sama jännite U.', '2. Laske haaravirrat Iₖ = U / Rₖ tai korvaava resistanssi Rₑq = (R₁R₂)/(R₁ + R₂).', '3. Varmista että Rₑq on pienempi kuin pieninkin yksittäinen haaravastus.'],
  kirchhoff: ['1. Päätä tarkasteletko solmua (KCL: ΣI_sisään = ΣI_ulos) vai suljettua silmukkaa (KVL: ΣU = 0).', '2. Merkitse viitesuunnat ja noudata etumerkkejä johdonmukaisesti koko yhtälössä.', '3. Ratkaise tuntematon ja tulkitse mahdollinen miinusmerkki vastakkaiseksi suunnaksi.'],
  power: ['1. Valitse tunnettuihin suureisiin sopiva tehokaava: P = U·I, P = U²/R tai P = R·I².', '2. Jos kysytään energiaa W = P·t, muunna aika sekunneiksi (1 min = 60 s).', '3. Huomaa neliöllinen riippuvuus: jännitteen tai virran kaksinkertaistuminen nelinkertaistaa vastuksen tehon.'],
  sources: ['1. Erota riippumaton lähde (vakio U tai I) ja ohjattu lähde (arvo riippuu ohjaussuureesta uₓ tai iₓ).', '2. Lähdemuunnoksessa V_s = I_s · R ja sisäinen vastus R pysyy samansuuruisena (sarja ↔ rinnan).', '3. Muunna yksiköt huolellisesti: mS · V = mA ja mA · kΩ = V.'],
  divider: ['1. Tarkista onko kyseessä sarjajakaja (jännitejako) vai rinnakkaisjakaja (virranjako).', '2. Jännitejaossa osoittajassa on oma vastus Rₖ; kahden vastuksen virranjaossa vastakkainen vastus!', '3. Jos jännitejakajassa on kuorma R_L, korvaa alavastus ensin rinnankytkennällä R₂∥R_L.'],
  delta: ['1. Tarkista ovatko vastukset tasasuuret (R_Δ = 3R_Y) vai erisuuret.', '2. Muunnoksessa Δ → Y osoittajassa on solmuun liittyvien kahden kolmiovastuksen tulo ja nimittäjässä kaikkien kolmen summa.', '3. Kun yksi napa on avoin, tähtikytkennässä kaksi muuta haaraa ovat suoraan sarjassa.'],
  nodal: ['1. Valitse vertailusolmu (0 V maa) ja nimeä tuntemattomat solmujännitteet v₁, v₂, …', '2. Kirjoita KCL: solmusta vastusten kautta poistuvien virtojen summa (v − v_naapuri)/R = solmuun tulevat lähdevirrat.', '3. Jos kahden tuntemattoman solmun välillä on jännitelähde, muodosta supersolmu ja pakkoehto v₊ − v₋ = U.'],
  mesh: ['1. Määrittele myötäpäiväiset silmukkavirrat i₁, i₂ ja katso mitkä vastukset kuuluvat mihinkin silmukkaan.', '2. Jaetussa haarassa todellinen virta on silmukkavirtojen erotus i₁ − i₂.', '3. Ratkaise yhtälöryhmä sijoittamalla tai determinantilla ja tarkista KVL molemmissa silmukoissa.'],
  superposition: ['1. Pidä vain yksi riippumaton lähde kerrallaan päällä: nollaa muut jännitelähteet oikosuluiksi ja virtalähteet avoimiksi haaroiksi.', '2. Pidä ohjatut lähteet mukana jokaisessa osapiirissä ja laske osavirrat tai -jännitteet etumerkkeineen.', '3. Laske kokonaisvirta I = I₁ + I₂ ja vasta lopuksi teho P = R·I².'],
  thevenin: ['1. Irrota kuorma ja laske avoimen napaparin jännite V_Th = V_oc.', '2. Nollaa riippumattomat lähteet ja laske napojen välinen resistanssi R_Th (tai käytä R_Th = V_oc / I_sc).', '3. Kytke kuorma R_L sarjaan V_Th:n ja R_Th:n kanssa ja laske I_L = V_Th / (R_Th + R_L).'],
  capacitor: ['1. DC-vakiotilassa (vakiojännite) kondensaattorin virta on i = C du/dt = 0 A (avoin piiri).', '2. Aikavakio on τ = R·C ja varastoitunut energia W_C = ½·C·U².', '3. Muista että kondensaattorin jännite u_C(t) on jatkuva kytkentähetkellä.'],
  inductor: ['1. DC-vakiotilassa (vakiovirta) kelan jännite on u = L di/dt = 0 V (oikosulku).', '2. RL-piirin aikavakio on τ = L / R ja varastoitunut energia W_L = ½·L·I².', '3. Muista että kelan virta i_L(t) on jatkuva kytkentähetkellä.'],
  phasors: ['1. Muunna suora- ja napamuodon välillä: |U| = √(Re² + Im²) ja φ = arctan(Im/Re).', '2. Muista huippu- ja tehollisarvon suhde siniaallolle: û = √2 · U_RMS ja ω = 2πf.', '3. Kompleksikonjugaatti vaihtaa vain imaginaariosan etumerkin: (a + jb)* = a − jb.'],
  impedance: ['1. Laske reaktanssit X_L = ωL (+jX_L) ja X_C = 1/(ωC) (−jX_C) sekä kokonaisreaktanssi X = X_L − X_C.', '2. Impedanssin itseisarvo on |Z| = √(R² + X²) ja virran RMS-arvo |I| = |U| / |Z|.', '3. Päättele vaihe: induktiivisessa piirissä (X > 0) virta laahaa jännitteestä, kapasitiivisessa (X < 0) virta edistää.'],
  filters: ['1. Laske rajataajuus f_c = 1/(2πRC) perusyksiköissä (Ω ja F).', '2. Matalilla taajuuksilla kondensaattori on avoin (jännite C:n yli → alipäästö); korkeilla taajuuksilla oikosulku (jännite R:n yli → ylipäästö).', '3. Rajataajuudella |H| = 1/√2 ≈ 0,707 (−3 dB) ja vaihe on ±45°.'],
  resonance: ['1. Resonanssissa X_L = X_C, jolloin kulmataajuus on ω₀ = 1/√(LC) ja f₀ = ω₀/(2π).', '2. Sarja-RLC-resonanssissa reaktanssit kumoavat toisensa: Z = R ja virta on maksimissaan I = U/R.', '3. Huomaa että kelan ja kondensaattorin jännitteet voivat resonanssissa olla lähdejännitettä suurempia (Q · U).'],
  acpower: ['1. Erota pätöteho P = UI cosφ (W), loisteho Q = UI sinφ (var) ja näennäisteho S = UI = √(P² + Q²) (VA).', '2. Tehokerroin on cosφ = P / S.', '3. Kompensointikondensaattori tuottaa negatiivisen loistehon Q_C = −Q_kuorma, mikä pienentää lähdevirtaa P:n pysyessä ennallaan.'],
  matching: ['1. DC-piirissä maksimiteho saadaan valinnalla R_L = R_Th, jolloin P_max = V_Th² / (4R_Th).', '2. AC-piirissä täysi konjugaattisovitus on Z_L = Z_Th* = R_Th − jX_Th, joka kumoaa reaktanssin.', '3. Jos kuorma on pelkkä vastus (X_L = 0 lukittu), optimi on R_L = |Z_Th|.'],
  transformer: ['1. Merkitse kierrossuhde n = N₁/N₂: jännitteille U₁/U₂ = n ja virroille I₁/I₂ = 1/n.', '2. Ensiöön heijastuva impedanssi skaalautuu neliöllisesti: Z_in = n² · Z_L.', '3. Ideaalinen muuntaja toimii vain vaihtosuureilla ja säilyttää tehon P₁ = P₂.'],
  opamp: ['1. Tarkista ensin toimiiko vahvistin lineaarisella alueella (|v_out| < U_sat, esim. 15 V).', '2. Käytä virtuaalista oikosulkua v₊ = v₋ ja tulovirtojen nollaehtoa i₊ = i₋ = 0.', '3. Invertoivalle vahvistimelle A_v = −R_f/R_in ja ei-invertoivalle A_v = 1 + R_f/R_g.'],
  threephase: ['1. Tarkista onko kuorma tähti- (Y) vai kolmiokytkennässä (Δ).', '2. Tähdessä U_L = √3·U_φ ja I_L = I_φ (sekä symmetrisen kuorman I_N = 0 A); kolmiossa U_φ = U_L ja I_L = √3·I_φ.', '3. Kokonaispätöteho on molemmissa P = √3 · U_L · I_L · cosφ = 3 · U_φ · I_φ · cosφ.']
};

window.PIIRI_GLOSSARY = [
  { term: 'Sähkövirta (I)', en: 'Electric current', unit: 'A (ampeeri)', lesson: 'current', text: 'Poikkileikkauksen läpi aikayksikössä kulkeva sähkövaraus: I = ΔQ/Δt.' },
  { term: 'Jännite (U, v)', en: 'Voltage / Potential difference', unit: 'V (voltti)', lesson: 'current', text: 'Kahden pisteen välinen potentiaaliero eli siirtyvän varauksen energiamuutos varausta kohti (1 V = 1 J/C).' },
  { term: 'Resistanssi (R)', en: 'Resistance', unit: 'Ω (ohmi)', lesson: 'ohm', text: 'Vastuksen kyky vastustaa sähkövirtaa: R = U/I. Käänteissuure on konduktanssi G = 1/R (siemens, S).' },
  { term: 'Sarjakytkentä', en: 'Series connection', unit: 'Rₑq = ΣRₖ', lesson: 'series', text: 'Kytkentä, jossa komponenttien läpi kulkee täsmälleen sama virta ilman välissä olevia haaroja.' },
  { term: 'Rinnankytkentä', en: 'Parallel connection', unit: '1/Rₑq = Σ(1/Rₖ)', lesson: 'parallel', text: 'Kytkentä, jossa komponentit on liitetty samoihin kahteen solmuun ja niiden yli vaikuttaa sama jännite.' },
  { term: 'Solmu ja silmukka', en: 'Node and Loop / Mesh', unit: 'KCL & KVL', lesson: 'kirchhoff', text: 'Solmu yhdistää haarojen johtimet samaan potentiaaliin (ΣI = 0); silmukka on suljettu kierros piirissä (ΣU = 0).' },
  { term: 'Sähköteho (P)', en: 'Electric power', unit: 'W (watti)', lesson: 'power', text: 'Energian siirtymis- tai muuntumisnopeus P = UI. Passiivisella merkkisäännöllä P > 0 tarkoittaa tehon vastaanottoa.' },
  { term: 'Ohjattu lähde', en: 'Dependent / Controlled source', unit: 'VCVS, VCCS, CCVS, CCCS', lesson: 'sources', text: 'Lähde, jonka jännite tai virta määräytyy toisessa piirin osassa olevasta ohjaavasta jännitteestä tai virrasta.' },
  { term: 'Jännite- ja virranjako', en: 'Voltage and Current division', unit: 'U₂ = U·R₂/(R₁+R₂)', lesson: 'divider', text: 'Sarjavastusten jännitteiden suhde on resistanssien suhde; rinnakkaisvastusten virtojen suhde on resistanssien käänteissuhde.' },
  { term: 'Tähti–kolmiomuunnos (Y–Δ)', en: 'Wye–Delta (Y–Δ) transformation', unit: 'R_Δ = 3R_Y', lesson: 'delta', text: 'Kolmen navan vastusverkon muunnos tähti- ja kolmiomuodon välillä niin, että ulkoiset napavirrat ja -jännitteet säilyvät.' },
  { term: 'Solmujännitemenetelmä', en: 'Nodal analysis', unit: 'G·v = i', lesson: 'nodal', text: 'Järjestelmällinen menetelmä, jossa valitaan 0 V vertailusolmu ja ratkaistaan solmupotentiaalit KCL-yhtälöillä.' },
  { term: 'Supersolmu ja supersilmukka', en: 'Supernode and Supermesh', unit: 'Pakkoehto + KCL/KVL', lesson: 'nodal', text: 'Solmujen tai silmukoiden yhdistelmä, jota käytetään kun ideaalinen jännitelähde on solmujen välissä tai virtalähde silmukoiden välissä.' },
  { term: 'Silmukkavirtamenetelmä', en: 'Mesh analysis', unit: 'R·i = u', lesson: 'mesh', text: 'Menetelmä, jossa apumuuttujiksi valitaan tasopiirin silmukkavirrat ja kirjoitetaan KVL-yhtälöt.' },
  { term: 'Kerrostamismenetelmä', en: 'Superposition principle', unit: 'Lineaarinen piiri', lesson: 'superposition', text: 'Lineaarisen piirin vaste on riippumattomien lähteiden yksittäisten vasteiden etumerkillinen summa.' },
  { term: 'Théveninin ja Nortonin malli', en: 'Thévenin and Norton equivalent', unit: 'V_Th, I_N, R_Th', lesson: 'thevenin', text: 'Lineaarisen kaksinavan korvaaminen kuorman näkökulmasta jännitelähteellä ja sarjavastuksella tai virtalähteellä ja rinnakkaisvastuksella.' },
  { term: 'Kapasitanssi ja aikavakio (C, τ)', en: 'Capacitance and Time constant', unit: 'F (faradi), τ = RC', lesson: 'capacitor', text: 'Kondensaattori varastoi energiaa sähkökenttään (i = C du/dt, W = ½CU²); aikavakio τ kuvaa siirtymätilan nopeutta.' },
  { term: 'Induktanssi (L)', en: 'Inductance', unit: 'H (henry), τ = L/R', lesson: 'inductor', text: 'Kela varastoi energiaa magneettikenttään ja vastustaa virran muutosta (u = L di/dt, W = ½LI²).' },
  { term: 'Osoitin (phasor)', en: 'Phasor', unit: 'U∠φ = Re + j·Im', lesson: 'phasors', text: 'Kompleksiluku, joka esittää vakiotaajuisen sinimuotoisen suureen tehollisarvoa (tai amplitudia) ja vaihekulmaa.' },
  { term: 'Impedanssi ja admittanssi (Z, Y)', en: 'Impedance and Admittance', unit: 'Ω ja S (Z = R + jX)', lesson: 'impedance', text: 'Vaihtovirtapiirin kompleksinen jännitteen ja virran suhde Z = U/I sekä sen käänteisluku Y = 1/Z = G + jB.' },
  { term: 'Reaktanssi (X_L, X_C)', en: 'Reactance', unit: 'Ω (X_L = ωL, X_C = 1/(ωC))', lesson: 'impedance', text: 'Impedanssin imaginaariosa, joka kuvaa kelan (+jX_L) ja kondensaattorin (−jX_C) vaihesiirtoa ja taajuusriippuvuutta.' },
  { term: 'Rajataajuus (f_c, −3 dB)', en: 'Cutoff / Corner frequency', unit: 'Hz (f_c = 1/(2πRC))', lesson: 'filters', text: 'Taajuus, jolla suodattimen vahvistuksen itseisarvo on 1/√2 ≈ 0,707 maksimista ja teho on puolittunut (−3 dB).' },
  { term: 'Resonanssi ja hyvyysluku (ω₀, Q)', en: 'Resonance and Quality factor', unit: 'ω₀ = 1/√(LC)', lesson: 'resonance', text: 'Tila, jossa induktiivinen ja kapasitiivinen reaktanssi kumoavat toisensa (X_L = X_C) ja kokonaisimpedanssi on puhtaasti resistiivinen.' },
  { term: 'Kompleksinen teho (S, P, Q)', en: 'Complex, Active and Reactive power', unit: 'VA, W, var (S = P + jQ)', lesson: 'acpower', text: 'S = U·I* yhdistää keskimääräisen pätötehon P = UI cosφ ja edestakaisin värähtelevän loistehon Q = UI sinφ.' },
  { term: 'Tehosovitus', en: 'Maximum power transfer / Matching', unit: 'Z_L = Z_Th*', lesson: 'matching', text: 'Kuorman valinta (R_L = R_Th tasavirralla, Z_L = Z_Th* vaihtovirralla) niin, että kuorman vastaanottama pätöteho maksimoituu.' },
  { term: 'Ideaalinen muuntaja ja keskinäisinduktanssi', en: 'Ideal transformer and Mutual inductance', unit: 'n = N₁/N₂, M (H)', lesson: 'transformer', text: 'Magneettisesti kytketty käämipari, joka muuntaa jännitteen suhteessa n, virran suhteessa 1/n ja impedanssin suhteessa n².' },
  { term: 'Virtuaalinen oikosulku', en: 'Virtual short / Virtual ground', unit: 'v₊ = v₋, i₊ = i₋ = 0', lesson: 'opamp', text: 'Ideaalisen operaatiovahvistimen negatiivisen takaisinkytkennän ylläpitämä tila lineaarisella toiminta-alueella.' },
  { term: 'Kolmivaihejärjestelmä (Y / Δ)', en: 'Three-phase system', unit: 'U_L = √3·U_φ', lesson: 'threephase', text: 'Kolmen 120° vaihesiirrossa olevan vaihtojännitteen muodostama tehonsiirtojärjestelmä.' }
];

window.PIIRI_SUPPLEMENTS = [
  {
    id: 'complex',
    title: 'Kompleksiluvut piirianalyysissä',
    eyebrow: 'Matemaattinen tukikortti · Ennen oppituntia 16',
    lessonIndex: 15,
    formula: 'z = a + jb = r∠φ = r(cosφ + j sinφ)',
    summary: 'Vaihtovirtapiireissä sinimuotoiset jännitteet, virrat ja impedanssit esitetään kompleksilukuina, joissa imaginaariyksikkö j² = −1 (sähkötekniikassa käytetään kirjainta j, jotta se ei sekoitu virtaan i).',
    points: [
      'Suorakulmainen → napamuoto: itseisarvo r = |z| = √(a² + b²) ja vaihekulma φ = atan2(b, a).',
      'Napamuoto → suorakulmainen: reaaliosa a = r cosφ ja imaginaariosa b = r sinφ.',
      'Yhteen- ja vähennyslasku tehdään suorakulmaisessa muodossa komponenteittain: (a + jb) + (c + jd) = (a + c) + j(b + d).',
      'Kerto- ja jakolasku on nopeinta napamuodossa: (r₁∠φ₁) · (r₂∠φ₂) = (r₁r₂)∠(φ₁ + φ₂) ja (r₁∠φ₁) / (r₂∠φ₂) = (r₁/r₂)∠(φ₁ − φ₂).',
      'Kompleksikonjugaatti z* = a − jb = r∠(−φ) vaihtaa imaginaariosan ja vaihekulman etumerkin. Sillä laventamalla nimittäjä saadaan reaaliseksi: z · z* = |z|² = a² + b².'
    ],
    example: 'Esimerkki: U = 10∠30° V ja Z = 3 + j4 Ω = 5∠53,13° Ω. Virta on I = U/Z = (10/5)∠(30° − 53,13°) = 2∠(−23,13°) A.'
  },
  {
    id: 'ac-methods',
    title: 'Vaihtovirtapiirien solmu- ja silmukka-analyysi',
    eyebrow: 'Menetelmäkortti · Yhdistää oppitunnit 10–13 ja 17',
    lessonIndex: 16,
    formula: 'Y · V = I_s  ja  Z · I = U_s',
    summary: 'Kaikki tasavirtapiirien analyysimenetelmät (KCL, KVL, solmujännite-, silmukkavirta- ja kerrostamismenetelmä sekä Théveninin ja Nortonin teoreemat) toimivat sellaisenaan vaihtovirtapiireissä, kun vastukset R korvataan kompleksisilla impedansseilla Z ja lähteet osoittimilla.',
    points: [
      'Komponenttien impedanssit: vastus Z_R = R, kela Z_L = jωL ja kondensaattori Z_C = 1/(jωC) = −j/(ωC).',
      'Solmujännitemenetelmä osoittimilla: kirjoita KCL kompleksisilla solmujänniteosoittimilla Vₖ ja haara-admittansseilla Y = 1/Z: (V₁ − V₂)/Z + V₁/(jωL) + jωC·V₁ = I_s.',
      'Silmukkavirtamenetelmä osoittimilla: oman silmukan kerroin on silmukan kompleksisten impedanssien summa ΣZ ja naapurisilmukan yhteinen termi −Z_m.',
      'Thévenin- ja Norton-ekvivalentti AC:lla: avoimen piirin osoitin V_Th ja sisäinen kompleksinen impedanssi Z_Th = R_Th + jX_Th.',
      'Eritaajuisten lähteiden kerrostaminen: jos piirissä on eri kulmataajuuksilla ω₁ ja ω₂ toimivia lähteitä, jokainen taajuus on ratkaistava omassa osapiirissään omilla impedansseillaan Z(jωₖ) ja summattava vasta aikatasossa u(t) = u₁(t) + u₂(t).'
    ],
    example: 'Esimerkki: Solmussa on rinnan R = 10 Ω ja X_C = −j10 Ω sekä virta I_s = 2∠0° A. Kokonaisadmittanssi Y = 0,1 + j0,1 S = 0,1414∠45° S, joten V = I_s/Y = 14,14∠(−45°) V.'
  },
  {
    id: 'mutual',
    title: 'Keskinäisinduktanssi ja kytketyt kelat',
    eyebrow: 'Ilmiökortti · Ennen oppituntia 22 (Muuntaja)',
    lessonIndex: 21,
    formula: 'M = k√(L₁L₂),  U₁ = jωL₁I₁ ± jωMI₂',
    summary: 'Kun kahden kelan magneettivuot lävistävät toisensa, yhden kelan muuttuva virta indusoi jännitteen myös toiseen kelaan. Ilmiötä kuvaa keskinäisinduktanssi M (yksikkö henry, H).',
    points: [
      'Kytkentäkerroin k ∈ [0, 1] kertoo, kuinka suuri osa vuosta on yhteistä: M = k√(L₁L₂). Tiiviisti kytketyllä rautasydänmuuntajalla k ≈ 1.',
      'Pistemerkintäsääntö (dot convention •): jos virta I₂ saapuu käämin 2 pisteellä merkittyyn napaan, sen käämissä 1 indusoima jännite ±jωMI₂ on positiivinen käämin 1 pisteellä merkityssä navassa.',
      'Kahden kytketyn kelan sarjakytkentä: kun virta kulkee molempiin käämeihin pisteiden puolelta (myötäkytkentä), kokonaisinduktanssi on Lₑq = L₁ + L₂ + 2M; vastakytkennässä Lₑq = L₁ + L₂ − 2M.',
      'Energiavarasto: kytketyn kelaparin magneettienergia on W = ½L₁i₁² + ½L₂i₂² ± Mi₁i₂ ≥ 0.',
      'Ideaalinen muuntaja on rajatapaus, jossa k = 1 sekä L₁, L₂, M → ∞ siten, että L₁/L₂ = (N₁/N₂)².'
    ],
    example: 'Esimerkki: L₁ = 40 mH, L₂ = 90 mH ja k = 0,5 → M = 0,5 · √(40 · 90) = 30 mH. Myötäkytkettynä sarjassa Lₑq = 40 + 90 + 2·30 = 190 mH.'
  },
  {
    id: 'bode',
    title: 'Desibelit ja Bode-kaaviot',
    eyebrow: 'Taajuusvastekortti · Syventää oppitunteja 18–19',
    lessonIndex: 17,
    formula: 'G_dB = 20 log₁₀|H(jω)|,  −3 dB ⇔ |H| = 1/√2',
    summary: 'Bode-kaavio esittää suodattimen tai vahvistimen taajuusvasteen H(jω) = U_out/U_in kahdella kuvaajalla logaritmisella taajuusakselilla: vahvistuksen desibeleinä G_dB ja vaihekulman ∠H(jω) asteina.',
    points: [
      'Miksi 20 log₁₀ jännitteille ja 10 log₁₀ tehoille? Koska teho on verrannollinen jännitteen neliöön (P ∝ U²), tehosuhde 10 log₁₀(P₂/P₁) = 10 log₁₀(|U₂/U₁|²) = 20 log₁₀|U₂/U₁|.',
      'Tärkeät lukuarvot: |H| = 1 → 0 dB; |H| = 1/√2 ≈ 0,707 → −3,01 dB (puolikas teho); |H| = 0,1 → −20 dB; |H| = 10 → +20 dB; |H| = 0,01 → −40 dB.',
      'Dekadi tarkoittaa kymmenkertaista taajuutta (esim. 100 Hz → 1000 Hz) ja oktaavi kaksinkertaista taajuutta (−20 dB/dekadi ≈ −6 dB/oktaavi).',
      '1. kertaluvun alipäästö H(jω) = 1/(1 + jω/ω_c): matalilla taajuuksilla (ω ≪ ω_c) asymptootti on 0 dB ja 0°; rajataajuudella ω = ω_c arvo on −3 dB ja −45°; korkeilla taajuuksilla (ω ≫ ω_c) amplitudi laskee −20 dB/dekadi ja vaihe lähestyy −90°.',
      'Usean asteen kytkennässä desibelivahvistukset ja vaihekulmat voidaan laskea suoraan yhteen: G_kok(dB) = G₁(dB) + G₂(dB).'
    ],
    example: 'Esimerkki: Jos f_c = 1 kHz, taajuudella 10 kHz (yksi dekadi f_c:n yläpuolella) 1. kertaluvun alipäästösuodattimen vaimennus on noin −20 dB eli |U_out/U_in| ≈ 0,10.'
  }
];

function diagnoseNumericAnswer(q, val){
  const ans=Number(q.answer),tol=q.tolerance??Math.max(.001,Math.abs(ans)*.005);
  if(q.distractors&&typeof q.distractors[Symbol.iterator]==='function'){
    for(const d of q.distractors){
      const dtol=d.tolerance??Math.max(.005,Math.abs(d.value)*.015);
      if(Math.abs(val-d.value)<=dtol)return d.why||d.text;
    }
  }
  if(ans!==0&&Math.abs(val+ans)<=tol)return `Etumerkkivirhe: lukuarvo ${f(Math.abs(val))} on oikein, mutta etumerkki on vastakkainen. Tarkista viitesuunta tai yhtälön etumerkit. ${q.wrong||q.hint||''}`;
  if(ans!==0&&(Math.abs(val-ans*1000)<=Math.max(.01,Math.abs(ans)*15)||Math.abs(val-ans/1000)<=Math.max(1e-6,Math.abs(ans)/1000*.015)))return `Yksikkökerroinvirhe (10³): vastauksesi poikkeaa oikeasta luvusta kertoimella 1000. Tarkista mA ↔ A, kΩ ↔ Ω, ms ↔ s tai kW ↔ W -muunnos. ${q.wrong||q.hint||''}`;
  if(ans!==0&&(Math.abs(val-ans*1e6)<=Math.max(.1,Math.abs(ans)*15000)||Math.abs(val-ans/1e6)<=Math.max(1e-9,Math.abs(ans)/1e6*.015)))return `Yksikkökerroinvirhe (10⁶): tarkista mikro- (10⁻⁶) tai mega-etuliitteen muunnos. ${q.wrong||q.hint||''}`;
  if(ans!==0&&(Math.abs(val-ans*Math.SQRT2)<=Math.max(.02,Math.abs(ans)*.02)||Math.abs(val-ans/Math.SQRT2)<=Math.max(.02,Math.abs(ans)*.02)))return `Tehollis- ja huippuarvon kerroin (√2): tarkista, pitikö kertoa vai jakaa luvulla √2 ≈ 1,414. ${q.wrong||q.hint||''}`;
  if(ans!==0&&(Math.abs(val-ans*1.73205)<=Math.max(.02,Math.abs(ans)*.02)||Math.abs(val-ans/1.73205)<=Math.max(.02,Math.abs(ans)*.02)))return `Kolmivaihekerroin (√3): tarkista pää- ja vaihesuureiden välinen kerroin √3 ≈ 1,732. ${q.wrong||q.hint||''}`;
  if(ans!==0&&Math.abs(ans)!==1&&Math.abs(val-1/ans)<=Math.max(.005,Math.abs(1/ans)*.02))return `Käänteisluku (1/x): sait oikean arvon käänteisluvun. Muista ottaa lopuksi käänteisluku! ${q.wrong||q.hint||''}`;
  return q.wrong||q.hint||'';
}

function probePoints(id,p,m){
  if(LABS[id]){
    const items=LABS[id].readings(p,m);
    return items.map(([label,val,unit],i)=>[`Mittapiste ${i+1}: ${label}`,`${val} ${unit}`.trim(),i===0?'Piirin ensisijainen tarkastelusuure tässä kytkennässä.':i===1?'Vertailusuure, joka kytkeytyy suoraan piirin yhtälöön.':'Täydentävä lukema tehon, vaiheen tai kuormituksen tarkistukseen.']);
  }
  if(id==='current'||id==='ohm')return [['Lähdenapa (+)',`${f(p.u,1)} V`,'Ideaalinen lähde pitää plusnavan potentiaalin vakiona suhteessa miinusnapaan (0 V).'],['Vastuksen virta I',`${f(m.i)} A`,p.closed?'Sama virta kulkee koko suljetussa silmukassa.':'Kytkin on auki, joten virta on 0 A.'],['Vastuksen teho P',`${f(m.power)} W`,'Vastuksessa lämpöenergiaksi muuntuva sähköteho P = U · I.']];
  if(id==='series'||(id==='kirchhoff'&&p.law==='kvl'))return [['Yhteinen silmukkavirta I',`${f(m.i)} A`,'Sarjakytkennässä virta on sama jokaisessa poikkileikkauksessa.'],['Vastus R₁ (jännitehäviö U₁)',`${f(m.u1)} V (${f(p.r1*m.i*m.i)} W)`,'Jännitehäviö U₁ = R₁ · I.'],['Vastus R₂ (jännitehäviö U₂)',`${f(m.u2)} V (${f(p.r2*m.i*m.i)} W)`,'Jännitehäviö U₂ = R₂ · I. Tarkistus: U₁ + U₂ = U.']];
  return [['Solmu A (haarautumispiste)',`${f(p.u,1)} V · ΣI = ${f(m.i)} A`,'KCL: solmuun saapuva lähdevirta I jakautuu haaroihin I₁ + I₂.'],['Haara 1 (vastus R₁)',`${f(m.i1)} A (${f(p.u*m.i1)} W)`,'Haaravirta I₁ = U / R₁.'],['Haara 2 (vastus R₂)',`${f(m.i2)} A (${f(p.u*m.i2)} W)`,p.branch?'Haaravirta I₂ = U / R₂.':'Toinen rinnanhaara on irrotettu kytkimellä (I₂ = 0 A).']];
}

function fadingExample(l,s){
  const item=window.PIIRI_FADING?.[l.id];
  if(!item)return '';
  const solved=s.fadingSolved===true,msg=s.fadingFeedback;
  return `<div class="worked-example fading-example"><span class="small-label">Täydennä itse · välivaihe</span><h3>${esc(item.title)}</h3><p>${formatMath(esc(item.setup))}</p><div class="fading-row"><label for="fading-input">${formatMath(esc(item.stepPrompt))}</label><div class="fading-controls"><input id="fading-input" type="text" inputmode="decimal" autocomplete="off" placeholder="Luku" value="${esc(s.fadingInput||'')}" ${solved?'disabled':''}><span>${esc(item.unit)}</span><button type="button" class="secondary" id="fading-check" ${solved?'disabled':''}>${solved?'Ratkaistu ✓':'Tarkista välivaihe'}</button></div></div>${msg?`<div class="fading-feedback ${solved?'correct':'wrong'}"><strong>${solved?'Oikein!':'Tarkista vielä:'}</strong> ${formatMath(esc(msg))}</div>`:''}</div>`;
}

function prerequisitesBox(l){
  const reqs=window.PIIRI_REQUIRES?.[l.id]||[];
  if(!reqs.length)return '';
  return `<div class="reference prereq-box"><h3>Pohjatiedot</h3><p>Tämä aihe rakentuu seuraavien oppituntien päälle:</p><div class="prereq-links">${reqs.map(id=>{const idx=LESSONS.findIndex(x=>x.id===id),item=LESSONS[idx];return item?`<button type="button" class="secondary prereq-btn" data-lesson="${idx}">${esc(item.name)}</button>`:'';}).join('')}</div></div>`;
}
