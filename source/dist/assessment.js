'use strict';

(() => {
  const ORIGINAL_IDS = ['current', 'ohm', 'series', 'parallel', 'kirchhoff'];
  const EXTRA_IDS = ['power', 'sources', 'divider', 'delta', 'nodal', 'mesh', 'superposition', 'thevenin', 'capacitor', 'inductor', 'phasors', 'impedance', 'filters', 'resonance', 'acpower', 'matching', 'transformer', 'opamp', 'threephase'];
  const ALL_IDS = [...ORIGINAL_IDS, ...EXTRA_IDS];
  const DAY_MS = 86400000;
  const REVIEW_DAYS = [1, 3, 7, 14, 30];
  const textNumber = (value, decimals = 2) => Number(value.toFixed(decimals)).toLocaleString('fi-FI', { maximumFractionDigits: decimals });

  function randomFor(id, seed) {
    let hash = 2166136261;
    for (const char of `${id}:${String(seed)}`) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    let state = hash >>> 0;
    return () => {
      state = (state + 0x6D2B79F5) >>> 0;
      let value = state;
      value = Math.imul(value ^ value >>> 15, value | 1);
      value ^= value + Math.imul(value ^ value >>> 7, value | 61);
      return ((value ^ value >>> 14) >>> 0) / 4294967296;
    };
  }

  function generate(id, seed = 0) {
    if (!ALL_IDS.includes(id)) throw new Error('Tuntematon osaamisnäytön aihe.');
    const random = randomFor(id, typeof seed === 'number' && Number.isFinite(seed) ? seed >>> 0 : seed);
    const integer = (min, max) => min + Math.floor(random() * (max - min + 1));
    const pick = values => values[integer(0, values.length - 1)];
    const f = textNumber;
    const number = (prompt, answer, unit, hint, reason, tolerance = 0.011, distractors = []) => ({
      type: 'number', prompt, answer, unit, hint, reason, wrong: hint, tolerance, distractors
    });
    const choice = (prompt, correct, distractors, hint, reason) => {
      const options = [
        { text: correct, correct: true, wrong: '' },
        ...distractors.map(item => Array.isArray(item)
          ? { text: item[0], correct: false, wrong: item[1] || hint }
          : { text: item, correct: false, wrong: hint })
      ];
      for (let i = options.length - 1; i > 0; i--) {
        const j = integer(0, i);
        [options[i], options[j]] = [options[j], options[i]];
      }
      return {
        type: 'choice',
        prompt,
        options: options.map(option => option.text),
        answer: options.findIndex(option => option.correct),
        unit: '',
        hint,
        reason,
        wrong: options.map(option => option.wrong)
      };
    };
    const selectTwo = items => {
      const nums = items.filter(item => item.type === 'number');
      const first = nums[integer(0, nums.length - 1)];
      const rest = items.filter(item => item !== first);
      return [first, rest[integer(0, rest.length - 1)]];
    };

    switch (id) {
      case 'current': {
        const charge = integer(2, 18), seconds = integer(2, 8), voltage = integer(3, 18);
        const currentA = integer(2, 9) / 2, timeS = integer(2, 10), energyJ = integer(6, 36), qC = integer(2, 6);
        return selectTwo([
          number(`Johtimen poikkileikkauksen läpi kulkee ${charge} C varausta ${seconds} sekunnissa. Mikä on keskimääräinen virta? Anna vastaus kahden desimaalin tarkkuudella.`, charge / seconds, 'A', 'Virta on siirtynyt varaus jaettuna ajalla: I = ΔQ/Δt.', `I = ${charge}/${seconds} ≈ ${f(charge / seconds)} A.`, 0.011, [
            { value: charge * seconds, text: 'Kerroit varauksen ajalla. Virta saadaan jakamalla varaus ajalla: I = ΔQ/Δt.' },
            { value: seconds / charge, text: 'Jaoit ajan varauksella. Virta on varaus jaettuna ajalla: I = ΔQ/Δt.' }
          ]),
          choice(`Ideaalinen ${voltage} V lähde on vastuksen ja avoimen kytkimen kanssa sarjassa. Mitä tasavirtavakiotilassa tapahtuu?`, `Virta on 0 A; lähteen napajännite on ${voltage} V.`, [
            ['Virta ja lähteen napajännite ovat molemmat nollia.', 'Avoin kytkin estää virran, mutta ideaalinen jännitelähde pitää napajännitteensä ennallaan.'],
            ['Vastus kuluttaa virran ennen avointa kytkintä.', 'Vastus ei kuluta virtaa; avoimessa haarattomassa piirissä virta on kaikkialla 0 A.']
          ], 'Avoin kytkin katkaisee virtareitin mutta ei poista ideaalisen lähteen napajännitettä.', 'Virta tarvitsee suljetun reitin. Napajännite voi olla olemassa myös silloin, kun virta on nolla.'),
          number(`Suljetussa johtimessa kulkee tasavirta ${f(currentA)} A ${timeS} sekunnin ajan. Kuinka suuri varaus ΔQ kulkee poikkileikkauksen läpi?`, currentA * timeS, 'C', 'Ratkaise varaus yhtälöstä I = ΔQ/Δt muodossa ΔQ = I · Δt.', `ΔQ = ${f(currentA)} A · ${timeS} s = ${f(currentA * timeS)} C.`, 0.011, [
            { value: currentA / timeS, text: 'Jaoit virran ajalla. Varaus saadaan kertomalla: ΔQ = I · Δt.' }
          ]),
          number(`Kun ${qC} C varaus siirtyy kahden pisteen välillä, sen potentiaalienergia muuttuu ${energyJ} J. Mikä on pisteiden välinen jännite?`, energyJ / qC, 'V', 'Jännite on energian muutos varausta kohti: U = ΔW/ΔQ (1 V = 1 J/C).', `U = ${energyJ} J / ${qC} C = ${f(energyJ / qC)} V.`, 0.011, [
            { value: energyJ * qC, text: 'Kerroit energian ja varauksen. Jännite on energia jaettuna varauksella: U = ΔW/ΔQ.' }
          ]),
          choice('Mihin suuntaan kuparijohtimen vapaat elektronit keskimäärin kulkevat, kun sovittu virta kulkee vasemmalta oikealle?', 'Oikealta vasemmalle (vastakkaiseen suuntaan).', [
            ['Vasemmalta oikealle (samaan suuntaan).', 'Sovittu virran suunta on määritelty positiivisen varauksen mukaan; elektronin varaus on negatiivinen.'],
            ['Elektronit pysyvät paikallaan ja vain jännite liikkuu.', 'Suljetussa tasavirtapiirissä elektronit kulkevat hitaasti sovitun virran vastaiseen suuntaan.']
          ], 'Sovittu virran suunta on positiivisten varausten liikesuunta.', 'Negatiivisesti varatut elektronit kulkevat keskimäärin sovitun virran vastaiseen suuntaan.'),
          choice('Haarattomassa suljetussa piirissä virta ennen vastusta on 0,40 A. Kuinka suuri virta on vastuksen jälkeen?', '0,40 A (yhtä suuri).', [
            ['Pienempi kuin 0,40 A, koska vastus kuluttaa virtaa.', 'Vastus muuntaa sähköenergiaa lämmöksi, mutta varaus säilyy eikä virta kulu.'],
            ['0 A, koska virta päättyy vastukseen.', 'Virta kiertää koko suljetussa virtapiirissä yhtä suurena.']
          ], 'Varaus ei katoa vastukseen; haarattomassa piirissä virta on kaikkialla sama.', 'Sähköenergiaa muuttuu vastuksessa lämmöksi, mutta virta I pysyy samana ennen ja jälkeen vastuksen.')
        ]);
      }
      case 'ohm': {
        const voltage = integer(3, 24), resistance = integer(2, 12) * 10, factor = integer(2, 4);
        const currentMA = integer(2, 9) * 50, resOhm = integer(2, 8) * 10;
        const uMeas = integer(4, 20), iMeas = integer(2, 8) / 4;
        return selectTwo([
          number(`${resistance} Ω vastuksen yli on ${voltage} V. Mikä on virta ampeereina? Anna kahden desimaalin tarkkuudella.`, voltage / resistance, 'A', 'Käytä I = U/R ja anna tulos ampeereina.', `I = ${voltage}/${resistance} ≈ ${f(voltage / resistance)} A.`, 0.011, [
            { value: voltage * resistance, text: 'Kerroit jännitteen ja resistanssin. Virta saadaan jakamalla: I = U/R.' },
            { value: resistance / voltage, text: 'Laskit R/U. Ohmin lain mukaan I = U/R.' }
          ]),
          choice(`Jännite ja resistanssi molemmat kasvavat ${factor}-kertaisiksi. Miten virta muuttuu?`, 'Virta säilyy samana.', [
            [`Virta kasvaa ${factor}-kertaiseksi.`, 'Huomioit vain jännitteen kasvun; myös resistanssi kasvoi samassa suhteessa.'],
            [`Virta pienenee ${factor}-osaan.`, 'Huomioit vain resistanssin kasvun; myös jännite kasvoi samassa suhteessa.']
          ], 'Sijoita kummankin suureen uusi arvo suhteeseen I = U/R.', `(${factor}U)/(${factor}R) = U/R. Sama kerroin kumoutuu osoittajasta ja nimittäjästä.`),
          number(`${resOhm} Ω vastuksen läpi kulkee ${currentMA} mA virta. Mikä on vastuksen jännite voltteina?`, (currentMA / 1000) * resOhm, 'V', 'Muunna ensin milliampeerit ampeereiksi (jaa tuhannella) ja käytä U = RI.', `I = ${f(currentMA / 1000, 3)} A, joten U = ${resOhm} Ω · ${f(currentMA / 1000, 3)} A = ${f((currentMA / 1000) * resOhm)} V.`, 0.011, [
            { value: currentMA * resOhm, text: 'Unohdit muuntaa milliampeerit ampeereiksi (1 A = 1000 mA).' }
          ]),
          number(`Vastuksen jännite on ${uMeas} V ja sen läpi kulkee ${f(iMeas)} A virta. Mikä on vastuksen resistanssi?`, uMeas / iMeas, 'Ω', 'Ratkaise resistanssi Ohmin laista: R = U/I.', `R = ${uMeas} V / ${f(iMeas)} A = ${f(uMeas / iMeas)} Ω.`, 0.011, [
            { value: uMeas * iMeas, text: 'Laskit U · I (joka on teho). Resistanssi on R = U/I.' }
          ]),
          choice(`Jännite pidetään vakiona ja vastuksen resistanssi kasvaa ${factor}-kertaiseksi. Miten virta muuttuu?`, `Virta pienenee ${factor}-osaan.`, [
            [`Virta kasvaa ${factor}-kertaiseksi.`, 'Suurempi resistanssi rajoittaa virtaa enemmän, kun jännite on vakio.'],
            ['Virta säilyy samana.', 'Vakiojännitteellä virta I = U/R on kääntäen verrannollinen resistanssiin.']
          ], 'Katso kaavaa I = U/R, kun U on vakio ja nimittäjä R kasvaa.', `Kun R → ${factor}R vakiojännitteellä, uusi virta on U/(${factor}R) = I/${factor}.`),
          number(`Vastuksen resistanssi on ${resistance} Ω ja virta ${f(voltage / resistance)} A. Mikä on vastuksen teho P? Anna kahden desimaalin tarkkuudella.`, voltage * voltage / resistance, 'W', 'Käytä P = UI = RI².', `P = ${resistance} · (${f(voltage / resistance)})² ≈ ${f(voltage * voltage / resistance)} W.`)
        ]);
      }
      case 'series': {
        const r1 = integer(1, 8) * 5, r2 = r1 + integer(1, 6) * 5, r3 = integer(2, 6) * 5, u = integer(6, 24);
        return selectTwo([
          number(`Vastukset ${r1} Ω ja ${r2} Ω ovat sarjassa, eikä niiden välissä ole haaroja. Mikä on korvaava resistanssi?`, r1 + r2, 'Ω', 'Sarjavastusten resistanssit lasketaan yhteen.', `Rₑq = ${r1} + ${r2} = ${r1 + r2} Ω.`, 0.011, [
            { value: (r1 * r2) / (r1 + r2), text: 'Käytit rinnankytkennän kaavaa. Sarjakytkennässä resistanssit lasketaan suoraan yhteen: Rₑq = R₁ + R₂.' }
          ]),
          choice(`Sama virta kulkee ${r1} Ω ja ${r2} Ω sarjavastusten läpi. Kumman yli on suurempi jännite?`, `${r2} Ω vastuksen yli.`, [
            [`${r1} Ω vastuksen yli.`, 'Pienemmän vastuksen yli jää sarjakytkennässä pienempi jännite U = RI.'],
            ['Jännitteet ovat aina yhtä suuret.', 'Sarjakytkennässä virta on sama, mutta jännitteet jakautuvat vastusten suhteessa.']
          ], 'U = RI. Sama I tarkoittaa, että suurempi R saa suuremman jännitteen.', 'Sarjassa virta on yhteinen. Jännite jakautuu resistanssien suhteessa.'),
          number(`${u} V lähteeseen on kytketty sarjaan ${r1} Ω ja ${r2} Ω vastukset. Mikä on yhteinen virta? Anna kahden desimaalin tarkkuudella.`, u / (r1 + r2), 'A', 'Laske ensin Rₑq = R₁ + R₂ ja sitten I = U/Rₑq.', `Rₑq = ${r1 + r2} Ω, joten I = ${u}/${r1 + r2} ≈ ${f(u / (r1 + r2))} A.`, 0.011, [
            { value: u / r1, text: 'Laskit virran vain ensimmäisellä vastuksella. Sarjapiirissä virtaa rajoittaa kokonaisresistanssi R₁ + R₂.' }
          ]),
          number(`${u} V lähteeseen on kytketty sarjaan R₁ = ${r1} Ω ja R₂ = ${r2} Ω. Kuinka suuri jännite on vastuksen R₂ yli? Anna kahden desimaalin tarkkuudella.`, u * r2 / (r1 + r2), 'V', 'Laske yhteinen virta I = U/(R₁ + R₂) ja kerro vastuksella R₂.', `U₂ = ${u} · ${r2}/(${r1} + ${r2}) ≈ ${f(u * r2 / (r1 + r2))} V.`, 0.011, [
            { value: u * r1 / (r1 + r2), text: 'Laskit vastuksen R₁ jännitteen. Kysyttiin vastuksen R₂ jännitettä.' }
          ]),
          number(`Kolme vastusta (${r1} Ω, ${r2} Ω ja ${r3} Ω) ovat sarjassa. Mikä on korvaava resistanssi?`, r1 + r2 + r3, 'Ω', 'Laske kaikki sarjaan kytketyt resistanssit yhteen.', `Rₑq = ${r1} + ${r2} + ${r3} = ${r1 + r2 + r3} Ω.`),
          choice('Mitä tapahtuu sarjapiirin kokonaisresistanssille ja lähdevirralle, kun sarjaan lisätään kolmas positiivinen vastus?', 'Kokonaisresistanssi kasvaa ja lähdevirta pienenee.', [
            ['Kokonaisresistanssi pienenee ja lähdevirta kasvaa.', 'Resistanssin pieneneminen ja virran kasvu tapahtuu rinnanhaaraa lisättäessä, ei sarjakytkennässä.'],
            ['Lähdevirta pysyy samana, mutta jakautuu kolmeen osaan.', 'Sarjakytkennässä virta ei jakaudu haaroihin, vaan kulkee samana kaikkien vastusten läpi.']
          ], 'Sarjaan lisätty vastus kasvattaa summaa Rₑq = R₁ + R₂ + R₃.', 'Suurempi kokonaisresistanssi pienentää vakiojännitelähteen syöttämää virtaa I = U/Rₑq.')
        ]);
      }
      case 'parallel': {
        const r1 = integer(2, 9) * 10, r2 = integer(2, 9) * 10, voltage = integer(3, 18), answer = r1 * r2 / (r1 + r2);
        const rEqSame = integer(2, 10) * 10;
        return selectTwo([
          number(`${r1} Ω ja ${r2} Ω vastukset on kytketty samoihin kahteen solmuun. Mikä on korvaava resistanssi? Anna kahden desimaalin tarkkuudella.`, answer, 'Ω', 'Kahdelle rinnakkaisvastukselle Rₑq = R₁R₂/(R₁ + R₂).', `Rₑq = ${r1} · ${r2}/(${r1} + ${r2}) ≈ ${f(answer)} Ω.`, 0.011, [
            { value: r1 + r2, text: 'Laskit vastukset yhteen kuin sarjakytkennässä. Rinnankytkennässä Rₑq = R₁R₂/(R₁ + R₂).' },
            { value: 1 / answer, text: 'Laskit konduktanssin 1/Rₑq. Muista ottaa lopuksi käänteisluku!' }
          ]),
          choice(`Ideaaliseen ${voltage} V lähteeseen on kytketty yksi vastus. Sen rinnalle lisätään toinen äärellinen positiivinen vastus. Mitä tapahtuu?`, 'Lähdevirta kasvaa, alkuperäisen vastuksen virta säilyy.', [
            ['Alkuperäisen vastuksen virta puolittuu aina.', 'Ideaalinen jännitelähde pitää alkuperäisen haaran jännitteen ennallaan, joten sen virta ei muutu.'],
            ['Lähdevirta pienenee, koska se jakautuu.', 'Uusi rinnanhaara tarjoaa uuden virtareitin, mikä kasvattaa lähteestä otettua kokonaisvirtaa.']
          ], 'Lähde pitää molempien haarojen jännitteen samana; haaravirrat summataan.', 'U/R alkuperäisessä haarassa ei muutu. Uusi haara ottaa lisää virtaa lähteestä.'),
          number(`${voltage} V lähteen rinnanhaaroissa ovat ${r1} Ω ja ${r2} Ω vastukset. Mikä on lähteestä otettava kokonaisvirta? Anna kahden desimaalin tarkkuudella.`, voltage / r1 + voltage / r2, 'A', 'Laske haaravirrat I₁ = U/R₁ ja I₂ = U/R₂ ja laske ne yhteen.', `I = ${voltage}/${r1} + ${voltage}/${r2} ≈ ${f(voltage / r1 + voltage / r2)} A.`, 0.011, [
            { value: voltage / (r1 + r2), text: 'Laskit virran kuin vastukset olisivat sarjassa. Rinnankytkennässä I = U/R₁ + U/R₂.' }
          ]),
          number(`Kaksi yhtä suurta ${rEqSame} Ω vastusta on kytketty rinnan. Mikä on niiden korvaava resistanssi?`, rEqSame / 2, 'Ω', 'Kahden yhtä suuren rinnakkaisvastuksen korvaava resistanssi on puolet yhdestä vastuksesta.', `Rₑq = ${rEqSame} / 2 = ${rEqSame / 2} Ω.`, 0.011, [
            { value: 2 * rEqSame, text: 'Kaksinkertaistit resistanssin. Kaksi samanlaista rinnanhaaraa puolittaa korvaavan resistanssin.' }
          ]),
          choice(`Rinnan kytketyt vastukset ovat ${r1} Ω ja ${r1 + 30} Ω. Kumman haaran läpi kulkee suurempi virta?`, `${r1} Ω vastuksen läpi.`, [
            [`${r1 + 30} Ω vastuksen läpi.`, 'Rinnankytkennässä jännite on sama, joten suurempi resistanssi saa pienemmän virran I = U/R.'],
            ['Molemmissa kulkee yhtä suuri virta.', 'Haaravirrat ovat yhtä suuret vain silloin, kun haarojen resistanssit ovat yhtä suuret.']
          ], 'Molempien haarojen yli on sama jännite U, ja haaravirta on I = U/R.', 'Pienempi resistanssi päästää samalla jännitteellä lävitseen suuremman virran.'),
          choice(`Positiiviset vastukset ${r1} Ω ja ${r2} Ω ovat rinnan. Mitä tiedät varmasti korvaavasta resistanssista Rₑq?`, `Rₑq on pienempi kuin ${Math.min(r1, r2)} Ω.`, [
            [`Rₑq on suurempi kuin ${Math.max(r1, r2)} Ω.`, 'Rinnankytkentä lisää virtareittejä, joten korvaava resistanssi on aina pienempi kuin pieninkin yksittäinen haaravastus.'],
            [`Rₑq on aina tarkalleen vastusten keskiarvo ${f((r1 + r2) / 2)} Ω.`, 'Rₑq = R₁R₂/(R₁ + R₂) on pienempi kuin pienempi vastus, ei aritmeettinen keskiarvo.']
          ], 'Uusi rinnanhaara kasvattaa kokonaisvirtaa samalla jännitteellä.', 'Positiivisten vastusten rinnankytkennän Rₑq on aina pienempi kuin pieninkin yksittäinen vastus.')
        ]);
      }
      case 'kirchhoff': {
        const first = integer(1, 9) / 10, second = integer(1, 9) / 10, total = first + second;
        const drop = integer(2, 10), other = integer(2, 10), source = drop + other;
        const u3 = integer(2, 8);
        return selectTwo([
          number(`Solmuun tulee ${f(total)} A. Yhdestä haarasta lähtee ${f(first)} A. Kuinka paljon lähtee toisesta haarasta?`, second, 'A', 'KCL: sisään tulevien virtojen summa on ulos lähtevien summa.', `I₂ = ${f(total)} − ${f(first)} = ${f(second)} A.`, 0.011, [
            { value: total + first, text: 'Laskit virrat yhteen. Vähennä tunnettu lähtevä virta saapuvasta virrasta: I₂ = I − I₁.' }
          ]),
          number(`Suljetulla kierroksella jännite nousee lähteellä ${source} V ja laskee ensimmäisellä vastuksella ${drop} V. Mikä on toisen vastuksen jännitelasku?`, other, 'V', 'KVL: +U − U₁ − U₂ = 0.', `U₂ = ${source} − ${drop} = ${other} V. Koko kierroksen etumerkillinen summa on nolla.`, 0.011, [
            { value: source + drop, text: 'Laskit jännitteet yhteen. Vähennä ensimmäisen vastuksen jännitelasku lähdejännitteestä.' }
          ]),
          number(`Solmuun saapuu kahdesta haarasta ${f(first)} A ja ${f(second)} A. Kolmannesta haarasta virta poistuu. Kuinka suuri poistuva virta on?`, total, 'A', 'KCL: poistuva virta on kaikkien saapuvien virtojen summa.', `I_ulos = ${f(first)} + ${f(second)} = ${f(total)} A.`),
          number(`Silmukassa on ${source + u3} V lähde sekä kolme sarjavastusta. Kahden ensimmäisen vastuksen jännitelaskut ovat ${drop} V ja ${other} V. Mikä on kolmannen vastuksen jännitelasku?`, u3, 'V', 'KVL: lähteen jännitenousu on kaikkien vastusten jännitelaskujen summa.', `U₃ = ${source + u3} − ${drop} − ${other} = ${u3} V.`),
          choice(`Ratkaiset haaravirran ja saat tulokseksi I_A = −${f(first)} A. Mitä miinusmerkki tarkoittaa?`, `Todellinen virta on ${f(first)} A valitun viitenuolen vastaiseen suuntaan.`, [
            ['Kirchhoffin virtalaki ei päde tässä solmussa.', 'Kirchhoffin lait pätevät aina; miinusmerkki kertoo vain suunnan suhteessa valittuun viitenuoleen.'],
            ['Vastus synnyttää tehoa piiriin.', 'Miinusmerkki virrassa johtuu viitesuunnan valinnasta, ei siitä että vastus muuttuisi lähteeksi.']
          ], 'Viitenuoli on alustava suuntaoletus yhtälön kirjoittamista varten.', 'Negatiivinen arvo kertoo, että virran todellinen suunta on piirretyn viitenuolen vastainen.'),
          choice('Mihin fysikaalisiin säilymislakeihin Kirchhoffin virtalaki (KCL) ja jännitelaki (KVL) perustuvat?', 'KCL perustuu varauksen säilymiseen ja KVL potentiaalienergian yksikäsitteisyyteen suljetulla kierroksella.', [
            ['KCL perustuu tehon säilymiseen ja KVL varauksen säilymiseen.', 'Solmuyhtälö (KCL) laskee varausvirtoja ja silmukkayhtälö (KVL) potentiaalieroja.'],
            ['Molemmat pätevät vain silloin, kun kaikki vastukset ovat yhtä suuria.', 'KCL ja KVL ovat piirin topologian säilymislakeja eivätkä riipu komponenttien arvoista.']
          ], 'Solmuun ei kerry varausta (KCL), ja paluu samaan pisteeseen antaa nollapotentiaalieron (KVL).', 'KCL ilmaisee varauksen säilymisen solmussa ja KVL energian/potentiaalin säilymisen suljetulla kierroksella.')
        ]);
      }
      case 'power': {
        const voltage = integer(4, 18), resistance = integer(2, 10), factor = integer(2, 3), answer = voltage * voltage / resistance;
        const current = integer(2, 8) / 2, minutes = integer(2, 10);
        return selectTwo([
          number(`${resistance} Ω vastuksen yli on ${voltage} V. Mikä on sen vastaanottama teho? Anna kahden desimaalin tarkkuudella.`, answer, 'W', 'Vastukselle P = U²/R.', `P = ${voltage}²/${resistance} ≈ ${f(answer)} W.`, 0.011, [
            { value: voltage / resistance, text: 'Laskit virran U/R. Vastuksen teho on P = U²/R.' },
            { value: voltage * resistance, text: 'Kerroit U · R. Vastuksen teho on P = U²/R.' }
          ]),
          choice(`Vastuksen jännite kasvatetaan ${factor}-kertaiseksi ja resistanssi säilyy samana. Miten teho muuttuu?`, `Teho kasvaa ${factor * factor}-kertaiseksi.`, [
            [`Teho kasvaa ${factor}-kertaiseksi.`, 'Sekä jännite U että virta I kasvavat samalla kertoimella, joten P = UI kasvaa neliöllisesti.'],
            ['Teho säilyy samana.', 'Jännitteen kasvattaminen kasvattaa sekä jännitettä että virtaa vastuksessa.']
          ], 'Teho riippuu jännitteen neliöstä: P = U²/R.', `(${factor}U)²/R = ${factor * factor}U²/R.`),
          number(`${resistance} Ω vastuksen läpi kulkee ${f(current)} A virta. Mikä on vastuksen teho? Anna kahden desimaalin tarkkuudella.`, resistance * current * current, 'W', 'Käytä kaavaa P = RI².', `P = ${resistance} · ${f(current)}² = ${f(resistance * current * current)} W.`, 0.011, [
            { value: resistance * current, text: 'Laskit jännitteen U = RI. Teho on P = RI².' }
          ]),
          number(`Komponentin teho on ${voltage} W. Kuinka paljon energiaa se muuntaa ${minutes} minuutin aikana jouleina?`, voltage * minutes * 60, 'J', 'Muunna minuutit sekunneiksi (kerro 60:llä) ja käytä W = P · t.', `W = ${voltage} W · (${minutes} · 60 s) = ${voltage * minutes * 60} J.`, 0.011, [
            { value: voltage * minutes, text: 'Muista muuntaa minuutit sekunneiksi: 1 J = 1 W · 1 s.' }
          ]),
          choice(`Komponentin jännite on ${voltage} V ja virta ${f(current)} A kulkee plusnavasta miinusnapaan (passiivinen merkkisääntö). Mitä etumerkki P = +${f(voltage * current)} W kertoo?`, 'Komponentti vastaanottaa (kuluttaa) tehoa piiristä.', [
            ['Komponentti syöttää tehoa piiriin.', 'Passiivisessa merkkisäännössä positiivinen P tarkoittaa tehon vastaanottamista.'],
            ['Komponentti on oikosulussa.', 'Oikosulun jännite ja teho olisivat nollia.']
          ], 'Passiivisessa merkkisäännössä virta saapuu plusnapaan.', 'Kun P = UI > 0 passiivisella merkkisäännöllä, komponentti vastaanottaa energiaa.'),
          choice('Mitä Tellegenin teoreema / tehotasapaino sanoo eristetylle virtapiirille?', 'Lähteiden syöttämä kokonaisteho on yhtä suuri kuin kuormien vastaanottama kokonaisteho (ΣP = 0).', [
            ['Jokaisen komponentin teho on yhtä suuri.', 'Eri komponenteilla on eri jännitteet ja virrat, mutta kaikkien tehojen etumerkillinen summa on nolla.'],
            ['Tehotasapaino pätee vain sarjakytkennässä.', 'Energian säilyminen pätee kaikissa virtapiireissä kytkennästä riippumatta.']
          ], 'Energia säilyy: syntynyt teho = kulutettu teho.', 'Koko suljetussa piirissä tehojen etumerkillinen summa on aina nolla.')
        ]);
      }
      case 'sources': {
        const gm = integer(1, 8), voltage = integer(1, 6), factor = integer(2, 4);
        const uSrc = integer(8, 20), rInt = integer(1, 4), rLoad = integer(4, 16);
        const iSrc = integer(2, 6), rPar = integer(2, 8);
        return selectTwo([
          number(`Ohjattu virtalähde toteuttaa i = gₘuₓ. gₘ = ${gm} mS ja uₓ = ${voltage} V. Mikä on virta milliampeereina?`, gm * voltage, 'mA', 'Millisiemens kertaa voltti antaa milliampeereja.', `i = ${gm} · ${voltage} = ${gm * voltage} mA.`),
          choice(`Ideaalisen virtalähteen kuormavastus kasvaa ${factor}-kertaiseksi. Mitä tapahtuu napajännitteelle?`, `Jännite kasvaa ${factor}-kertaiseksi.`, [
            ['Jännite säilyy samana.', 'Vakiona pysyy virtalähteen virta I, ei napajännite U = RI.'],
            [`Jännite pienenee ${factor}-osaan.`, 'Kun virta I on vakio ja R kasvaa, U = RI kasvaa samassa suhteessa.']
          ], 'Virtalähde pitää virran vakiona; vastuksen jännite on U = RI.', 'Vakio I ja kasvava R tarkoittavat samassa suhteessa kasvavaa jännitettä.'),
          number(`Epäideaalisen jännitelähteen lähdejännite on ${uSrc} V ja sisäinen sarjavastus ${rInt} Ω. Mikä on napajännite, kun kuormana on ${rLoad} Ω? Anna kahden desimaalin tarkkuudella.`, uSrc * rLoad / (rInt + rLoad), 'V', 'Laske virta I = U/(R_s + R_L) ja napajännite U_napa = U − I · R_s = U · R_L/(R_s + R_L).', `U_napa = ${uSrc} · ${rLoad}/(${rInt} + ${rLoad}) ≈ ${f(uSrc * rLoad / (rInt + rLoad))} V.`, 0.011, [
            { value: uSrc, text: 'Annoit tyhjäkäyntijännitteen. Kuormitettuna osa jännitteestä jää sisäiseen sarjavastukseen.' }
          ]),
          number(`${iSrc} A virtalähde ja sen rinnalla oleva ${rPar} Ω vastus muunnetaan vastaavaksi jännitelähteeksi. Mikä on jännitelähteen arvo V_s?`, iSrc * rPar, 'V', 'Lähdemuunnoksessa V_s = I_s · R.', `V_s = ${iSrc} A · ${rPar} Ω = ${iSrc * rPar} V.`, 0.011, [
            { value: iSrc / rPar, text: 'Jaoit virran resistanssilla. Lähdemuunnoksessa V_s = I_s · R.' }
          ]),
          choice('Mikä seuraavista kytkennöistä on ideaalisilla lähteillä ristiriitainen (kielletty)?', 'Kaksi erisuurta ideaalista jännitelähdettä suoraan rinnan.', [
            ['Kaksi erisuurta ideaalista jännitelähdettä sarjassa.', 'Sarjaan kytkettyjen jännitelähteiden jännitteet lasketaan yhteen ilman ristiriitaa.'],
            ['Ideaalinen jännitelähde ja vastus rinnan.', 'Vastus ottaa jännitelähteestä virran I = U/R täysin sallitusti.']
          ], 'Rinnan olevien haarojen välillä on sama solmujännite.', 'Samaan solmupariin ei voi pakottaa samanaikaisesti kahta eri jännitettä.'),
          choice('Mitä lyhenne VCVS (Voltage-Controlled Voltage Source) tarkoittaa?', 'Jänniteohjattua jännitelähdettä (u = μuₓ).', [
            ['Jänniteohjattua virtalähdettä (i = gₘuₓ).', 'Jänniteohjattu virtalähde on VCCS (Voltage-Controlled Current Source).'],
            ['Virtaohjattua jännitelähdettä (u = rₘiₓ).', 'Virtaohjattu jännitelähde on CCVS (Current-Controlled Voltage Source).']
          ], 'Ensimmäinen osa kertoo ohjaavan suureen ja jälkimmäinen osa lähteen tyypin.', 'VCVS tuottaa jännitteen, joka on verrannollinen ohjaavaan jännitteeseen uₓ.')
        ]);
      }
      case 'divider': {
        const r1 = integer(1, 8), r2 = integer(1, 8), voltage = integer(6, 24), current = integer(2, 10);
        const rLoad = integer(2, 8);
        const rPar = (r2 * rLoad) / (r2 + rLoad);
        return selectTwo([
          number(`Kuormittamattomassa sarjajakajassa U = ${voltage} V, R₁ = ${r1} kΩ ja R₂ = ${r2} kΩ. Mikä on R₂:n yli oleva jännite? Anna kahden desimaalin tarkkuudella.`, voltage * r2 / (r1 + r2), 'V', 'U₂ = U · R₂/(R₁ + R₂). Kummankin vastuksen yksikkö on sama.', `U₂ = ${voltage} · ${r2}/(${r1} + ${r2}) ≈ ${f(voltage * r2 / (r1 + r2))} V.`, 0.011, [
            { value: voltage * r1 / (r1 + r2), text: 'Käytit osoittajassa vastusta R₁. Jännitejaossa mitattavan vastuksen R₂ arvo on osoittajassa.' }
          ]),
          number(`${current} A jakautuu rinnakkaisiin R₁ = ${r1} Ω ja R₂ = ${r2} Ω haaroihin. Mikä on R₁:n virta? Anna kahden desimaalin tarkkuudella.`, current * r2 / (r1 + r2), 'A', 'Virranjakosääntö: I₁ = I · R₂/(R₁ + R₂). Osoittajassa on toisen haaran vastus.', `I₁ = ${current} · ${r2}/(${r1} + ${r2}) ≈ ${f(current * r2 / (r1 + r2))} A.`, 0.011, [
            { value: current * r1 / (r1 + r2), text: 'Käytit osoittajassa oman haaran vastusta R₁. Kahden vastuksen virranjaossa osoittajassa on vastakkaisen haaran vastus R₂!' }
          ]),
          number(`Jännitejakajassa U = ${voltage} V ja R₁ = R₂ = ${r1} kΩ. Kun R₂:n rinnalle kytketään kuorma R_L = ${rLoad} kΩ, mikä on kuorman jännite? Anna kahden desimaalin tarkkuudella.`, voltage * rPar / (r1 + rPar), 'V', 'Laske ensin R₂:n ja R_L:n rinnankytkentä R₂∥R_L, ja käytä sitten jännitejakoa.', `R₂∥R_L ≈ ${f(rPar)} kΩ, joten U_L = ${voltage} · ${f(rPar)}/(${r1} + ${f(rPar)}) ≈ ${f(voltage * rPar / (r1 + rPar))} V.`, 0.011, [
            { value: voltage / 2, text: 'Annoit kuormittamattoman jakajan jännitteen. Kuorma R_L pienentää alahaaran resistanssia.' }
          ]),
          number(`${current} A virta jakautuu rinnakkaisiin R₁ = ${r1} Ω ja R₂ = ${r2} Ω haaroihin. Mikä on haaran R₂ virta I₂? Anna kahden desimaalin tarkkuudella.`, current * r1 / (r1 + r2), 'A', 'Virranjakosäännöllä I₂ = I · R₁/(R₁ + R₂).', `I₂ = ${current} · ${r1}/(${r1} + ${r2}) ≈ ${f(current * r1 / (r1 + r2))} A.`),
          choice('Mitä kuormitetun jännitejakajan ulostulojännitteelle tapahtuu, kun alahaaran rinnalle kytketään äärellinen kuormavastus R_L?', 'Ulostulojännite pienenee, koska alahaaran korvaava resistanssi R₂∥R_L on pienempi kuin R₂.', [
            ['Ulostulojännite pysyy tarkalleen samana kuin tyhjäkäynnillä.', 'Jännitejakaja ei ole ideaalinen jännitelähde; kuormavirta kulkee myös ylävastuksen R₁ läpi.'],
            ['Ulostulojännite kasvaa, koska piirissä on enemmän vastuksia.', 'Rinnalle kytketty kuorma pienentää alahaaran resistanssia ja siten sen jänniteosuutta.']
          ], 'Vertaa R₂∥R_L ja pelkkää R₂:ta jännitejakokaavassa.', 'Rinnakkaiskuorma pienentää alahaaran korvaavaa resistanssia, jolloin suurempi osa lähdejännitteestä jää R₁:n yli.'),
          choice('Kahden rinnakkaisen vastuksen virranjaossa R₁ on kolme kertaa niin suuri kuin R₂ (R₁ = 3R₂). Kuinka suuri osuus kokonaisvirrasta I kulkee pienemmän vastuksen R₂ kautta?', '3/4 kokonaisvirrasta (75 %).', [
            ['1/4 kokonaisvirrasta (25 %).', '1/4 kulkee suuremman vastuksen R₁ kautta; pienempi vastus R₂ saa suuremman virran.'],
            ['1/3 kokonaisvirrasta.', 'Nimittäjä on R₁ + R₂ = 3R₂ + R₂ = 4R₂, joten suhde on 3/4.']
          ], 'I₂ = I · R₁/(R₁ + R₂) = I · 3R₂/(4R₂).', 'Pienempi vastus saa kolme neljäsosaa virrasta ja kolme kertaa suurempi vastus yhden neljäsosan.')
        ]);
      }
      case 'delta': {
        const ab = integer(2, 8) * 10, bc = integer(2, 8) * 10, ca = integer(2, 8) * 10, sum = ab + bc + ca, star = integer(2, 15);
        return selectTwo([
          number(`Kolmiovastukset ovat R_AB = ${ab} Ω, R_BC = ${bc} Ω ja R_CA = ${ca} Ω. Mikä on vastaavan tähden A-haaran R_A? Anna kahden desimaalin tarkkuudella.`, ab * ca / sum, 'Ω', 'R_A = R_AB · R_CA/(R_AB + R_BC + R_CA).', `R_A = ${ab} · ${ca}/${sum} ≈ ${f(ab * ca / sum)} Ω.`, 0.011, [
            { value: bc * ca / sum, text: 'Käytit osoittajassa vastusta R_BC. Solmuun A liittyvät kolmiovastukset R_AB ja R_CA.' }
          ]),
          number(`Tasasuuren tähden jokainen haaravastus on ${star} Ω. Mikä on kukin vastus ulkoisesti vastaavassa tasasuuressa kolmiossa?`, 3 * star, 'Ω', 'Tasasuurella verkolla R_Δ = 3R_Y.', `R_Δ = 3 · ${star} = ${3 * star} Ω. Ulkoisten napaparien käyttäytyminen säilyy.`, 0.011, [
            { value: star / 3, text: 'Jaoit kolmella. Tähdestä kolmioon siirryttäessä R_Δ = 3R_Y.' }
          ]),
          number(`Tasasuuren kolmion jokainen vastus on ${3 * star} Ω. Mikä on vastaavan tähtikytkennän yksittäinen haaravastus R_Y?`, star, 'Ω', 'Tasasuurella verkolla R_Y = R_Δ / 3.', `R_Y = ${3 * star} / 3 = ${star} Ω.`, 0.011, [
            { value: 9 * star, text: 'Kerroit kolmella. Kolmiosta tähteen muunnettaessa vastus pienenee kolmasosaan: R_Y = R_Δ / 3.' }
          ]),
          number(`Kolmiovastukset ovat R_AB = ${ab} Ω, R_BC = ${bc} Ω ja R_CA = ${ca} Ω. Mikä on vastaavan tähden B-haaran R_B? Anna kahden desimaalin tarkkuudella.`, ab * bc / sum, 'Ω', 'Solmuun B liittyvät R_AB ja R_BC: R_B = R_AB · R_BC / (R_AB + R_BC + R_CA).', `R_B = ${ab} · ${bc}/${sum} ≈ ${f(ab * bc / sum)} Ω.`),
          number(`Tähtiverkon jokainen haaravastus on ${star} Ω. Mikä on resistanssi napojen A ja B välillä, kun napa C jätetään avoimeksi?`, 2 * star, 'Ω', 'Kun C on avoin, sen haarassa ei kulje virtaa ja A–B-välillä ovat sarjassa R_A ja R_B.', `R_AB(avoin C) = ${star} + ${star} = ${2 * star} Ω.`),
          choice('Milloin tähti–kolmiomuunnosta (Y–Δ) tarvitaan vastusverkon sieventämisessä?', 'Kun verkossa (esim. kuormitetussa siltakytkennässä) mitkään kaksi vastusta eivät ole puhtaasti sarjassa eivätkä rinnan.', [
            ['Vain vaihtovirtapiireissä; tasavirtapiirit ratkeavat aina pelkällä sarja- ja rinnankytkennällä.', 'Y–Δ-muunnos on keskeinen työkalu myös DC-siltakytkentöjen sieventämisessä.'],
            ['Muunnos muuttaa ulkoisten napojen virtoja, joten sitä saa käyttää vain likimääräisesti.', 'Y–Δ-muunnos on ulkoisten napojen A, B ja C kannalta täysin eksakti.']
          ], 'Tarkista ensin, onko verkon jokin vastuspari sarjassa tai rinnan.', 'Siltakytkennässä kolmion muuntaminen tähdeksi palauttaa verkon sarja- ja rinnankytkennöiksi.')
        ]);
      }
      case 'nodal': {
        const current = integer(1, 8), r1 = integer(1, 8), r2 = integer(1, 8), answer = current * r1 * r2 / (r1 + r2), source = integer(2, 15);
        const uKnown = integer(6, 24);
        return selectTwo([
          number(`Solmuun syötetään ${current} mA. Solmusta 0 V maahan on ${r1} kΩ ja ${r2} kΩ vastus rinnan. Mikä on solmujännite? Anna kahden desimaalin tarkkuudella.`, answer, 'V', 'KCL: v(1/R₁ + 1/R₂) = Iₛ. mA kertaa kΩ antaa voltteja.', `v = ${current} · (${r1} · ${r2}/(${r1} + ${r2})) ≈ ${f(answer)} V.`),
          choice(`${source} V ideaalinen jännitelähde on kahden tuntemattoman solmun välissä, plusnapa solmussa v₁. Mikä ehto kirjoitetaan supersolmun KCL:n lisäksi?`, `v₁ − v₂ = ${source} V`, [
            [`v₁ + v₂ = ${source} V`, 'Jännitelähde määrää solbupotentiaalien erotuksen, ei summaa.'],
            [`v₁ = v₂ = ${source} V`, 'Jos v₁ = v₂, solmujen välinen jännite olisi 0 V.']
          ], 'Jännitelähde määrää solmujen välisen potentiaalieron.', 'Plusnavan potentiaali on lähdejännitteen verran miinusnavan potentiaalia suurempi.'),
          number(`Tuntematon solmu v on kytketty R₁ = ${r1} Ω kautta ${uKnown} V solmuun ja R₂ = ${r2} Ω kautta 0 V maahan. Mikä on solmujännite v? Anna kahden desimaalin tarkkuudella.`, uKnown * r2 / (r1 + r2), 'V', 'Kirjoita KCL: (v − U)/R₁ + v/R₂ = 0.', `v = ${uKnown} · ${r2}/(${r1} + ${r2}) ≈ ${f(uKnown * r2 / (r1 + r2))} V.`),
          number(`Solmun v₁ potentiaali on ${source + 4} V ja solmun v₂ potentiaali on 4 V (molemmat suhteessa samaan maahan). Solmujen välissä on ${r1} Ω vastus. Kuinka suuri virta kulkee solmusta 1 solmuun 2? Anna kahden desimaalin tarkkuudella.`, source / r1, 'A', 'Haaravirta solmusta 1 solmuun 2 on (v₁ − v₂)/R.', `I = (${source + 4} − 4)/${r1} = ${f(source / r1)} A.`),
          choice(`Verkossa on ${r1 + 2} solmua. Kun yksi solmu valitaan vertailusolmuksi (0 V maa) eikä piirissä ole jännitelähteitä, kuinka monta riippumatonta KCL-solmuyhtälöä tarvitaan?`, `${r1 + 1} yhtälöä.`, [
            [`${r1 + 2} yhtälöä.`, 'Vertailusolmun potentiaali on määritelmän mukaan 0 V, joten sille ei kirjoiteta omaa yhtälöä.'],
            [`${r1} yhtälöä.`, 'Jokaiselle muulle kuin vertailusolmulle tarvitaan yksi yhtälö: N − 1 kappaletta.']
          ], 'Yksi solmu toimii 0 V vertailupisteenä.', 'N solmun verkossa on N − 1 tuntematonta solmujännitettä.'),
          choice('Miten solmujännitemenetelmässä kirjoitetaan vastushaaran poistuva virta solmusta v₁ solmuun v₂ vastuksen R läpi?', '(v₁ − v₂) / R', [
            ['(v₂ − v₁) / R', '(v₂ − v₁)/R on solmuun v₁ saapuva virta, ei sieltä poistuva virta.'],
            ['(v₁ + v₂) / R', 'Ohmin laissa käytetään solmupotentiaalien erotusta, ei summaa.']
          ], 'Poistuva virta kulkee tarkasteltavasta solmusta v₁ kohti naapurisolmua v₂.', 'Haaran potentiaaliero poistumissuuntaan on v₁ − v₂, joten virta on (v₁ − v₂)/R.')
        ]);
      }
      case 'mesh': {
        const r1 = integer(1, 6), r2 = integer(2, 8), rm = integer(1, 5), voltage = integer(5, 20);
        const determinant = (r1 + rm) * (r2 + rm) - rm * rm, i1 = voltage * (r2 + rm) / determinant, i2 = voltage * rm / determinant;
        const first = integer(4, 12) / 2, second = integer(1, 3) / 2;
        return selectTwo([
          number(`Kaksi myötäpäiväistä silmukkavirtaa toteuttavat ${r1 + rm}i₁ − ${rm}i₂ = ${voltage} ja −${rm}i₁ + ${r2 + rm}i₂ = 0. Vastukset ovat ohmeina ja jännite voltteina. Mikä on i₁? Anna kahden desimaalin tarkkuudella.`, i1, 'A', 'Ratkaise toisesta yhtälöstä i₂ = Rₘi₁/(R₂ + Rₘ), ja sijoita ensimmäiseen.', `i₁ = ${voltage} · ${r2 + rm}/(${r1 + rm} · ${r2 + rm} − ${rm}²) ≈ ${f(i1)} A.`),
          number(`Jaetussa haarassa i₁ = ${f(first)} A kulkee alaspäin ja i₂ = ${f(second)} A ylöspäin. Mikä on todellinen haaravirta alaspäin?`, first - second, 'A', 'Vastakkaisiin suuntiin kulkevat silmukkavirrat vähennetään: i = i₁ − i₂.', `i = ${f(first)} − ${f(second)} = ${f(first - second)} A.`, 0.011, [
            { value: first + second, text: 'Laskit silmukkavirrat yhteen. Kun silmukkavirrat kulkevat jaetussa haarassa vastakkaisiin suuntiin, ne vähennetään toisistaan.' }
          ]),
          number(`Kaksi myötäpäiväistä silmukkaa jakavat keskivastuksen Rₘ = ${rm} Ω, ja oikean silmukan ulkovastus on R₂ = ${r2} Ω. Mikä on oikean silmukan kokonaisresistanssi (kerroin termille i₂ oikean silmukan KVL-yhtälössä)?`, r2 + rm, 'Ω', 'Silmukan oman virran kerroin on kaikkien kyseiseen silmukkaan kuuluvien vastusten summa.', `R₂₂ = R₂ + Rₘ = ${r2} + ${rm} = ${r2 + rm} Ω.`),
          number(`Saman kahden silmukan piirissä (${r1 + rm}i₁ − ${rm}i₂ = ${voltage} ja −${rm}i₁ + ${r2 + rm}i₂ = 0) kuinka suuri on oikean silmukan virta i₂? Anna kahden desimaalin tarkkuudella.`, i2, 'A', 'Kun i₁ on ratkaistu, i₂ = Rₘi₁/(R₂ + Rₘ).', `i₂ = ${voltage} · ${rm}/(${r1 + rm} · ${r2 + rm} − ${rm}²) ≈ ${f(i2)} A.`),
          choice(`Kahden myötäpäiväisen silmukan (i₁ vasemmalla, i₂ oikealla) yhteisessä pystyhaarassa on ylöspäin osoittava ${first} A virtalähde. Mikä on silmukkavirtojen välinen pakkoehto?`, `i₂ − i₁ = ${first} A`, [
            [`i₁ − i₂ = ${first} A`, 'Myötäpäiväinen i₁ kulkee keskiharassa alaspäin ja i₂ ylöspäin, joten ylöspäin on i₂ − i₁.'],
            [`i₁ + i₂ = ${first} A`, 'Vastakkaisiin suuntiin kulkevien silmukkavirtojen vaikutus on erotus, ei summa.']
          ], 'Katso kumpaan suuntaan myötäpäiväiset i₁ ja i₂ kulkevat yhteisessä pystyhaarassa.', 'Vasen myötäpäiväinen i₁ kulkee keskellä alas ja oikea i₂ ylös, joten ylöspäin osoittava haaravirta on i₂ − i₁.'),
          choice('Miksi silmukkavirtamenetelmässä ei tarvitse kirjoittaa erillisiä KCL-solmuyhtälöitä?', 'Jokainen suljettu silmukkavirta saapuu jokaiseen solmuun yhtä suurena kuin poistuu siitä, joten KCL toteutuu automaattisesti.', [
            ['Koska KCL ei päde silmukkapiireissä.', 'KCL pätee aina; silmukkavirrat on määritelty niin, että ne toteuttavat KCL:n automaattisesti.'],
            ['Koska silmukoissa ei ole solmuja.', 'Piirissä on solmuja, mutta suljetut silmukkavirrat säilyttävät solmujen virtatasapainon.']
          ], 'Ajattele yhtä silmukkavirtaa kulkemassa solmun läpi.', 'Kun apumuuttujat ovat suljettuja silmukkavirtoja, jokainen niistä tuo ja vie solmusta saman virran.')
        ]);
      }
      case 'superposition': {
        const u2 = integer(2, 8), u1 = u2 + integer(3, 12), resistance = integer(2, 10), currentSource = random() < 0.5;
        const iA = integer(2, 6) / 2, iB = integer(2, 6) / 2;
        return selectTwo([
          number(`Sarjapiirissä ${u1} V lähde ja vastakkaiseen suuntaan kytketty ${u2} V lähde vaikuttavat ${resistance} Ω vastukseen. Mikä on virta suuremman lähteen ajamaan suuntaan? Anna kahden desimaalin tarkkuudella.`, (u1 - u2) / resistance, 'A', 'Summaa lähteiden etumerkilliset virtaosuudet: I = U₁/R − U₂/R.', `I = (${u1} − ${u2})/${resistance} ≈ ${f((u1 - u2) / resistance)} A.`, 0.011, [
            { value: (u1 + u2) / resistance, text: 'Laskit lähteet yhteen, vaikka ne vaikuttavat vastakkaisiin suuntiin.' }
          ]),
          choice(`Kerrostamismenetelmän osaratkaisussa nollaat riippumattoman ${currentSource ? 'virtalähteen' : 'jännitelähteen'}. Mikä korvaa sen?`, currentSource ? 'Avoin haara.' : 'Oikosulku.', [
            [currentSource ? 'Oikosulku.' : 'Avoin haara.', currentSource ? 'Oikosulku asettaisi jännitteen nollaksi, mutta virtalähteen nollaus tarkoittaa I = 0 A eli avointa haaraa.' : 'Avoin haara asettaisi virran nollaksi, mutta jännitelähteen nollaus tarkoittaa U = 0 V eli oikosulkua.'],
            ['Samanarvoinen vastus.', 'Riippumattoman lähteen sisäinen resistanssi pysyy mukana, mutta itse ideaalinen lähde korvataan oikosululla (U=0) tai avoimella haaralla (I=0).']
          ], currentSource ? 'Nollavirta tarkoittaa avointa haaraa.' : 'Nollajännite tarkoittaa ideaalista oikosulkua.', 'Vain riippumaton lähde nollataan. Ohjatut lähteet ja niiden ohjausehdot pysyvät mukana.'),
          number(`Lähde 1 yksinään synnyttää ${resistance} Ω vastukseen virran I₁ = ${f(iA)} A ja lähde 2 yksinään samansuuntaisen virran I₂ = ${f(iB)} A. Mikä on vastuksen todellinen teho P, kun molemmat lähteet ovat päällä? Anna kahden desimaalin tarkkuudella.`, resistance * (iA + iB) * (iA + iB), 'W', 'Laske ensin kokonaisvirta I = I₁ + I₂ ja vasta sitten teho P = RI². Älä summaa osatehoja!', `I = ${f(iA + iB)} A, joten P = ${resistance} · ${f(iA + iB)}² = ${f(resistance * (iA + iB) * (iA + iB))} W.`, 0.011, [
            { value: resistance * (iA * iA + iB * iB), text: 'Laskit osatehot RI₁² + RI₂² yhteen! Teho on epälineaarinen (P = RI²), joten summaa ensin virrat I = I₁ + I₂.' }
          ]),
          number(`Kaksi samansuuntaista sarjajännitelähdettä (${u1} V ja ${u2} V) syöttävät ${resistance} Ω vastusta. Mikä on kokonaisvirta? Anna kahden desimaalin tarkkuudella.`, (u1 + u2) / resistance, 'A', 'Samansuuntaiset virtaosuudet lasketaan yhteen: I = U₁/R + U₂/R.', `I = (${u1} + ${u2})/${resistance} ≈ ${f((u1 + u2) / resistance)} A.`),
          choice('Miten ohjattuja (riippuvia) lähteitä käsitellään kerrostamismenetelmän osapiireissä?', 'Ne jätetään aktiivisiksi jokaiseen osapiiriin, koska niiden arvo riippuu piirin muuttujista.', [
            ['Ne nollataan vuorotellen aivan kuten riippumattomat lähteet.', 'Ohjattua lähdettä ei saa nollata erikseen, sillä se muuttaa verkon efektiivisiä resistansseja.'],
            ['Ne poistetaan kokonaan kaikista osapiireistä.', 'Ohjattu lähde on osa lineaarisen verkon sisäistä rakennetta ja täytyy pitää mukana.']
          ], 'Ohjattu lähde ei ole ulkoinen heräte vaan osa lineaarista verkkoa.', 'Vain riippumattomat lähteet kytketään päälle yksi kerrallaan; ohjatut lähteet pysyvät mukana jokaisessa osaratkaisussa.'),
          choice('Miksi vastuksen tehoa P ei voi laskea summaamalla kunkin lähteen yksinään tuottamia tehoja P₁ + P₂?', 'Koska teho P = RI² riippuu virran neliöstä eikä ole lineaarinen suure.', [
            ['Koska vastus kuluttaa tehoa vain yhdestä lähteestä kerrallaan.', 'Molemmat lähteet vaikuttavat samanaikaisesti kokonaisvirtaan I = I₁ + I₂.'],
            ['Koska kerrostaminen pätee vain vaihtovirtapiireissä.', 'Kerrostaminen pätee kaikissa lineaarisissa DC- ja AC-piireissä jännitteille ja virroille.']
          ], 'Vertaa lausekkeita R(I₁ + I₂)² ja RI₁² + RI₂².', 'Neliöinnistä syntyy ristitermi 2RI₁I₂, joten teho täytyy aina laskea valmiista kokonaisvirrasta tai -jännitteestä.')
        ]);
      }
      case 'thevenin': {
        const voltage = integer(6, 30), resistance = integer(2, 12), load = integer(2, 12);
        return selectTwo([
          number(`Thévenin-mallissa V_Th = ${voltage} V ja R_Th = ${resistance} Ω. Mikä on vastaavan Norton-lähteen virta? Anna kahden desimaalin tarkkuudella.`, voltage / resistance, 'A', 'I_N = V_Th/R_Th. Norton-vastus on sama kuin Thévenin-vastus.', `I_N = ${voltage}/${resistance} ≈ ${f(voltage / resistance)} A.`, 0.011, [
            { value: voltage * resistance, text: 'Kerroit V_Th · R_Th. Oikosulkuvirta eli Norton-virta on I_N = V_Th / R_Th.' }
          ]),
          number(`Thévenin-lähteellä V_Th = ${voltage} V ja R_Th = ${resistance} Ω. Napojen välille liitetään R_L = ${load} Ω. Mikä on kuorman virta? Anna kahden desimaalin tarkkuudella.`, voltage / (resistance + load), 'A', 'Lähdevastus ja kuorma ovat sarjassa: I_L = V_Th/(R_Th + R_L).', `I_L = ${voltage}/(${resistance} + ${load}) ≈ ${f(voltage / (resistance + load))} A.`, 0.011, [
            { value: voltage / load, text: 'Unohdit Thévenin-vastuksen R_Th. Kuorman virtaa rajoittaa sarjaresistanssi R_Th + R_L.' }
          ]),
          number(`Thévenin-lähteellä V_Th = ${voltage} V ja R_Th = ${resistance} Ω. Napojen välille kytketään kuorma R_L = ${load} Ω. Mikä on kuorman napajännite U_L? Anna kahden desimaalin tarkkuudella.`, voltage * load / (resistance + load), 'V', 'Käytä jännitejakoa: U_L = V_Th · R_L/(R_Th + R_L).', `U_L = ${voltage} · ${load}/(${resistance} + ${load}) ≈ ${f(voltage * load / (resistance + load))} V.`),
          number(`Kaksinavan avoimen piirin jännite on V_oc = ${voltage} V ja napojen oikosulkuvirta on I_sc = ${f(voltage / resistance)} A. Mikä on Thévenin-vastus R_Th?`, resistance, 'Ω', 'R_Th = V_oc / I_sc.', `R_Th = ${voltage} V / ${f(voltage / resistance)} A = ${resistance} Ω.`),
          choice(`Nortonin ekvivalentissa I_N = ${f(voltage / resistance)} A ja sisäinen rinnakkaisvastus on R_N = ${resistance} Ω. Mikä on vastaavan Thévenin-mallin vastus R_Th?`, `${resistance} Ω (sama kuin R_N).`, [
            [`${f(1 / resistance, 3)} Ω (käänteisluku).`, 'Sekä Thévenin- että Norton-mallissa vastus on sama R_Th = R_N; vain sen kytkentä (sarja vs. rinnan) vaihtuu.'],
            [`${voltage} Ω.`, `${voltage} V on avoimen piirin jännite V_Th, ei resistanssi.`]
          ], 'Lähdemuunnoksessa resistanssin arvo säilyy samana.', 'Thévenin-vastus R_Th ja Norton-vastus R_N ovat yhtä suuret.'),
          choice('Miten Thévenin-jännite V_Th määritellään kuorman navoista A–B katsottuna?', 'Napojen A–B välisenä avoimen piirin jännitteenä, kun tarkasteltava kuorma on irrotettu.', [
            ['Jännitteenä napojen A–B välillä, kun kuorma on paikallaan.', 'Kuorma paikallaan mitattu jännite on kuormitettu napajännite U_L, joka on R_Th:n jännitehäviön verran pienempi.'],
            ['Jännitteenä, kun kaikki piirin riippumattomat lähteet on nollattu.', 'Kun lähteet nollataan, jännite on 0 V; lähteiden nollausta käytetään R_Th:n määrittämiseen.']
          ], 'Irrota kuorma ja tarkastele avoimia napoja A–B.', 'V_Th on kuorman irrotuksen jälkeinen tyhjäkäyntijännite V_oc.')
        ]);
      }
      case 'capacitor': {
        const capacitance = integer(1, 12), voltage = integer(2, 10);
        const rKohm = integer(2, 10), cUf = integer(2, 10), dvdt = integer(2, 8) * 100;
        return selectTwo([
          number(`Kondensaattorin C = ${capacitance} µF ja jännite U = ${voltage} V. Mikä on varastoitunut energia mikro-jouleina?`, 0.5 * capacitance * voltage * voltage, 'µJ', 'W_C = ½CU². Mikrofaradeista saadaan tällä kaavalla mikro-jouleja.', `W_C = ½ · ${capacitance} · ${voltage}² = ${f(0.5 * capacitance * voltage * voltage)} µJ.`, 0.011, [
            { value: capacitance * voltage * voltage, text: 'Unohdit kertoimen ½ energiakaavasta W_C = ½CU².' },
            { value: capacitance * voltage, text: 'Laskit varauksen Q = CU. Energia on W_C = ½CU².' }
          ]),
          choice(`Ideaalisen ${capacitance} µF kondensaattorin jännite on pysynyt ${voltage} V:ssa pitkän ajan. Mikä on sen virta?`, '0 A.', [
            [`${capacitance * voltage} A.`, 'Q = CU antaa varauksen mikro-coulombeina, ei virtaa. Vakiojännitteellä du/dt = 0, joten i = 0 A.'],
            ['Virta kasvaa koko ajan.', 'Kun jännite ei muutu, kondensaattoriin ei virtaa lisää varausta.']
          ], 'i = C du/dt. Vakiojännitteellä jännitteen derivaatta on nolla.', 'Kondensaattoriin voi olla varastoituneena varausta ja energiaa, vaikka sen hetkellinen virta on nolla.'),
          number(`RC-piirissä R = ${rKohm} kΩ ja C = ${cUf} µF. Mikä on piirin aikavakio τ millisekunteina?`, rKohm * cUf, 'ms', 'τ = RC. Kilo-ohmi (10³ Ω) kertaa mikrofaradi (10⁻⁶ F) on millisekunti (10⁻³ s).', `τ = ${rKohm} kΩ · ${cUf} µF = ${rKohm * cUf} ms.`),
          number(`${capacitance} µF kondensaattorin jännite nousee tasaisesti nopeudella du/dt = ${dvdt} V/s. Mikä on kondensaattorin virta milliampeereina?`, capacitance * dvdt / 1000, 'mA', 'i = C du/dt. Mikrofaradi (10⁻⁶ F) kertaa V/s antaa mikroampeereja; jaa tuhannella saadaksesi mA.', `i = ${capacitance} µF · ${dvdt} V/s = ${capacitance * dvdt} µA = ${f(capacitance * dvdt / 1000)} mA.`),
          number(`Kondensaattomatonta (u(0)=0 V) kondensaattoria ladataan ${voltage} V lähteestä vastuksen kautta. Mikä on kondensaattorin jännite yhden aikavakion (t = τ) kuluttua? Anna kahden desimaalin tarkkuudella.`, voltage * (1 - Math.exp(-1)), 'V', 'Käytä latausyhtälöä u_C(τ) = U(1 − e⁻¹) ≈ 0,632 · U.', `u_C(τ) = ${voltage} · (1 − e⁻¹) ≈ ${f(voltage * (1 - Math.exp(-1)))} V.`),
          choice('Mikä suure ei voi muuttua epäjatkuvasti (hyppäyksenomaisesti) äärellisellä virralla kondensaattorissa?', 'Kondensaattorin jännite u_C(t).', [
            ['Kondensaattorin virta i_C(t).', 'Kondensaattorin virta voi muuttua hyppäyksenomaisesti heti kytkimen kääntyessä, mutta jännite u_C on jatkuva.'],
            ['Vastuksen jännite u_R(t).', 'Vastuksen jännite u_R = Ri seuraa suoraan virran hyppäystä.']
          ], 'Katso yhtälöä i = C du/dt: ääretön du/dt vaatisi äärettömän virran.', 'Kondensaattorin varaus ja jännite muuttuvat jatkuvasti: u_C(0⁺) = u_C(0⁻).')
        ]);
      }
      case 'inductor': {
        const inductance = integer(1, 12), current = integer(1, 6);
        const lMh = integer(10, 80), rOhm = integer(2, 10), didt = integer(5, 25) * 10;
        return selectTwo([
          number(`Ideaalisen kelan L = ${inductance} mH ja virta I = ${current} A. Mikä on energia millijouleina?`, 0.5 * inductance * current * current, 'mJ', 'W_L = ½LI². Millihenryistä saadaan tällä kaavalla millijouleja.', `W_L = ½ · ${inductance} · ${current}² = ${f(0.5 * inductance * current * current)} mJ.`, 0.011, [
            { value: inductance * current * current, text: 'Unohdit kertoimen ½ energiakaavasta W_L = ½LI².' }
          ]),
          choice(`${inductance} mH ideaalisen kelan virta pysyy ${current} A:ssa. Mikä on kelan jännite?`, '0 V.', [
            [`${inductance * current} V.`, 'Kun virta ei muutu, di/dt = 0 ja u = L di/dt = 0 V.'],
            ['Jännite kasvaa virran pysyessä samana.', 'Ideaalinen kela tarvitsee jännitteen vain virran muuttamiseen, ei vakiovirran ylläpitämiseen.']
          ], 'u = L di/dt. Vakiovirran derivaatta on nolla.', 'Vakiovirralla ideaalisen kelan jännite on nolla. Varastoitunut energia voi silti olla positiivinen.'),
          number(`RL-piirissä L = ${lMh} mH ja R = ${rOhm} Ω. Mikä on piirin aikavakio τ millisekunteina?`, lMh / rOhm, 'ms', 'RL-piirin aikavakio on τ = L/R. Millihenry jaettuna ohmilla antaa millisekunteja.', `τ = ${lMh} mH / ${rOhm} Ω = ${f(lMh / rOhm)} ms.`, 0.011, [
            { value: lMh * rOhm, text: 'Kerroit L · R. RL-piirin aikavakio on τ = L/R.' }
          ]),
          number(`${inductance} mH kelan virta muuttuu nopeudella di/dt = ${didt} A/s. Mikä on kelan itseinduktiojännite voltteina?`, inductance * didt / 1000, 'V', 'u = L di/dt. Muunna millihenryt henryiksi (jaa tuhannella).', `u = (${inductance} · 10⁻³ H) · ${didt} A/s = ${f(inductance * didt / 1000)} V.`),
          choice('Miten ideaalinen kela käyttäytyy tasavirtavakiotilassa (kun kytkennästä on kulunut pitkä aika, t ≫ τ)?', 'Oikosulkuna (u_L = 0 V).', [
            ['Avoimena piirinä (i_L = 0 A).', 'Avoin piiri DC-vakiotilassa on kondensaattorin ominaisuus, ei kelan.'],
            ['Jännitelähteenä, jonka jännite kasvaa.', 'Tasavirralla di/dt = 0, joten kelan jännite on 0 V.']
          ], 'Tasavirtavakiotilassa virran muutosnopeus di/dt = 0.', 'Kun di/dt = 0, kelan jännite u = L di/dt = 0 V, joten ideaalinen kela vastaa oikosulkua.'),
          choice('Miksi virtaa kuljettavan kelan piirin nopea katkaiseminen synnyttää kytkimeen suuren jännitepiikin?', 'Koska suuri negatiivinen di/dt tekee jännitteestä u = L di/dt hetkellisesti hyvin suuren.', [
            ['Koska kelan induktanssi L muuttuu äärettömäksi.', 'Induktanssi L on vakio, mutta virran nopea pudotus tekee derivaatasta di/dt erittäin suuren.'],
            ['Koska kela toimii kondensaattorina.', 'Ilmiö johtuu kelan magneettikentän energiasta ja kaavasta u = L di/dt.']
          ], 'Tarkastele kaavaa u = L di/dt, kun Δt on hyvin pieni.', 'Kelan virta pyrkii säilymään jatkuvana; äkillinen katkaisu aiheuttaa suuren muutosnopeuden di/dt ja korkean jännitteen.')
        ]);
      }
      case 'phasors': {
        const scale = integer(1, 8), real = integer(1, 12), imaginary = integer(1, 12);
        const freq = pick([25, 50, 60, 100, 200]), rms = integer(2, 12) * 10;
        return selectTwo([
          number(`RMS-jänniteosoitin on ${3 * scale} + j${4 * scale} V. Mikä on sen itseisarvo?`, 5 * scale, 'V', '|U| = √(Re(U)² + Im(U)²).', `|U| = √(${3 * scale}² + ${4 * scale}²) = ${5 * scale} V.`, 0.011, [
            { value: 7 * scale, text: 'Laskit reaali- ja imaginaariosat suoraan yhteen. Osoittimen itseisarvo lasketaan Pythagoraan lauseella: √(Re² + Im²).' }
          ]),
          choice(`Mikä on kompleksiluvun ${real} + j${imaginary} kompleksikonjugaatti?`, `${real} − j${imaginary}`, [
            [`−${real} + j${imaginary}`, 'Vaihdoit reaaliosan etumerkin. Kompleksikonjugaatti vaihtaa vain imaginaariosan etumerkin.'],
            [`−${real} − j${imaginary}`, 'Tämä on vastaluku −z. Kompleksikonjugaatti pitää reaaliosan ennallaan ja vaihtaa vain j-termin etumerkin.']
          ], 'Kompleksikonjugaatti muuttaa vain imaginaariosan etumerkin.', `(${real} + j${imaginary})* = ${real} − j${imaginary}.`),
          number(`Sinimuotoisen jännitteen tehollisarvo (RMS) on ${rms} V. Mikä on sen huippuarvo û? Anna kahden desimaalin tarkkuudella.`, rms * Math.SQRT2, 'V', 'Siniaallolle û = √2 · U_RMS.', `û = √2 · ${rms} V ≈ ${f(rms * Math.SQRT2)} V.`, 0.02, [
            { value: rms / Math.SQRT2, text: 'Jaoit luvulla √2. Huippuarvo on tehollisarvoa suurempi: û = √2 · U_RMS.' }
          ]),
          number(`Vaihtojännitteen taajuus on f = ${freq} Hz. Mikä on sen kulmataajuus ω radiaaneina sekunnissa? Pyöristä lähimpään kokonaislukuun.`, 2 * Math.PI * freq, 'rad/s', 'ω = 2πf.', `ω = 2π · ${freq} ≈ ${f(2 * Math.PI * freq, 0)} rad/s.`, 1),
          choice('Miten osoitin (phasor) muuttuu, kun aikatasossa otetaan sinimuotoisen suureen derivaatta d/dt (tai kerrotaan yksiköllä jω)?', 'Osoittimen pituus kerrotaan ω:lla ja sen vaihekulma kääntyy +90° (vastapäivään).', [
            ['Osoittimen vaihekulma kääntyy −90° (myötäpäivään).', 'Kerroin −j eli 1/(jω) kääntää osoitinta −90°; kerroin +jω kääntää +90°.'],
            ['Osoittimen vaihekulma ei muutu, vain pituus kerrotaan ω:lla.', 'Imaginaariyksikkö j = 1∠90° kääntää vaihetta +90°.']
          ], 'Muista Eulerin kaavasta j = e^(j90°).', 'Kertominen tekijällä jω kasvattaa amplitudia kertoimella ω ja lisää vaihekulmaan +90°.'),
          number(`Osoitin on U = ${real}∠0° V. Mikä on osoittimen jU vaihekulma asteina?`, 90, '°', 'Kerroin j vastaa +90° vaiheensiirtoa.', `j · (${real}∠0°) = ${real}∠90° V, joten vaihekulma on 90°.`)
        ]);
      }
      case 'impedance': {
        const scale = integer(1, 6), voltage = integer(6, 30), inductive = random() < 0.5;
        const omega = integer(2, 10) * 100, lMh = integer(5, 25);
        return selectTwo([
          number(`Sinimuotoisen lähteen U = ${voltage} V RMS ja kuorman Z = ${3 * scale} + j${4 * scale} Ω. Mikä on virran RMS-itseisarvo? Anna kahden desimaalin tarkkuudella.`, voltage / (5 * scale), 'A', '|I| = |U|/|Z| ja |Z| = √(R² + X²).', `|Z| = ${5 * scale} Ω, joten |I| = ${voltage}/${5 * scale} ≈ ${f(voltage / (5 * scale))} A.`, 0.011, [
            { value: voltage / (7 * scale), text: 'Laskit |Z| = R + X. Impedanssin itseisarvo on √(R² + X²) = ' + (5 * scale) + ' Ω.' }
          ]),
          choice(`Kuorman Z = ${3 * scale} ${inductive ? '+' : '−'} j${4 * scale} Ω ja lähdejännitteen vaihe on 0°. Miten virran vaihe vertautuu jännitteeseen?`, inductive ? 'Virta laahaa jännitteestä.' : 'Virta edistää jännitettä.', [
            [inductive ? 'Virta edistää jännitettä.' : 'Virta laahaa jännitteestä.', inductive ? 'Induktiivisessa kuormassa (+jX) jännite edistää virtaa eli virta laahaa.' : 'Kapasitiivisessa kuormassa (−jX) virta edistää jännitettä.'],
            ['Virta ja jännite ovat samassa vaiheessa.', 'Sama vaihe toteutuu vain silloin, kun kokonaisreaktanssi X = 0.']
          ], 'I = U/Z: virran vaihe on jännitteen vaihe miinus impedanssin vaihe.', inductive ? 'Positiivisen reaktanssin vaihe on positiivinen, joten virran vaihe on negatiivinen.' : 'Negatiivisen reaktanssin vaihe on negatiivinen, joten virran vaihe on positiivinen.'),
          number(`Kelan induktanssi on L = ${lMh} mH ja kulmataajuus ω = ${omega} rad/s. Mikä on kelan induktiivinen reaktanssi X_L ohmeina?`, omega * lMh / 1000, 'Ω', 'X_L = ωL. Muunna millihenryt henryiksi (jaa tuhannella).', `X_L = ${omega} · (${lMh} · 10⁻³) = ${f(omega * lMh / 1000)} Ω.`),
          number(`Sarjassa on vastus R = ${3 * scale} Ω, kela X_L = ${6 * scale} Ω ja kondensaattori X_C = ${2 * scale} Ω. Mikä on sarjakytkennän impedanssin itseisarvo |Z|?`, 5 * scale, 'Ω', 'Kokonaisreaktanssi on X = X_L − X_C ja |Z| = √(R² + X²).', `X = ${6 * scale} − ${2 * scale} = ${4 * scale} Ω, joten |Z| = √(${3 * scale}² + ${4 * scale}²) = ${5 * scale} Ω.`),
          choice('Miten ideaalisen kondensaattorin reaktanssin itseisarvo |X_C| = 1/(ωC) muuttuu, kun taajuus kaksinkertaistuu?', 'Se puolittuu.', [
            ['Se kaksinkertaistuu.', 'Kaksinkertaistuminen koskee kelan reaktanssia X_L = ωL; kondensaattorilla ω on nimittäjässä.'],
            ['Se pysyy vakiona.', 'Vain ideaalisen vastuksen resistanssi R on taajuudesta riippumaton.']
          ], 'Katso kaavaa |X_C| = 1/(2πfC).', 'Kun taajuus f kasvaa kaksinkertaiseksi, kapasitiivinen reaktanssi 1/(2πfC) puolittuu.'),
          choice('Mikä on impedanssin Z käänteisluvun Y = 1/Z nimi ja yksikkö?', 'Admittanssi, yksikkö siemens (S).', [
            ['Reaktanssi, yksikkö ohmi (Ω).', 'Reaktanssi X on impedanssin imaginaariosa Z = R + jX.'],
            ['Induktanssi, yksikkö henry (H).', 'Induktanssi on kelan ominaisuus; impedanssin käänteisluku on admittanssi Y (S).']
          ], 'Kuten konduktanssi G = 1/R tasavirralla, yleinen AC-käänteissuure on Y = 1/Z.', 'Admittanssi Y = 1/Z = G + jB kuvaa vaihtovirtapiirin johtokykyä, ja sen yksikkö on siemens (S).')
        ]);
      }
      case 'filters': {
        const resistance = integer(1, 8), capacitance = pick([10, 22, 47, 100, 220]), frequency = 1e6 / (2 * Math.PI * resistance * capacitance), lowpass = random() < 0.5;
        const uIn = integer(4, 20);
        return selectTwo([
          number(`RC-suodattimessa R = ${resistance} kΩ ja C = ${capacitance} nF. Mikä on rajataajuus? Pyöristä lähimpään hertsiin.`, frequency, 'Hz', 'f_c = 1/(2πRC). Muunna kΩ ohmeiksi ja nF faradeiksi.', `f_c = 10⁶/(2π · ${resistance} · ${capacitance}) ≈ ${f(frequency, 0)} Hz.`, 1),
          choice(`Sarja-RC-piiristä halutaan ${lowpass ? 'alipäästö' : 'ylipäästö'}suodatin. Mistä ulostulojännite otetaan?`, lowpass ? 'Kondensaattorin yli.' : 'Vastuksen yli.', [
            [lowpass ? 'Vastuksen yli.' : 'Kondensaattorin yli.', lowpass ? 'Vastuksen yli otettu jännite vaimenee matalilla taajuuksilla ja toimii ylipäästösuodattimena.' : 'Kondensaattorin yli otettu jännite vaimenee korkeilla taajuuksilla ja toimii alipäästösuodattimena.'],
            ['Aina koko R- ja C-sarjakytkennän yli.', 'Koko sarjakytkennän yli näkyy suoraan tulojännite U_in.']
          ], lowpass ? 'Kondensaattorin jännite vaimenee taajuuden kasvaessa.' : 'Vastuksen jännite jää pieneksi matalalla taajuudella.', lowpass ? 'Kondensaattorin yli otettu ulostulo läpäisee matalia taajuuksia.' : 'Vastuksen yli otettu ulostulo läpäisee korkeita taajuuksia.'),
          number(`Ensimmäisen kertaluvun RC-suodattimen tulojännite on ${uIn} V RMS. Kuinka suuri on ulostulojännite rajataajuudella f = f_c? Anna kahden desimaalin tarkkuudella.`, uIn / Math.SQRT2, 'V', 'Rajataajuudella |H(jω_c)| = 1/√2 ≈ 0,7071.', `U_out = ${uIn} / √2 ≈ ${f(uIn / Math.SQRT2)} V.`, 0.02, [
            { value: uIn / 2, text: 'Rajataajuudella teho puolittuu, mutta jännite on U_in / √2 ≈ 0,707 · U_in, ei puolet!' }
          ]),
          number('Mikä on ensimmäisen kertaluvun RC-alipäästösuodattimen vaihesiirto ∠H(jω) asteina rajataajuudella ω = ω_c (anna etumerkillinen arvo)?', -45, '°', 'H(jω_c) = 1/(1 + j), jonka nimittäjän kulma on +45°.', '∠H(jω_c) = −arctan(1) = −45°.', 0.1, [
            { value: 45, text: 'Alipäästösuodattimessa ulostulojännite laahaa tulojännitteestä, joten vaihe on negatiivinen (−45°).' }
          ]),
          choice('Mikä on ensimmäisen kertaluvun RC-suodattimen vaimenemisen jyrkkyys estokaistalla (kun f ≫ f_c alipäästöllä)?', '−20 dB dekadia kohti (kymmenkertaista taajuutta kohti).', [
            ['−3 dB dekadia kohti.', '−3 dB on vaimennus itse rajataajuudella f_c, ei estokaistan kaltevuus.'],
            ['−60 dB dekadia kohti.', '−20 dB/dekadi vastaa ensimmäisen kertaluvun suodatinta; −60 dB/dekadi vaatisi kolmannen kertaluvun suodattimen.']
          ], 'Kun taajuus kymmenkertaistuu estokaistalla, |H| pienenee kymmenesosaan.', '20 · log₁₀(1/10) = −20 dB dekadia kohti.'),
          choice('Miten sarja-RL-piiristä (vastus R ja kela L sarjassa) saadaan alipäästösuodatin?', 'Ottamalla ulostulojännite vastuksen R yli.', [
            ['Ottamalla ulostulojännite kelan L yli.', 'Kelan reaktanssi ωL kasvaa taajuuden mukana, joten kelan yli otettu jännite toimii ylipäästösuodattimena.'],
            ['RL-piirillä voi tehdä vain ylipäästösuodattimia.', 'Matalilla taajuuksilla kelan jännitehäviö on pieni ja lähes koko jännite näkyy vastuksen R yli.']
          ], 'Mieti kumpi komponentti päästää matalat taajuudet läpi.', 'Matalalla taajuudella X_L = ωL → 0, jolloin tulojännite näkyy vastuksen R yli.')
        ]);
      }
      case 'resonance': {
        const inductance = pick([5, 10, 20, 40]), capacitance = pick([10, 25, 50, 100]), omega = 1 / Math.sqrt(inductance * 1e-3 * capacitance * 1e-6), voltage = integer(5, 24), resistance = integer(2, 12);
        return selectTwo([
          number(`Sarja-RLC-piirissä L = ${inductance} mH ja C = ${capacitance} µF. Mikä on resonanssin kulmataajuus ω₀? Pyöristä lähimpään rad/s.`, omega, 'rad/s', 'ω₀ = 1/√(LC). Käytä henryjä ja faradeja.', `ω₀ = 1/√(LC) ≈ ${f(omega, 0)} rad/s.`, 1),
          number(`Sarja-RLC on resonanssissa. U = ${voltage} V RMS ja R = ${resistance} Ω. Mikä on lähdevirran RMS-itseisarvo? Anna kahden desimaalin tarkkuudella.`, voltage / resistance, 'A', 'Resonanssissa sarjapiirin reaktanssit kumoutuvat: Z = R.', `|I| = ${voltage}/${resistance} ≈ ${f(voltage / resistance)} A.`),
          number(`Sarja-RLC-piiri on resonanssissa: R = ${resistance} Ω ja X_L = X_C = ${3 * resistance} Ω. Mikä on piirin kokonaisimpedanssin itseisarvo |Z| resonanssitaajuudella?`, resistance, 'Ω', 'Resonanssissa X_L − X_C = 0, joten Z = R + j0 = R.', `|Z| = R = ${resistance} Ω.`, 0.011, [
            { value: 7 * resistance, text: 'Kelan ja kondensaattorin reaktanssit ovat vastakkaismerkkiset (+jX_L ja −jX_C) ja kumoavat toisensa resonanssissa.' }
          ]),
          number(`Sarja-RLC-piirin resonanssissa lähdejännite on ${voltage} V, vastus R = ${resistance} Ω ja reaktanssi X_L = X_C = ${2 * resistance} Ω. Kuinka suuri jännite on kelan yli resonanssissa?`, 2 * voltage, 'V', 'Resonanssivirta on I = U/R ja kelan jännite U_L = X_L · I = (X_L/R) · U.', `I = ${f(voltage / resistance)} A, joten U_L = ${2 * resistance} · ${f(voltage / resistance)} = ${2 * voltage} V.`),
          choice('Minkä luonteinen sarja-RLC-piirin kokonaisimpedanssi Z = R + j(ωL − 1/(ωC)) on, kun taajuus on resonanssitaajuutta suurempi (ω > ω₀)?', 'Induktiivinen (X > 0, jännite edistää virtaa).', [
            ['Kapasitiivinen (X < 0, virta edistää jännitettä).', 'Sarja-RLC on kapasitiivinen resonanssitaajuuden alapuolella (ω < ω₀), missä 1/(ωC) > ωL.'],
            ['Puhtaasti resistiivinen kaikilla taajuuksilla.', 'Impedanssi on puhtaasti resistiivinen vain tarkalleen resonanssitaajuudella ω = ω₀.']
          ], 'Kun ω > ω₀, kumpi termeistä ωL ja 1/(ωC) on suurempi?', 'Kun ω > ω₀, kelan reaktanssi ωL on suurempi kuin kondensaattorin 1/(ωC), joten kokonaisreaktanssi on positiivinen (induktiivinen).'),
          choice('Miten ideaalisen rinnakkais-LC-haaran kokonaisimpedanssi käyttäytyy resonanssitaajuudella ω₀ = 1/√(LC)?', 'Kokonaisimpedanssi kasvaa äärettömäksi (avoin piiri ulkoiselle lähteelle), vaikka L- ja C-haaroissa kiertää keskinäinen virta.', [
            ['Kokonaisimpedanssi menee nollaan (oikosulku).', 'Nollaimpedanssi resonanssissa on sarja-LC-piirin ominaisuus, ei rinnakkais-LC-piirin.'],
            ['Sekä kelan että kondensaattorin haaravirrat menevät nollaan.', 'Kelan ja kondensaattorin haaravirrat ovat yhtä suuret mutta vastakkaisvaiheiset, joten vain niiden summa (ulkoinen virta) on nolla.']
          ], 'Kelan ja kondensaattorin admittanssit ovat +jωC ja −j/(ωL).', 'Rinnakkaisresonanssissa B_C + B_L = 0, joten kokonaisadmittanssi Y = 0 ja ulkoinen virta kumoutuu.')
        ]);
      }
      case 'acpower': {
        const voltage = pick([24, 48, 120, 230]), current = integer(1, 8), factor = pick([0.6, 0.8]), reactive = integer(1, 12) * 50;
        const sVal = integer(1, 6) * 5, pVal = 3 * (sVal / 5), qVal = 4 * (sVal / 5);
        return selectTwo([
          number(`Sinimuotoisella kuormalla U = ${voltage} V RMS, I = ${current} A RMS ja cosφ = ${f(factor)}. Mikä on pätöteho?`, voltage * current * factor, 'W', 'P = U_RMS I_RMS cosφ.', `P = ${voltage} · ${current} · ${f(factor)} = ${f(voltage * current * factor)} W.`, 0.011, [
            { value: voltage * current, text: 'Laskit näennäistehon S = UI. Pätöteho saadaan kertomalla tehokertoimella: P = UI cosφ.' }
          ]),
          choice(`Induktiivisen kuorman loisteho on +${reactive} var. Ideaalinen rinnakkaiskondensaattori kompensoi sen tarkasti, kun jännite ja kuorman pätöteho pysyvät samoina. Mitä lähteeltä otetulle virralle tapahtuu?`, 'Lähdevirran RMS-arvo pienenee.', [
            ['Kuorman pätöteho muuttuu nollaksi.', 'Kondensaattori kompensoi vain loistehon Q; kuorman tekemä hyötytyö eli pätöteho P säilyy ennallaan.'],
            ['Lähdevirran RMS-arvo kasvaa.', 'Kun loisteho kumotaan, näennäisteho S = P ja lähdevirta I = S/U pienenee minimiinsä.']
          ], 'Kondensaattorin negatiivinen loisteho kumoaa kuorman positiivisen loistehon.', 'Lähteen loisteho poistuu. Sama pätöteho voidaan siirtää pienemmällä lähdevirran RMS-arvolla.'),
          number(`Kuorman pätöteho on P = ${pVal} kW ja loisteho Q = ${qVal} kvar. Mikä on näennäisteho S kilovolttiampeereina (kVA)?`, sVal, 'kVA', 'Tehokolmiosta S = √(P² + Q²).', `S = √(${pVal}² + ${qVal}²) = ${sVal} kVA.`, 0.011, [
            { value: pVal + qVal, text: 'Laskit P + Q suoraan yhteen. Pätö- ja loisteho ovat 90° kulmassa, joten S = √(P² + Q²).' }
          ]),
          number(`Kuorman pätöteho on P = ${pVal} kW ja näennäisteho S = ${sVal} kVA. Mikä on tehokerroin cosφ? Anna kahden desimaalin tarkkuudella.`, pVal / sVal, '', 'cosφ = P / S.', `cosφ = ${pVal} / ${sVal} = ${f(pVal / sVal)}.`),
          choice('Mikä on puhtaasti induktiivisen ideaalisen kelan vastaanottama keskimääräinen pätöteho P ja loisteho Q?', 'P = 0 W ja Q > 0 var.', [
            ['P > 0 W ja Q = 0 var.', 'P > 0 ja Q = 0 kuuluu puhtaalle vastukselle, ei ideaaliselle kelalle.'],
            ['P = 0 W ja Q < 0 var.', 'Negatiivinen loisteho Q < 0 kuuluu kondensaattorille; kela ottaa positiivista loistehoa Q > 0.']
          ], 'Ideaalisen kelan vaihekulma on φ = +90°, jolloin cos(90°) = 0 ja sin(90°) = 1.', 'Ideaalinen kela ei muunna energiaa lämmöksi (P = 0), vaan vaihtaa magneettikentän energiaa lähteen kanssa (Q > 0).'),
          choice('Miksi kompleksisen tehon kaavassa S = U · I* käytetään virran kompleksikonjugaattia I*?', 'Jotta pätötehon ja loistehon kulma φ = φ_u − φ_i määräytyy jännitteen ja virran vaihe-erosta.', [
            ['Jotta näennäistehon itseisarvo |S| kasvaisi kaksinkertaiseksi.', 'Kompleksikonjugaatti ei muuta osoittimen itseisarvoa: |I*| = |I|.'],
            ['Koska virta on aina imaginaarinen suure.', 'Osoittimen vaihe riippuu ajanhetken valinnasta; konjugaatti varmistaa, että kulma on vaihe-ero φ_u − φ_i.']
          ], 'Tarkastele tuloa (U∠φ_u) · (I∠−φ_i) = UI∠(φ_u − φ_i).', 'Konjugaatti tuottaa vaihe-eron φ = φ_u − φ_i, jolloin Re(S) = P ja Im(S) = Q.')
        ]);
      }
      case 'matching': {
        const voltage = integer(6, 24), resistance = integer(2, 12), real = integer(1, 10), imaginary = integer(1, 10);
        return selectTwo([
          number(`DC-verkossa V_Th = ${voltage} V ja R_Th = ${resistance} Ω. Kuormavastuksen arvo voidaan valita vapaasti. Mikä on suurin kuormateho? Anna kahden desimaalin tarkkuudella.`, voltage * voltage / (4 * resistance), 'W', 'Maksimi saadaan, kun R_L = R_Th. P_max = V_Th²/(4R_Th).', `P_max = ${voltage}²/(4 · ${resistance}) ≈ ${f(voltage * voltage / (4 * resistance))} W.`, 0.011, [
            { value: voltage * voltage / resistance, text: 'Unohdit nimittäjän kertoimen 4. Tehosovituksessa kuorman jännite on V_Th/2, joten P_max = V_Th²/(4R_Th).' },
            { value: voltage * voltage / (2 * resistance), text: 'Tuo on koko piirin teho (R_Th + R_L). Kuorman osuus on puolet siitä: P_max = V_Th²/(4R_Th).' }
          ]),
          choice(`AC-verkon Z_Th = ${real} + j${imaginary} Ω. Sekä kuorman resistanssi että reaktanssi voidaan valita. Mikä kuorma maksimoi pätötehon?`, `${real} − j${imaginary} Ω`, [
            [`${real} + j${imaginary} Ω`, 'Samanmerkkinen reaktanssi kasvattaisi kokonaisreaktanssia 2X_Th:ksi; reaktanssit pitää kumota vastakkaismerkkisellä reaktanssilla.'],
            [`${2 * real} Ω`, 'Puhtaasti resistiivinen kuorma ei kumoa lähdereaktanssia +j' + imaginary + ' Ω.']
          ], 'Kompleksinen tehosovitus: Z_L = Z_Th*.', 'Kuorman resistanssi on lähteen resistanssin suuruinen, ja sen reaktanssi kumoaa lähteen reaktanssin.'),
          number(`DC-lähteen sisäinen vastus on R_Th = ${resistance} Ω. Kun kuorma sovitetaan maksimiteholle (R_L = ${resistance} Ω), kuinka monta prosenttia lähteen luovuttamasta kokonaistehosta päätyy kuormaan (hyötysuhde η)?`, 50, '%', 'Kun R_L = R_Th, molemmissa vastuksissa kuluu yhtä suuri teho.', 'η = R_L / (R_Th + R_L) = 1/2 = 50 %.', 0.1),
          number(`AC-lähteen Z_Th = ${3 * real} + j${4 * real} Ω. Jos kuormaksi saa valita vain puhtaan vastuksen R_L (ilman reaktanssia), mikä R_L maksimoi kuorman pätötehon?`, 5 * real, 'Ω', 'Kun kuorman reaktanssia ei voi säätää (X_L = 0), maksimiteho saadaan arvolla R_L = |Z_Th| = √(R_Th² + X_Th²).', `R_L = |Z_Th| = √(${3 * real}² + ${4 * real}²) = ${5 * real} Ω.`, 0.011, [
            { value: 3 * real, text: 'Kun X_L = 0 on lukittu eikä lähdereaktanssia voi kumota, optimi on R_L = |Z_Th|, ei R_Th.' }
          ]),
          number(`AC-lähteen V_Th = ${voltage} V RMS ja Z_Th = ${resistance} + j${imaginary} Ω. Kuorma on konjugaattisovitettu Z_L = ${resistance} − j${imaginary} Ω. Mikä on kuorman maksimipätöteho P_max? Anna kahden desimaalin tarkkuudella.`, voltage * voltage / (4 * resistance), 'W', 'Konjugaattisovituksessa reaktanssit kumoutuvat ja P_max = V_Th²/(4R_Th).', `P_max = ${voltage}²/(4 · ${resistance}) ≈ ${f(voltage * voltage / (4 * resistance))} W.`),
          choice('Miksi sähköverkon jakelumuuntajissa ja pistorasioissa EI käytetä tehosovitusta R_L = R_Th?', 'Koska silloin puolet energiasta menisi hukkaan lämmöksi lähdevastuksessa ja napajännite putoaisi puoleen.', [
            ['Koska tehosovitus toimii vain tasavirralla.', 'Tehosovitus toimii myös vaihtovirralla (Z_L = Z_Th*), mutta tehonsiirrossa tavoitellaan korkeaa hyötysuhdetta R_L ≫ R_Th.'],
            ['Koska R_L = R_Th estää virran kulun kokonaan.', 'R_L = R_Th antaa suuren virran, mutta 50 % hyötysuhde on energiaverkossa kelvoton.']
          ], 'Vertaa tehonsiirron hyötysuhdetta η = R_L/(R_Th + R_L) ja signaalitehon maksimointia.', 'Energiansiirrossa halutaan R_Th ≪ R_L (hyötysuhde lähes 100 %), kun taas heikoilla mittaus- ja radiosignaaleilla maksimoidaan vastaanotettu teho.')
        ]);
      }
      case 'transformer': {
        const ratio = integer(2, 10), voltage = pick([48, 120, 230]), current = integer(1, 8), rLoad = integer(2, 10);
        return selectTwo([
          number(`Ideaalisen muuntajan N₁/N₂ = ${ratio} ja ensiöjännite on ${voltage} V RMS. Mikä on toisiojännitteen itseisarvo? Anna kahden desimaalin tarkkuudella.`, voltage / ratio, 'V', 'U₂ = U₁/(N₁/N₂).', `U₂ = ${voltage}/${ratio} ≈ ${f(voltage / ratio)} V RMS.`, 0.011, [
            { value: voltage * ratio, text: 'Kerroit kierrossuhteella. Kun N₁/N₂ > 1, toisiojännite on ensiöjännitettä pienempi: U₂ = U₁ / (N₁/N₂).' }
          ]),
          number(`Ideaalisen muuntajan N₁/N₂ = ${ratio}. Toision kuormavirran RMS-itseisarvo on ${current} A. Mikä on ensiövirran RMS-itseisarvo? Anna kahden desimaalin tarkkuudella.`, current / ratio, 'A', 'Virtojen itseisarvot ovat kierrossuhteen käänteisessä suhteessa: I₁ = I₂/(N₁/N₂).', `I₁ = ${current}/${ratio} ≈ ${f(current / ratio)} A. Ideaalinen muuntaja säilyttää tehon.`, 0.011, [
            { value: current * ratio, text: 'Kerroit kierrossuhteella. Tehon säilyminen U₁I₁ = U₂I₂ vaatii, että korkeamman jännitteen puolella (ensiössä) virta on pienempi: I₁ = I₂ / (N₁/N₂).' }
          ]),
          number(`Ideaalisen muuntajan muuntosuhde on N₁/N₂ = ${ratio} ja toisiossa on kuormavastus R_L = ${rLoad} Ω. Mikä on ensiöpuolelta nähty heijastunut resistanssi R_in?`, ratio * ratio * rLoad, 'Ω', 'Impedanssi muuntuu kierrossuhteen neliöllä: R_in = (N₁/N₂)² R_L.', `R_in = ${ratio}² · ${rLoad} = ${ratio * ratio * rLoad} Ω.`, 0.011, [
            { value: ratio * rLoad, text: 'Kerroit pelkällä muuntosuhteella N₁/N₂. Koska jännite skaalautuu suhteessa n ja virta suhteessa 1/n, resistanssi skaalautuu neliöllisesti: n²R_L.' }
          ]),
          choice('Mitä kytkettyjen kelojen ja muuntajan käämien pistemerkinnät (•) kertovat?', 'Käämien keskinäisen käämintäsuunnan ja indusoituvien jännitteiden samanvaiheiset navat.', [
            ['Sen navan, joka täytyy aina kytkeä suojamaahan.', 'Pistemerkintä kuvaa magneettista kytkentää ja vaihesuuntaa, ei maadoitusta.'],
            ['Kumpi käämi on ensiö ja kumpi toisio.', 'Molemmat käämit merkitään pisteellä; pisteet osoittavat samanvaiheiset navat.']
          ], 'Samaan suuntaan suhteessa pisteisiin muuttuva magneettivuo indusoi samanvaiheisen jännitteen.', 'Kun kummankin käämin jännite mitataan pisteellä merkittyyn napaan, indusoituneet jännitteet ovat samassa vaiheessa.'),
          choice('Mitä tapahtuu muuntajan toisiojännitteelle pitkän ajan kuluessa, jos ensiökäämiin syötetään vakio tasajännite (DC)?', 'Toisioon ei indusoidu vakiotilassa jännitettä (U₂ = 0 V), koska magneettivuo ei muutu ajan mukana.', [
            ['Tasajännite muuntuu normaalisti kaavalla U₂ = (N₂/N₁)U₁.', 'Faradayn induktiolaki vaatii muuttuvan magneettivuon dΦ/dt; vakiovuo ei indusoi jännitettä.'],
            ['Toisiojännite kasvaa rajatta.', 'Vakio tasavirta tuottaa muuttumattoman vuon, jolloin dΦ/dt = 0 ja U₂ = 0 V.']
          ], 'Muuntaja perustuu Faradayn induktiolakiin u = N dΦ/dt.', 'Ilman ajan suhteen muuttuvaa virtaa ja magneettivuota toisioon ei indusoidu jännitettä.'),
          number(`Ideaalisen muuntajan toisiokuorma ottaa pätötehon P₂ = ${voltage * current} W. Kuinka suuri pätöteho P₁ syötetään ensiöön?`, voltage * current, 'W', 'Ideaalinen muuntaja on häviötön, joten P₁ = P₂.', `P₁ = P₂ = ${voltage * current} W.`)
        ]);
      }
      case 'opamp': {
        const resistance = integer(1, 6) * 5, gain = integer(2, 5), voltage = integer(1, 6) / 4;
        return selectTwo([
          number(`Ideaalinen invertoiva vahvistin toimii lineaarisella alueella ±15 V syötöillä. R_in = ${resistance} kΩ, R_f = ${resistance * gain} kΩ ja v_in = ${f(voltage)} V. Mikä on v_out?`, -gain * voltage, 'V', 'Invertoivan kytkennän vahvistus on −R_f/R_in.', `v_out = −(${resistance * gain}/${resistance}) · ${f(voltage)} = ${f(-gain * voltage)} V. Tulos on syöttörajojen sisällä.`, 0.011, [
            { value: gain * voltage, text: 'Unohdit miinusmerkin! Invertoiva vahvistin kääntää etumerkin: v_out = −(R_f/R_in)v_in.' },
            { value: (1 + gain) * voltage, text: 'Käytit ei-invertoivan vahvistimen kaavaa (1 + R_f/R_g). Invertoivan vahvistimen kerroin on −R_f/R_in.' }
          ]),
          choice(`Vahvistimen laskettu ulostulo olisi ${16 + gain} V, mutta sen syöttörajat ovat ±15 V. Voiko ideaalisen lineaarisen takaisinkytkentämallin ehtoa v₊ = v₋ edelleen käyttää?`, 'Ei: vaadittu ulostulo on syöttörajojen ulkopuolella.', [
            ['Kyllä: v₊ = v₋ pätee aina.', 'Virtuaalinen oikosulku v₊ = v₋ syntyy vain silloin, kun lähtö pystyy ohjaamaan takaisinkytkentää kyllästymättä.'],
            ['Kyllä: syöttörajat vaikuttavat vain tulovirtaan.', 'Syöttörajat rajoittavat suoraan lähtöjännitettä v_out.']
          ], 'Virtuaalinen oikosulku edellyttää toimivaa negatiivista takaisinkytkentää ja lineaarista toimintaa.', 'Kun ulostulo kyllästyy, lineaarisen mallin käyttöedellytys ei täyty.'),
          number(`Ei-invertoivassa operaatiovahvistinkytkennässä R_g = ${resistance} kΩ, R_f = ${resistance * gain} kΩ ja v_in = ${f(voltage)} V (käyttöjännitteet ±15 V). Mikä on ulostulojännite v_out?`, (1 + gain) * voltage, 'V', 'Ei-invertoivan vahvistimen vahvistus on A_v = 1 + R_f/R_g.', `v_out = (1 + ${resistance * gain}/${resistance}) · ${f(voltage)} = ${1 + gain} · ${f(voltage)} = ${f((1 + gain) * voltage)} V.`, 0.011, [
            { value: gain * voltage, text: 'Unohdit termin +1! Ei-invertoivan vahvistimen vahvistus on 1 + R_f/R_g.' }
          ]),
          number(`Ideaalisen invertoivan vahvistimen plus-tulo on kytketty 0 V maahan (v₊ = 0 V), ja vahvistin toimii lineaarisella alueella. Mikä on miinus-tulon potentiaali v₋ voltteina?`, 0, 'V', 'Negatiivinen takaisinkytkentä pitää tulot samassa potentiaalissa: v₋ = v₊ (virtuaalimaa).', 'Virtuaalisen oikosulun vuoksi v₋ = v₊ = 0 V.'),
          number(`Jänniteseuraimen (puskurivahvistimen, R_f = 0 Ω ja R_g = ∞) tulojännite on ${f(voltage * 4)} V. Mikä on sen ulostulojännite v_out?`, voltage * 4, 'V', 'Jänniteseuraimessa v_out = v_in (vahvistus A_v = 1).', `v_out = v_in = ${f(voltage * 4)} V.`),
          choice('Mitkä ovat ideaalisen operaatiovahvistimen kaksi perussääntöä lineaarisella toiminta-alueella (negatiivisella takaisinkytkennällä)?', 'Tulovirrat ovat nollia (i₊ = i₋ = 0) ja tulojen välinen jännite-ero on nolla (v₊ = v₋).', [
            ['Ulostulovirta on nolla (i_out = 0) ja tulojännite on nolla.', 'Operaatiovahvistimen lähtö pystyy syöttämään virtaa takaisinkytkentään ja kuormaan; nollia ovat tulovirrat i₊ ja i₋.'],
            ['Tulovastus on nolla ja lähtövastus ääretön.', 'Ideaalisen operaatiovahvistimen tulovastus on ääretön (i₊=i₋=0) ja lähtövastus nolla.']
          ], 'Tarkastele tulojen sisäänmenovastusta ja suurta avoimen silmukan vahvistusta.', 'Ääretön tuloimpedanssi antaa i₊ = i₋ = 0, ja negatiivinen takaisinkytkentä pitää v₊ = v₋.')
        ]);
      }
      case 'threephase': {
        const phase = pick([50, 100, 120, 230]), line = pick([200, 400]), current = integer(2, 16), factor = pick([0.6, 0.8, 1]);
        const power = Math.sqrt(3) * line * current * factor / 1000;
        return selectTwo([
          number(`Symmetrisen tähtikuorman vaihejännite on ${phase} V RMS. Mikä on pääjännite? Pyöristä lähimpään volttiin.`, Math.sqrt(3) * phase, 'V', 'Tähtikytkennässä U_L = √3 U_φ.', `U_L = √3 · ${phase} ≈ ${f(Math.sqrt(3) * phase, 0)} V.`, 1, [
            { value: 3 * phase, text: 'Kerroit kolmella. 120° vaihe-eron vuoksi pääjännite on U_L = √3 · U_φ, ei 3 · U_φ.' }
          ]),
          number(`Symmetrisessä kolmivaihejärjestelmässä pääjännite U_L = ${line} V RMS, johtovirta I_L = ${current} A RMS ja cosφ = ${f(factor)}. Mikä on kokonaispätöteho kilowatteina? Anna kahden desimaalin tarkkuudella.`, power, 'kW', 'P = √3 U_L I_L cosφ. Jaa wattitulos tuhannella.', `P = √3 · ${line} · ${current} · ${f(factor)}/1000 ≈ ${f(power)} kW.`, 0.011, [
            { value: 3 * line * current * factor / 1000, text: 'Käytit kerrointa 3 pääjännitteen ja johtovirran kanssa. Pääsuureilla P = √3 · U_L · I_L · cosφ.' }
          ]),
          number(`Symmetrisen kolmiokuorman (Δ) kunkin haaran vaihevirta on I_φ = ${current} A RMS. Mikä on syöttöjohtimen johtovirta I_L? Anna kahden desimaalin tarkkuudella.`, Math.sqrt(3) * current, 'A', 'Kolmiokytkennässä johtovirta on I_L = √3 · I_φ.', `I_L = √3 · ${current} ≈ ${f(Math.sqrt(3) * current)} A.`, 0.02, [
            { value: current, text: 'Tähtikytkennässä I_L = I_φ, mutta kolmiokytkennässä solmusta haarautuu kaksi vaihetta: I_L = √3 · I_φ.' }
          ]),
          number(`Symmetrisen tähtikytketyn (Y) kuorman kunkin vaiheen virta on ${current} A RMS, ja vaiheet ovat 120° vaihe-erossa. Kuinka suuri virta kulkee nollajohtimessa I_N?`, 0, 'A', 'Kolmen yhtä suuren, 120° vaihe-erossa olevan osoittimen summa on nolla.', 'I_N = I₁ + I₂ + I₃ = 0 A.'),
          choice('Kolme identtistä vastusta R kytketään samaan kolmivaiheverkkoon ensin tähteen (Y) ja sitten kolmioon (Δ). Miten kokonaispätöteho muuttuu kolmiokytkennässä tähtikytkentään verrattuna?', 'Kolmiokytkennän teho on 3-kertainen tähtikytkentään verrattuna.', [
            ['Teho pysyy samana molemmissa kytkennöissä.', 'Kolmiossa jokainen vastus saa koko pääjännitteen U_L = √3 · U_φ, jolloin kunkin vastuksen teho U²/R kolminkertaistuu.'],
            ['Kolmiokytkennän teho on √3-kertainen.', 'Jännite vastuksen yli kasvaa √3-kertaiseksi, joten teho P ∝ U² kasvaa (√3)² = 3-kertaiseksi.']
          ], 'Tähdessä vastuksen yli on U_L/√3, kolmiossa suoraan U_L.', 'Koska P = 3 · U_vaihe² / R ja kolmiossa U_vaihe on √3-kertainen, teho kasvaa 3-kertaiseksi.'),
          choice('Mikä on symmetrisen kolmivaihejärjestelmän vaihejännitteiden välinen vaihe-ero?', '120° (eli 2π/3 radiaania).', [
            ['90° (eli π/2 radiaania).', 'Symmetrisessä kolmivaihejärjestelmässä täysi 360° jakautuu tasan kolmeen osaan: 360°/3 = 120°.'],
            ['60° (eli π/3 radiaania).', 'Vaiheet ovat 360°/3 = 120° erossa toisistaan (0°, −120° ja +120°).']
          ], 'Jaa täysi jakso 360° kolmen vaiheen kesken.', 'Vaihejännitteet ovat 120° vaihesiirrossa toisiinsa nähden, jolloin niiden hetkellinen summa on aina nolla.')
        ]);
      }
    }
  }

  const STORAGE_V1 = 'piiri.progress.v1';
  const STORAGE_V2 = 'piiri.progress.v2';
  const KNOWN_KEYS = ['completed', 'masters', 'current', 'started', 'theme', 'examSeeds', 'activeExam', 'pet', 'reviews'];
  const rewards = Object.freeze([
    Object.freeze({ id: 'classic', name: 'Klassinen', threshold: 0, description: 'Vaalea opiskelupöytä. Käytössä heti.' }),
    Object.freeze({ id: 'copper', name: 'Kupari', threshold: 60, description: 'Lämmin kupariteema avautuu 60 oppimispisteellä.' }),
    Object.freeze({ id: 'scope', name: 'Oskilloskooppi', threshold: 180, description: 'Mittalaitteiden vihreä teema avautuu 180 oppimispisteellä.' }),
    Object.freeze({ id: 'night', name: 'Yö', threshold: 360, description: 'Tumma opiskelutila avautuu 360 oppimispisteellä.' })
  ]);
  const catalogs = new WeakMap();
  let latestCatalog = ALL_IDS;
  const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const unique = values => [...new Set(values)];
  const validInteger = (value, maximum, fallback = 0) => Number.isSafeInteger(value) && value >= 0 && value <= maximum ? value : fallback;
  const shortString = (value, maximum) => typeof value === 'string' ? value.slice(0, maximum) : '';

  function points(data) {
    const completed = unique(Array.isArray(data?.completed) ? data.completed.filter(id => typeof id === 'string' && latestCatalog.includes(id)) : []);
    const masters = unique(Array.isArray(data?.masters) ? data.masters.filter(id => completed.includes(id)) : []);
    return 20 * completed.length + 10 * masters.length;
  }

  function canUse(theme, data) {
    const reward = rewards.find(item => item.id === theme);
    return Boolean(reward && points(data) >= reward.threshold);
  }

  function sanitizeActiveExam(raw, ids, completed, masters) {
    if (!isRecord(raw) || !ids.includes(raw.id) || !completed.includes(raw.id) || !Number.isSafeInteger(raw.seed) || raw.seed < 0) return null;
    const feedback = isRecord(raw.feedback) && ['correct', 'wrong'].includes(raw.feedback.kind)
      ? { kind: raw.feedback.kind, text: shortString(raw.feedback.text, 4000) } : null;
    const attempts = validInteger(raw.attempts, 100000);
    const hint = raw.hint === true, solution = raw.solution === true;
    const assisted = raw.assisted !== false || hint || solution || attempts > 0;
    return {
      id: raw.id, seed: raw.seed >>> 0,
      index: validInteger(raw.index, 2), correct: validInteger(raw.correct, 2), assisted,
      finished: raw.finished === true, rewarded: raw.rewarded === true && raw.finished === true && masters.includes(raw.id),
      selection: Number.isInteger(raw.selection) && raw.selection >= 0 && raw.selection < 10 ? raw.selection : null,
      input: shortString(raw.input, 200), feedback, hint, solution, attempts
    };
  }

  function sanitizeReviews(raw, ids, completed) {
    const out = {};
    if (!isRecord(raw)) return out;
    for (const id of completed) {
      if (!ids.includes(id) || !isRecord(raw[id])) continue;
      const due = Number(raw[id].due);
      const level = validInteger(raw[id].level, 4, 0);
      if (Number.isFinite(due) && due >= 0) out[id] = { due: Math.round(due), level };
    }
    return out;
  }

  function sanitize(raw, ids, legacy = false) {
    raw = isRecord(raw) ? raw : {};
    const completed = unique(Array.isArray(raw.completed) ? raw.completed.filter(id => typeof id === 'string' && ids.includes(id)) : []);
    const masters = legacy ? [] : unique(Array.isArray(raw.masters) ? raw.masters.filter(id => completed.includes(id)) : []);
    let current = typeof raw.current === 'string' ? ids.indexOf(raw.current) : raw.current;
    if (legacy && Number.isInteger(raw.current)) {
      const originalId = ORIGINAL_IDS[raw.current];
      current = originalId ? ids.indexOf(originalId) : 0;
    }
    current = validInteger(current, Math.max(0, ids.length - 1));
    const reviews = legacy ? {} : sanitizeReviews(raw.reviews, ids, completed);
    const data = { completed, masters, current, started: raw.started === true || completed.length > 0 || masters.length > 0 || current > 0, theme: 'classic', examSeeds: {}, activeExam: null, reviews };
    if (!legacy && isRecord(raw.examSeeds)) {
      for (const id of ids) {
        const seed = raw.examSeeds[id];
        if (Number.isSafeInteger(seed) && seed >= 0) data.examSeeds[id] = seed >>> 0;
      }
    }
    data.pet = {
      fed: completed.length && isRecord(raw.pet) ? unique(Array.isArray(raw.pet.fed) ? raw.pet.fed.filter(id => masters.includes(id)) : []) : [],
      hatchSeen: completed.length > 0 && isRecord(raw.pet) && raw.pet.hatchSeen === true
    };
    if (!legacy) data.activeExam = sanitizeActiveExam(raw.activeExam, ids, completed, masters);
    if (!legacy && canUse(raw.theme, data)) data.theme = raw.theme;
    return data;
  }

  function recordReview(data, id, success, nowMs = Date.now()) {
    if (!isRecord(data) || !Array.isArray(data.completed) || !data.completed.includes(id)) return null;
    if (!isRecord(data.reviews)) data.reviews = {};
    const prev = data.reviews[id];
    const level = success ? Math.min(4, (prev ? validInteger(prev.level, 4, 0) + 1 : 0)) : 0;
    const due = Math.round(nowMs + REVIEW_DAYS[level] * DAY_MS);
    data.reviews[id] = { due, level };
    return data.reviews[id];
  }

  function dueReviews(data, nowMs = Date.now()) {
    if (!isRecord(data) || !Array.isArray(data.completed)) return [];
    const reviews = isRecord(data.reviews) ? data.reviews : {};
    return data.completed.filter(id => {
      const entry = reviews[id];
      return !entry || entry.due <= nowMs;
    });
  }

  function importData(storage, rawInput, knownIds = ALL_IDS) {
    try {
      const parsed = typeof rawInput === 'string' ? JSON.parse(rawInput) : rawInput;
      if (!isRecord(parsed) || !KNOWN_KEYS.some(key => key in parsed)) return null;
      const ids = unique(Array.isArray(knownIds) ? knownIds.filter(id => typeof id === 'string' && id.length > 0) : ALL_IDS);
      latestCatalog = ids.length ? ids : ALL_IDS;
      const clean = sanitize(parsed, latestCatalog);
      if (storage && typeof storage === 'object') {
        catalogs.set(storage, latestCatalog);
        try { storage.setItem(STORAGE_V2, JSON.stringify(clean)); } catch {}
      }
      return clean;
    } catch {
      return null;
    }
  }

  function read(storage, key) {
    try {
      const value = storage.getItem(key);
      if (!value) return null;
      const parsed = JSON.parse(value);
      return isRecord(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  function catalogFor(storage) {
    return storage && typeof storage === 'object' && catalogs.has(storage) ? catalogs.get(storage) : latestCatalog;
  }

  function save(storage, data) {
    try {
      const ids = catalogFor(storage);
      latestCatalog = ids;
      const clean = sanitize(data, ids);
      const previous = read(storage, STORAGE_V2);
      const previousExam = sanitizeActiveExam(previous?.activeExam, ids, clean.completed, clean.masters);
      if (clean.activeExam && previousExam && clean.activeExam.id === previousExam.id && clean.activeExam.seed === previousExam.seed) {
        clean.activeExam.assisted ||= previousExam.assisted;
        clean.activeExam.rewarded ||= previousExam.rewarded;
      }
      storage.setItem(STORAGE_V2, JSON.stringify(clean));
      return true;
    } catch {
      return false;
    }
  }

  function load(storage, knownIds = ALL_IDS) {
    const ids = unique(Array.isArray(knownIds) ? knownIds.filter(id => typeof id === 'string' && id.length > 0) : ALL_IDS);
    latestCatalog = ids.length ? ids : ALL_IDS;
    if (storage && typeof storage === 'object') catalogs.set(storage, latestCatalog);
    const current = read(storage, STORAGE_V2);
    if (current) return sanitize(current, latestCatalog);
    const legacy = read(storage, STORAGE_V1);
    const migrated = sanitize(legacy, latestCatalog, true);
    if (legacy) save(storage, migrated);
    return migrated;
  }

  window.PIIRI_ASSESSMENT = Object.freeze({ generate });
  window.PIIRI_PROGRESS = Object.freeze({ load, save, importData, recordReview, dueReviews, points, rewards, canUse });
})();
