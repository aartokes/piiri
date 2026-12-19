'use strict';

(() => {
  const blue = 'var(--blue,#316ae3)';
  const green = 'var(--green,#16876a)';
  const orange = 'var(--orange,#ca7818)';
  const route = (path, current, color = blue, referenceCurrent) => ({
    path,
    current,
    ac: false,
    color,
    ...(referenceCurrent === undefined ? {} : { referenceCurrent })
  });

  window.PIIRI_FLOW_ROUTES = {
    power: (p, m) => ({
      routes: [route('M85 65 H445 V225 H85 Z', m.i)],
      note: 'Sama virta kulkee koko sarjapiirissä. Lähde syöttää energiaa ja vastus vastaanottaa sitä; virta ei kulu vastuksessa.'
    }),

    sources: (p, m) => ({
      routes: [route('M100 65 H440 V225 H100 Z', m.i)],
      note: p.mode === 'dependent'
        ? 'Ohjatun lähteen määräämä virta on gₘuₓ. Ohjausjännite uₓ määrää lähteen arvon; se ei ole tähän kuormasilmukkaan piirretty virtahaara.'
        : p.mode === 'current'
          ? 'Virtalähde määrää saman virran koko kuormasilmukkaan. Kuormavastus määrää tarvittavan napajännitteen.'
          : 'Jännitelähteen arvo pysyy samana. Kuormavastuksen kasvaessa koko silmukan virta pienenee.'
    }),

    divider: (p, m) => {
      if (p.mode === 'current') {
        return {
          routes: [
            route('M300 225 H95 V65 H300', m.i),
            route('M300 65 V225', m.i1),
            route('M300 65 H470 V225 H300', m.i2, green)
          ],
          note: 'Lähdevirta jakautuu kahteen vastushaaraan ja yhdistyy paluureitillä. I₁ + I₂ = I; pienempi vastus saa suuremman virran.'
        };
      }
      if (p.load === 'on') {
        return {
          routes: [
            route('M75 225 V65 H345', m.i),
            route('M345 65 V225', m.i2),
            route('M345 65 H500 V225 H345', m.il, green),
            route('M345 225 H75', m.i)
          ],
          note: 'R₁:n virta jakautuu R₂:n ja kuorman kesken. Paluureitillä virrat yhdistyvät jälleen. Kuormitus muuttaa sekä jakajan jännitettä että lähdevirtaa.'
        };
      }
      return {
        routes: [route('M75 65 H345 V225 H75 Z', m.i)],
        note: 'Kuorma on irrotettu. Sama virta kulkee R₁:n ja R₂:n läpi; vastusten jännitteet jakautuvat resistanssien suhteessa.'
      };
    },

    delta: (p, m) => ({
      routes: [],
      note: 'Tähän vastusverkkoon ei ole kytketty lähdettä tai testijännitettä, joten siinä ei kulje virtaa. Tähti–kolmiomuunnos vertaa verkkojen ulkoista resistanssia; näyttö ei oleta kuvitteellista mittausvirtaa.'
    }),

    nodal: (p, m) => ({
      routes: [
        route('M340 220 H75 V65 H340', m.i1),
        route('M340 65 V220', m.i2, green),
        route('M340 220 H510 V65 H340', p.is, orange)
      ],
      note: m.i1 < 0
        ? 'Solmun jännite ylittää jännitelähteen jännitteen, joten R₁:n virta kulkee viitenuolen vastaisesti takaisin lähteeseen. Kirchhoffin laki pätee edelleen: I₁ + Iₛ = I₂.'
        : 'R₁:n virta ja virtalähteen syöttämä virta saapuvat samaan solmuun. R₂:n kautta poistuva virta on niiden summa: I₁ + Iₛ = I₂.'
    }),

    mesh: (p, m) => ({
      routes: [
        route('M300 225 H70 V65 H300', m.i1),
        route('M300 65 V225', m.im, orange),
        route('M300 65 H530 V225 H300', m.i2, green)
      ],
      note: 'Pisteet näyttävät komponenttien todelliset haaravirrat. R₁:ssä kulkee i₁ ja R₂:ssa i₂. Yhteisessä Rₘ:ssa kulkee vain i₁ − i₂; silmukkavirrat ovat laskennan apumuuttujia.'
    }),

    superposition: (p, m) => ({
      routes: [route('M90 65 H465 V225 H90 Z', m.i)],
      note: m.i < 0
        ? 'Valitun lähdetilanteen virta on negatiivinen, joten liike kulkee pysyvän viitenuolen vastaisesti. Nollattu jännitelähde on johdin; virta kulkee myös sen kautta.'
        : m.i === 0
          ? 'Lähteiden vaikutukset kumoavat toisensa: kokonaisvirta on nolla, joten liikettä ei ole. Erilliset virtaosuudet voivat silti olla nollasta poikkeavia.'
          : 'Liike näyttää juuri valitun lähdetilanteen virran. Nollattu jännitelähde on johdin. Molempien lähteiden yhteisvaikutuksessa virtaosuudet summataan etumerkkeineen.'
    }),

    thevenin: (p, m) => p.mode === 'norton'
      ? {
        routes: [
          route('M280 225 H90 V65 H280', m.in),
          route('M280 65 V225', m.ul / p.rth, orange),
          route('M280 65 H440 V225 H280', m.i, green)
        ],
        note: 'Norton-lähteen virta jakautuu sisäiseen vastukseen ja kuormaan. Kuormavirta säilyy samana kuin Thévenin-mallissa, vaikka lähdemallin sisäinen virta on erilainen.'
      }
      : {
        routes: [route('M90 65 H440 V225 H90 Z', m.i)],
        note: 'Thévenin-mallin lähde, sisäinen sarjavastus ja kuorma kuljettavat samaa virtaa. Sama kuormavirta saadaan myös Norton-mallista.'
      },

    capacitor: (p, m) => p.mode === 'energy'
      ? {
        routes: [],
        note: 'Kondensaattorissa on vakiojännite ja varastoitua energiaa. DC-vakiotilassa du/dt = 0 ja virta on nolla, joten pisteet eivät liiku.'
      }
      : {
        routes: [
          route('M58 110.5 V65 H240 V130.5', m.i, blue, p.u / p.r),
          route('M240 144.5 V210 H58 V164.5', m.i, blue, p.u / p.r)
        ],
        note: 'Latausvirta pienenee muodossa (U/R)e^(−t/τ), vaikka kondensaattorin jännite kasvaa. Johtimien virta päättyy levyihin: varauksenkuljettajat eivät kulje ideaalisen kondensaattorin eristeen läpi.'
      },

    inductor: (p, m) => p.mode === 'energy'
      ? {
        routes: [route('M85 65 H430 V225 H85 Z', m.i)],
        note: 'Kelassa kulkee vakioinen virta ja siihen liittyy varastoitua magneettista energiaa. Ideaalisen kelan jännite on silloin nolla; nollajännite ei tarkoita nollavirtaa.'
      }
      : {
        routes: [route('M58 65 H240 V210 H58 Z', m.i, blue, p.u / p.r)],
        note: 'RL-kytkennässä virta alkaa nollasta ja nousee kohti U/R-arvoa. Hetkellä τ se on noin 63,2 % loppuvirrasta. Sarjapiirin virta on sama vastuksessa, kelassa ja lähdehaarassa.'
      }
  };
})();

(() => {
  const blue = 'var(--blue,#316ae3)';
  const green = 'var(--green,#16876a)';
  const orange = 'var(--orange,#ca7818)';
  const deg = radians => radians * 180 / Math.PI;
  const route = (path, current, ac, phaseDeg = 0, color = blue) => ({
    path, current, ac, phaseDeg, color
  });
  const result = (routes, note) => ({
    routes: routes.filter(r => Number.isFinite(r.current) && Math.abs(r.current) > 1e-12 && Number.isFinite(r.phaseDeg)),
    note
  });

  window.PIIRI_FLOW_AC = {
    phasors: () => result([], 'Tässä näkymässä ei ole virtapiiriä: osoitin ja kosiniaalto esittävät jännitettä. Niihin ei lisätä virran kulkua.'),

    impedance: (p, m) => result([
      route('M70 65 H490 V225 H70 Z', m.i, true, m.phaseDeg)
    ], 'Sama sarjavirta kulkee R-, L- ja C-komponenttien läpi. Suunta vaihtuu kosinijakson mukana; vaihe on virran vaihe suhteessa lähdejännitteeseen. Kondensaattorin kohdalla pisteet esittävät piirivirtaa, eivät elektronien kulkua eristeen läpi.'),

    filters: (p, m) => {
      const q = p.ratio;
      const current = p.u / p.r * q / Math.hypot(1, q);
      const phaseDeg = deg(Math.atan2(1, q));
      return result([
        route('M50 65 H255 V215 H50 Z', current, true, phaseDeg)
      ], 'Pisteet näyttävät sarja-RC-piirin virtaa. Virta edistää lähdejännitettä molemmissa ulostulovalinnoissa; alipäästön ulostulojännitteen vaihe on eri suure. Kondensaattorin yli ei kulje elektroneja eristeen läpi.');
    },

    resonance: (p, m) => result([
      route('M55 65 H270 V225 H55 Z', m.i, true, m.phaseDeg)
    ], 'Sarja-RLC:n kaikissa komponenteissa on sama virta. Resonanssissa virta on lähdejännitteen kanssa samassa vaiheessa; sen molemmin puolin reaktanssi muuttaa vaihetta. Pisteet kondensaattorin kohdalla kuvaavat piirivirtaa, eivät elektronien kulkua eristeessä.'),

    acpower: (p, m) => {
      const loadPhase = -deg(Math.acos(Math.max(-1, Math.min(1, p.pf))));
      const sourcePhase = -deg(Math.atan2(m.q, m.p));
      const capacitorCurrent = -m.qc / p.u;
      return result([
        route('M170 225 H55 V65 H170', m.is, true, sourcePhase, blue),
        route('M170 65 V225', p.i, true, loadPhase, orange),
        route('M170 65 H265 V225 H170', capacitorCurrent, true, 90, green)
      ], 'Kuormavirta laahaa jännitettä ja kondensaattorin virta edistää sitä 90°. Lähteen virta on niiden osoitinsumma: täysi kompensointi poistaa sen reaktiivisen osan. Kuorman virta jatkuu ja kondensaattorin pisteet kuvaavat piirivirtaa, eivät eristeen läpi kulkevia elektroneja.');
    },

    matching: (p, m) => {
      const ac = p.mode === 'ac';
      const phaseDeg = ac ? -deg(Math.atan2(m.x, p.rth + p.rl)) : 0;
      return result([
        route('M55 65 H260 V225 H55 Z', m.i, ac, phaseDeg)
      ], ac
        ? 'Lähdeimpedanssin ja kuorman läpi kulkee sama RMS-virta. Sen vaihe määräytyy kokonaisimpedanssista; konjugaattisovitus kumoaa reaktanssit.'
        : 'Tasavirtamallissa lähdevastuksen ja kuorman läpi kulkee sama yksisuuntainen virta. Näytetty virta määräytyy koko sarjaresistanssista.');
    },

    transformer: (p, m) => result([
      route('M65 65 H225 V225 H65 Z', m.i1, true, 0, blue),
      route('M335 65 H495 V225 H335 Z', m.i2, true, 0, green)
    ], 'Ensiön ja toision varaukset liikkuvat omissa galvaanisesti erotetuissa virtapiireissään. Energia siirtyy käämien välillä magneettikentän välityksellä. Resistiivisen kuorman virrat ovat jännitteidensä kanssa samassa vaiheessa; toisiokäämin virta kulkee pistettyyn päähän tulevan viitteen vastaisesti.'),

    opamp: (p, m) => {
      const feedbackCurrent = (m.vout - m.vminus) / (p.ratio * 10000);
      const routes = [
        route('M355 155 H425 V60 H195 V130', feedbackCurrent, false, 0, blue)
      ];
      if (p.mode === 'noninverting') {
        routes.push(route('M195 130 V235', m.vminus / 10000, false, 0, green));
      } else {
        routes.push(route('M75 130 H195', (p.vin - m.vminus) / 10000, false, 0, green));
      }
      return result(routes, 'Opampin ideaalisiin tulopinneihin ei kulje virtaa. Pisteet näyttävät vain vastusvirrat todellisilla solmujännitteillä, myös ulostulon rajautuessa. Negatiivinen lukuarvo kääntää liikkeen suunnan. Avointa ulostulohaaraa tai piirtämätöntä paluureittiä ei animoida.');
    },

    threephase: (p, m) => {
      if (p.mode === 'star') {
        return result([
          route('M55 65 H150 L315 140', m.ip, true, 0, blue),
          route('M55 140 H150 L315 140', m.ip, true, -120, green),
          route('M55 215 H150 L315 140', m.ip, true, 120, orange)
        ], 'Resistiivisen tähtikuorman vaihevirrat ovat 0°, −120° ja +120°. Niiden hetkellisten arvojen summa on nolla, joten nollajohtimessa ei näytetä virtaa. Vasemmat linjapäät kuvaavat kolmivaihelähteen liitäntöjä; kuvaan ei lisätä maasilmukkaa.');
      }
      return result([
        route('M55 65 H455', m.il, true, 0, blue),
        route('M55 140 H260', m.il, true, -120, green),
        route('M55 215 H455', m.il, true, 120, orange),
        route('M455 65 L260 140', m.ip, true, 30, blue),
        route('M260 140 L455 215', m.ip, true, -90, green),
        route('M455 215 V65', m.ip, true, 150, orange)
      ], 'Kolmiokuorman haaravirrat seuraavat pääjännitteitä: A→B +30°, B→C −90° ja C→A +150°. Linjavirrat ovat kahden haaravirran osoitinerotuksia ja niiden RMS-arvo on √3 kertaa haaravirta. Vasemmat linjapäät ovat lähteen liitäntöjä; maahan palaavaa reittiä ei ole.');
    }
  };
})();
