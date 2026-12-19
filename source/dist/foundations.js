'use strict';
window.PIIRI_FOUNDATIONS={
  "current": {
    "title": "Mitä virta ja jännite tarkoittavat?",
    "definition": "Virtapiiri on reitti, jonka muodostavat johdot ja niihin liitetyt osat. Lähde, kuten paristo, antaa piirille energiaa. Kytkin avaa tai sulkee reitin.",
    "why": "Näin ymmärrät, miksi taskulamppu syttyy vasta, kun sen kytkin sulkee virtareitin.",
    "terms": [
      {
        "term": "Virta I · ampeeri A",
        "text": "Virta kertoo, kuinka paljon sähkövarausta kulkee johdon läpi sekunnissa. Metallissa varauksia kuljettavat elektronit eli pienet negatiivisesti varautuneet hiukkaset; virran yksikkö on ampeeri (A)."
      },
      {
        "term": "Jännite U · voltti V",
        "text": "Jännite kertoo, kuinka paljon energiaa voi siirtyä yhtä varausmäärää kohti kahden pisteen välillä. Se mitataan voltteina (V); jännitettä voi olla, vaikka virtaa ei kulje."
      },
      {
        "term": "Vastus ja resistanssi R · ohmi Ω",
        "text": "Vastus on piirin osa, joka rajoittaa virtaa ja muuttaa sähköenergiaa lämmöksi. Sen resistanssi R kuvaa rajoittamisen voimakkuutta ja mitataan ohmeina (Ω)."
      }
    ],
    "read": "Viivat ovat johtoja, plus- ja miinusmerkillä varustettu ympyrä on lähde ja suorakaide on vastus. Yläreunan katkaistava yhteys on kytkin: suljettuna se yhdistää reitin, avoimena jättää siihen katkoksen.",
    "check": {
      "question": "Mitä tässä piirissä tarvitaan jatkuvaan virtaan?",
      "options": [
        "Vain lähde.",
        "Suljettu virtareitti ja jännitettä ylläpitävä lähde.",
        "Pelkkä vastus ilman lähdettä."
      ],
      "correct": 1,
      "explanation": "Lähde saa varaukset liikkumaan, kun niillä on yhtenäinen reitti lähteen toiselta puolelta takaisin toiselle. Avoin kytkin katkaisee tämän reitin, vaikka lähteen jännite säilyy."
    }
  },
  "ohm": {
    "title": "Mikä määrää vastuksen virran?",
    "definition": "Ohmin laki yhdistää vastuksen jännitteen, resistanssin ja virran. Suurempi jännite saa samassa vastuksessa aikaan suuremman virran. Suurempi resistanssi taas pienentää virtaa, kun jännite pysyy samana.",
    "why": "Ohmin laki auttaa valitsemaan vastuksen, jolla rajataan pienen merkkivalon virtaa.",
    "terms": [
      {
        "term": "Jännite U · voltti V",
        "text": "U on tässä vastuksen kahden pään välinen jännite. Sen yksikkö on voltti (V)."
      },
      {
        "term": "Resistanssi R · ohmi Ω",
        "text": "R kertoo, kuinka paljon vastus rajoittaa virtaa. Samalla jännitteellä suurempi ohmilukema (Ω) tarkoittaa pienempää virtaa."
      },
      {
        "term": "Virta I · ampeeri A",
        "text": "I kertoo vastuksen läpi kulkevan virran, jonka yksikkö on ampeeri (A). Milliampeeri (mA) on ampeerin tuhannesosa: 1000 mA = 1 A."
      }
    ],
    "read": "Ympyrä on lähde ja suorakaide vastus; reitissä ei ole jakautumiskohtia, joten sama virta kulkee koko reitissä. Kokeilun säätimillä muutat jännitettä U ja resistanssia R, ja virran lukema kertoo muutoksen vaikutuksen.",
    "check": {
      "question": "Jännite pysyy samana ja resistanssi kasvaa. Mitä vastuksen virralle käy?",
      "options": [
        "Se kasvaa.",
        "Se säilyy aina samana.",
        "Se pienenee."
      ],
      "correct": 2,
      "explanation": "Suurempi resistanssi rajoittaa virtaa enemmän. Ohmin laissa I = U/R sama jännite jaetaan nyt suuremmalla luvulla, joten virta pienenee."
    }
  },
  "series": {
    "title": "Mitä peräkkäin kytkeminen tarkoittaa?",
    "definition": "Sarjakytkennässä osat ovat samassa virtareitissä peräkkäin, eikä niiden välistä lähde sivureittiä. Siksi sama virta kulkee jokaisen osan läpi. Lähteen jännite jakautuu osien kesken.",
    "why": "Sarjakytkentä selittää, miksi yksinkertaisen sarjaan kytketyn valoketjun yksi katkos voi sammuttaa koko ketjun.",
    "terms": [
      {
        "term": "Yhteinen virta I",
        "text": "Kun reitissä ei ole jakautumiskohtia, virta on yhtä suuri ennen kumpaakin vastusta ja niiden jälkeen. Vastus muuttaa energiaa lämmöksi, mutta ei kuluta virtaa."
      },
      {
        "term": "Vastusten jännitteet U₁ ja U₂",
        "text": "U₁ on ensimmäisen vastuksen päiden välinen jännite ja U₂ toisen. Numerot erottavat vastukset toisistaan; molempien jännitteiden yksikkö on voltti (V)."
      },
      {
        "term": "Korvaava vastus Rₑq",
        "text": "Yksi korvaava vastus käyttäytyy lähteen kannalta samoin kuin alkuperäiset vastukset yhdessä. Sarjassa sen resistanssi on vastusten resistanssien summa."
      }
    ],
    "read": "Seuraa lähteeltä yhtä reittiä molempien suorakaiteiden kautta takaisin lähteeseen: välissä ei ole haarautumista. Korvaavan vastuksen painike vaihtaa kaksi vastusta yhdeksi, ja virran lukemasta näet, säilyykö sama vaikutus.",
    "check": {
      "question": "Mikä on sama sarjaan kytketyissä vastuksissa?",
      "options": [
        "Niiden läpi kulkeva virta.",
        "Niiden resistanssin täytyy olla sama.",
        "Niiden jännitteen täytyy olla sama."
      ],
      "correct": 0,
      "explanation": "Sama virta kulkee molempien läpi, koska välissä ei ole jakautumiskohtaa. Resistanssit voivat olla erisuuruisia, ja silloin myös vastusten jännitteet ovat erisuuruisia."
    }
  },
  "parallel": {
    "title": "Mitä kaksi rinnakkaista reittiä tekevät?",
    "definition": "Rinnankytkennässä virralla on useampi reitti samojen kahden liittymäkohdan välillä. Virta jakautuu reitteihin ja yhdistyy niiden jälkeen. Jokaisen rinnakkaisen reitin päiden välillä on sama jännite.",
    "why": "Rinnankytkentä selittää, miksi yhden valaisimen sammuttaminen ei yleensä sammuta viereistä valaisinta.",
    "terms": [
      {
        "term": "Solmu",
        "text": "Solmu on piirin yhteinen liittymäkohta. Piirikuvassa pelkillä johdoilla yhdistetyt pisteet kuuluvat samaan solmuun."
      },
      {
        "term": "Haara",
        "text": "Haara on oma reitti kahden solmun välillä. Tässä kumpikin pystysuuntainen vastus kuuluu eri haaraan."
      },
      {
        "term": "Haaravirrat I₁ ja I₂",
        "text": "I₁ kulkee ensimmäisessä haarassa ja I₂ toisessa. Lähteestä tuleva kokonaisvirta I on niiden summa."
      },
      {
        "term": "Korvaava resistanssi Rₑq",
        "text": "Se kertoo, minkä yhden vastuksen vaikutus vastaisi molempia haaroja yhdessä. Useampi suljettu reitti päästää samalla jännitteellä enemmän kokonaisvirtaa, joten korvaava resistanssi pienenee."
      }
    ],
    "read": "Kuvan ylä- ja alaliittymä ovat haarojen yhteiset solmut; virta kulkee niiden välissä kahden eri vastuksen kautta. Haaran kytkin poistaa vain toisen reitin, ja tässä mallissa lähde pitää jäljelle jäävän haaran jännitteen samana.",
    "check": {
      "question": "Mikä on sama kahdessa rinnakkaisessa vastushaarassa?",
      "options": [
        "Virran täytyy aina olla sama.",
        "Haarojen päiden välinen jännite.",
        "Resistanssin täytyy olla sama."
      ],
      "correct": 1,
      "explanation": "Haarat liittyvät samoihin kahteen solmuun, joten niiden jännite on sama. Eri vastusarvot voivat silti antaa erisuuruiset haaravirrat."
    }
  },
  "kirchhoff": {
    "title": "Miten virrat ja jännitteet pidetään tasapainossa?",
    "definition": "Kirchhoffin virtalaki sanoo, että liittymäkohtaan tulevan virran määrä on sama kuin sieltä poistuvan virran määrä. Jännitelaki sanoo, että suljetun kierroksen jännitenousut ja jännitelaskut tasapainottuvat. Näillä kahdella säännöllä voidaan selvittää piirin puuttuvia lukemia.",
    "why": "Voit esimerkiksi selvittää yhden vastushaaran virran, kun tunnet yhteisen syötön ja muiden haarojen virrat.",
    "terms": [
      {
        "term": "Solmu ja virtalaki KCL",
        "text": "Solmu on johtojen yhteinen liittymäkohta. KCL on virtalain lyhenne: solmuun tulevien virtojen summa on sieltä lähtevien virtojen summa."
      },
      {
        "term": "Silmukka ja jännitelaki KVL",
        "text": "Silmukka on piirin kautta kulkeva suljettu kierros, joka päättyy aloituskohtaansa. KVL on jännitelain lyhenne: kierroksen jännitenousujen ja jännitelaskujen yhteissumma on nolla."
      },
      {
        "term": "Viitesuunta ja etumerkki",
        "text": "Valittu nuoli kertoo, mihin suuntaan virta lasketaan positiiviseksi. Negatiivinen virran lukema tarkoittaa vastakkaista suuntaa; kierroksen jännitenousut merkitään plusmerkillä ja laskut miinusmerkillä."
      },
      {
        "term": "Σ eli summa",
        "text": "Σ tarkoittaa yhteen laskemista. Etumerkillisessä summassa myös plus- ja miinusmerkit otetaan mukaan, esimerkiksi +12 − 4 − 8 = 0."
      }
    ],
    "read": "Virtalain näkymässä seuraa yhtä liittymäkohtaa ja siihen tulevia sekä siitä lähteviä virtoja. Jännitelain näkymässä kierrä lähteen ja vastusten kautta takaisin aloituskohtaan ja vertaa nousujen sekä laskujen summaa.",
    "check": {
      "question": "Mitä virtalaki kertoo solmusta?",
      "options": [
        "Kaikkien haaravirtojen täytyy olla yhtä suuria.",
        "Solmu kuluttaa osan siihen tulevasta virrasta.",
        "Tulevan virran summa on sama kuin poistuvan virran summa."
      ],
      "correct": 2,
      "explanation": "Virta voi jakautua erisuuruisiin haaravirtoihin, mutta solmu ei kuluta virtaa. Siksi tuleva kokonaisvirta ja poistuva kokonaisvirta ovat yhtä suuret."
    }
  },
  "power": {
    "title": "Kuinka nopeasti sähköenergia muuttuu lämmöksi?",
    "definition": "Teho kertoo, kuinka paljon energiaa siirtyy sekunnissa. Vastuksessa sähköenergia muuttuu lämmöksi. Mitä pidempään sama teho jatkuu, sitä enemmän energiaa kertyy.",
    "why": "Tehon ja käyttöajan avulla ymmärrät, miksi saman lämmittimen pidempi käyttö kuluttaa enemmän energiaa.",
    "terms": [
      {
        "term": "Teho P · watti W",
        "text": "Teho on energian siirtymisnopeus. Yksi watti tarkoittaa yhden joulen energiaa sekunnissa."
      },
      {
        "term": "Energia · joule J",
        "text": "Energia kertoo siirtyneen kokonaismäärän, esimerkiksi vastuksessa syntyneen lämmön määrän. Sen yksikkö on joule (J); energian tunnus kaavassa voi olla W, vaikka lukuarvon perässä W tarkoittaa tehon yksikköä wattia."
      },
      {
        "term": "Tehon etumerkki",
        "text": "Kun virran viitesuunta valitaan osan plusnapaan päin, positiivinen teho tarkoittaa energian vastaanottamista ja negatiivinen sen antamista. Tätä nimeämistapaa kutsutaan passiiviseksi merkkisopimukseksi."
      },
      {
        "term": "Tehotase",
        "text": "Tehotase vertaa piirille annettua ja sen vastaanottamaa tehoa. Tässä lähteen antama teho on yhtä suuri kuin vastuksen vastaanottama teho."
      }
    ],
    "read": "Lähteen ympyrä antaa energiaa, ja vastuksen suorakaide muuttaa sen lämmöksi; sama virta kulkee kummassakin. Lähteen miinusmerkkinen ja vastuksen plusmerkkinen teho kuvaavat tässä energian antamista ja vastaanottamista.",
    "check": {
      "question": "Mitä teho kertoo?",
      "options": [
        "Kuinka paljon energiaa siirtyy sekunnissa.",
        "Kaiken käyttöajan aikana siirtyneen energian määrän.",
        "Aina saman asian kuin virran suuruus."
      ],
      "correct": 0,
      "explanation": "Teho on energian siirtymisnopeus. Energiassa huomioidaan myös aika: saman tehon jatkuminen pidempään siirtää enemmän energiaa."
    }
  },
  "sources": {
    "title": "Pitääkö lähde jännitteen vai virran samana?",
    "definition": "Sähkölähde antaa energiaa piirille. Jännitelähde ylläpitää sille määrättyä jännitettä, kun taas virtalähde ylläpitää määrättyä virtaa. Ohjatussa lähteessä määrätty arvo riippuu toisesta jännitteestä tai virrasta.",
    "why": "Lähteen valinta auttaa ymmärtämään, pysyykö esimerkiksi pienen valaisimen jännite vai virta halutussa arvossa.",
    "terms": [
      {
        "term": "Kuorma",
        "text": "Kuorma on lähteeseen liitetty osa tai laite, joka vastaanottaa siltä energiaa. Tässä kuorma on vastus, jonka ohmilukemaa voit muuttaa."
      },
      {
        "term": "Ideaalinen lähde",
        "text": "Ideaalinen tarkoittaa tässä täsmällistä, yksinkertaistettua laskentamallia. Mallilähde ylläpitää sille määrättyä jännitettä tai virtaa täsmälleen, vaikka kuormavastusta muutetaan."
      },
      {
        "term": "Ohjattu lähde ja ohjausjännite uₓ",
        "text": "Ohjatun lähteen arvo lasketaan toisesta piirin lukemasta. Tässä ohjaus on jännite uₓ: kun nostat sitä, lähteen määräämä virta kasvaa."
      },
      {
        "term": "Siirtokonduktanssi gₘ · mS",
        "text": "gₘ kertoo tässä, kuinka paljon virtaa lähde antaa yhtä ohjausvolttia kohti. Asetus 2 mS tarkoittaa 2 mA virtaa yhtä volttia kohti; milliampeeri mA on ampeerin tuhannesosa."
      }
    ],
    "read": "Plus- ja miinusmerkillä varustettu ympyrä on jännitelähde, nuolella varustettu ympyrä on virtalähde ja vinoneliö on ohjattu lähde. Oikeanpuoleinen suorakaide on kuormavastus, ja sen lukemista näet lähdetyypin vaikutuksen.",
    "check": {
      "question": "Minkä suureen ideaalinen virtalähde pitää määrätyssä arvossa?",
      "options": [
        "Aina kuormavastuksen jännitteen.",
        "Lähteen läpi kulkevan virran.",
        "Kuorman resistanssin."
      ],
      "correct": 1,
      "explanation": "Virtalähde määrää virran. Kun kuormavastus muuttuu, sama virta tarvitsee eri jännitteen, joten virtalähteen jännite voi muuttua."
    }
  },
  "divider": {
    "title": "Miten jännite tai virta jaetaan?",
    "definition": "Jännitejakaja käyttää kahta peräkkäistä vastusta jakaakseen lähteen jännitteen kahteen osaan. Virranjaossa yhteinen virta jakautuu rinnakkaisiin reitteihin. Jakosäännöt kertovat, kuinka suuren osuuden kukin vastus saa.",
    "why": "Jännitejakajalla pariston jännitteestä voidaan ottaa pienempi jännite mittausta varten.",
    "terms": [
      {
        "term": "Ulostulojännite U₂",
        "text": "Ulostulo on kohta, josta haluttu jännite otetaan käyttöön tai mitataan. Tässä U₂ on R₂-vastuksen päiden välinen jännite."
      },
      {
        "term": "Alavastus R₂",
        "text": "Alavastukseksi kutsutaan tässä vastusta, jonka yli ulostulojännite mitataan. Piirissä se yhdistää jakajan keskikohdan lähteen miinuspuoleen, ja kuvassa se on pystysuuntainen."
      },
      {
        "term": "Kuorma R_L",
        "text": "Kuorma on ulostuloon kytketty energiaa vastaanottava osa tai laite. Tässä sitä esittää R₂:n rinnalle lisättävä vastus R_L, joka ottaa oman osansa virrasta."
      },
      {
        "term": "Virranjako I₁ ja I₂",
        "text": "Virranjaossa kokonaisvirta I jakautuu haaravirroiksi I₁ ja I₂. Molempien haarojen jännite on sama, joten pienemmän resistanssin haarassa virta on suurempi."
      }
    ],
    "read": "Jännitejakajan yläjohdossa on R₁, ja oikealla oleva R₂ kulkee lähteen paluupuolelle; ulostulojännite luetaan R₂:n yli. Kuorman kytkeminen lisää sen rinnalle uuden reitin, kun taas virranjakonäkymä näyttää kaksi rinnakkaista vastushaaraa.",
    "check": {
      "question": "Mikä on jännitejakajan ulostuloon liitettävä kuorma?",
      "options": [
        "Pelkkä vastuksen nimen muuttaminen.",
        "Lähdejännitteen toinen nimi.",
        "Osa tai laite, joka ottaa ulostulosta energiaa ja voi muuttaa jakajan jännitettä."
      ],
      "correct": 2,
      "explanation": "Kuorma liittyy oikeasti piiriin ja ottaa virtaa. Siksi alkuperäisen jännitejakajan toiminta voi muuttua, kun siihen liitetään esimerkiksi toinen vastus."
    }
  },
  "delta": {
    "title": "Voiko kolme vastusta piirtää toisella tavalla?",
    "definition": "Tähti ja kolmio ovat kaksi tapaa yhdistää kolme vastusta kolmeen ulkoiseen liitoskohtaan. Muunnoksessa vaihdetaan sekä kytkentä että vastusten arvot niin, että muu piiri näkee saman vaikutuksen. Pelkkä piirroksen vaihtaminen samoilla vastusarvoilla ei yleensä säilytä tätä vaikutusta.",
    "why": "Voit laskea monimutkaisemman harrastepiirin vastusverkon helpomman piirroksen avulla.",
    "terms": [
      {
        "term": "Navat A, B ja C",
        "text": "Napa tarkoittaa tässä ulkoista liitoskohtaa, johon verkon muu osa voidaan yhdistää. A, B ja C ovat näiden kolmen liitoskohdan nimet, eivät yksiköitä."
      },
      {
        "term": "Tähti Y",
        "text": "Tähtikytkennässä jokainen ulkonapa liittyy oman vastuksensa kautta samaan keskikohtaan. Vastukset muodostavat kolme sakaraa, mistä tulee nimi tähti."
      },
      {
        "term": "Kolmio Δ",
        "text": "Kolmiokytkennässä jokaista ulkonapaparia yhdistää oma vastus. Kolme vastusta muodostavat suljetun kolmion ilman yhteistä keskikohtaa."
      },
      {
        "term": "Ekvivalentti eli ulkoisesti samanlainen",
        "text": "Kaksi verkkoa ovat tässä ekvivalentteja, kun samaan muuhun piiriin kytkettyinä niiden ulkonavoista mitataan samat jännitteet ja virrat. Verkon sisäisten vastusten arvot ja virrat voivat silti olla erilaisia."
      }
    ],
    "read": "A–B-lukema kertoo napojen A ja B välisen resistanssin, kun C:hen ei ole kytketty mitään. Vaihtopainike näyttää saman vaikutuksen tähtenä tai kolmiona; kuvaan ei ole kytketty lähdettä, joten siinä ei kulje virtaa.",
    "check": {
      "question": "Mikä oikein tehdyssä tähti–kolmiomuunnoksessa säilyy?",
      "options": [
        "Muun piirin kautta nähtävä jännitteiden ja virtojen suhde.",
        "Jokaisen vastuksen alkuperäinen lukuarvo.",
        "Piirroksen alkuperäinen muoto."
      ],
      "correct": 0,
      "explanation": "Muunnos säilyttää ulkonapojen kautta havaittavan vaikutuksen, vaikka sekä kytkentä että vastusarvot muuttuvat. Tässä esimerkiksi A–B-resistanssi pysyy samana C:n ollessa irti."
    }
  },
  "nodal": {
    "title": "Selvitä piirin pisteiden jännitteet",
    "definition": "Johtimien yhteistä liitoskohtaa kutsutaan solmuksi. Solmujännitemenetelmässä selvitetään solmujen jännitteet yhteen valittuun vertailukohtaan nähden. Laskenta perustuu siihen, että solmuun tuleva virta poistuu sen muista haaroista eikä virtaa katoa solmuun.",
    "why": "Menetelmällä saat haarautuvan piirin jännitteet ja niistä esimerkiksi eri vastusten virrat.",
    "terms": [
      {
        "term": "Maa",
        "text": "Laskennan vertailusolmu, jonka jännitteeksi valitaan 0 V. Se ei välttämättä ole suojamaadoitus."
      },
      {
        "term": "Solmujännite v",
        "text": "Solmun jännite suhteessa maahan. Jännitteen yksikkö on voltti (V)."
      },
      {
        "term": "Haaravirta I",
        "text": "Yhden virtareitin virta, ampeereina (A). Nuoli kertoo laskentaan valitun suunnan."
      },
      {
        "term": "Virtalaki eli KCL",
        "text": "Solmuun tulevien virtojen summa on siitä lähtevien virtojen summa."
      }
    ],
    "read": "R₁ yhdistää vasemman jännitelähteen keskisolmuun, ja R₂ yhdistää keskisolmun alareunan 0 V vertailuun. Oikeanpuoleinen virtalähde Iₛ syöttää solmuun lisävirtaa; vihreä v-lukema kertoo keskisolmun jännitteen.",
    "check": {
      "question": "Mihin solmujännitettä verrataan?",
      "options": [
        "Valittuun 0 V vertailusolmuun.",
        "Piirroksen yläreunan korkeuteen.",
        "Aina lähteen plusnapaan."
      ],
      "correct": 0,
      "explanation": "Jännite on kahden pisteen välinen ero. Solmumenetelmässä toinen piste on valittu vertailusolmu eli maa."
    }
  },
  "mesh": {
    "title": "Ratkaise virrat suljettujen reittien avulla",
    "definition": "Silmukka on piirin johtimia ja komponentteja seuraava suljettu reitti, joka palaa lähtöpisteeseen. Silmukkavirtamenetelmässä piirroksen pienille silmukoille valitaan laskentaa varten omat viitevirrat. Ne ratkaistaan sillä ehdolla, että jännitteen nousut ja laskut tasapainottuvat koko kierroksella.",
    "why": "Menetelmä helpottaa virtojen selvittämistä piirissä, jossa on muutama toisiinsa liittyvä silmukka.",
    "terms": [
      {
        "term": "Silmukkavirrat i₁ ja i₂",
        "text": "Laskennan apumuuttujia, joiden yksikkö on ampeeri (A). Ne eivät aina ole yhden komponentin virtoja."
      },
      {
        "term": "Viitesuunta",
        "text": "Virralle valittu suunta. Tässä molemmat silmukkavirrat valitaan myötäpäivään."
      },
      {
        "term": "Jaettu haara Rₘ",
        "text": "Molempiin silmukoihin kuuluva vastus. Valitut silmukkavirrat osoittavat siinä vastakkaisiin suuntiin."
      },
      {
        "term": "Jännitelaki eli KVL",
        "text": "Suljetun kierroksen jännitteen nousujen ja laskujen etumerkillinen summa on nolla."
      }
    ],
    "read": "Vasemmalla ja oikealla näkyvät kiertävät nuolet kuvaavat silmukkavirtojen viitesuuntia. Keskellä olevan Rₘ-vastuksen todellinen virta alaspäin on i₁ − i₂, koska silmukkavirrat kulkevat siinä vastakkaisiin suuntiin.",
    "check": {
      "question": "Mikä kuvaa keskimmäisen vastuksen virtaa alaspäin tässä piirroksessa?",
      "options": [
        "Aina pelkkä i₁.",
        "i₁ + i₂.",
        "i₁ − i₂."
      ],
      "correct": 2,
      "explanation": "i₁ osoittaa jaetussa vastuksessa alas ja i₂ ylös. Alaspäin valittu haaravirta saadaan vähentämällä i₂ virrasta i₁."
    }
  },
  "superposition": {
    "title": "Katso yhden lähteen vaikutus kerrallaan",
    "definition": "Kerrostamismenetelmässä usean lähteen vaikutukset selvitetään yksi kerrallaan. Lineaarisessa piirissä jännitteiden ja virtojen osavaikutukset voidaan lopuksi laskea etumerkkeineen yhteen. Lähteet nollataan vain laskennan ajaksi, eikä tehoja voi summata samalla tavalla.",
    "why": "Voit erottaa, kuinka paljon kukin lähde lisää tai vähentää saman vastuksen virtaa.",
    "terms": [
      {
        "term": "Riippumaton lähde",
        "text": "Lähde, jonka jännite tai virta annetaan erikseen eikä riipu toisesta piirin suureesta."
      },
      {
        "term": "Lineaarinen piiri",
        "text": "Lähteiden vaikutukset voidaan laskea yhteen. Kun yhden lähteen arvo kerrotaan jollakin luvulla, sen aiheuttamat jännitteet ja virrat kertautuvat samalla luvulla. Tässä vastusten resistanssit pysyvät samoina."
      },
      {
        "term": "Lähteen nollaaminen",
        "text": "0 V jännitelähde korvataan ideaalijohtimella eli oikosululla. 0 A virtalähde korvataan avoimella haaralla."
      },
      {
        "term": "Etumerkki",
        "text": "Positiivinen virta osoittaa valitun nuolen suuntaan ja negatiivinen sen vastaisesti."
      }
    ],
    "read": "Vasemmalla U₁ on aktiivinen ja nollattu U₂ on korvattu suoralla johtimella; oikealla on yhteinen vastus. Yläreunan nuoli määrittää virran positiivisen suunnan, ja alareunan lukemat näyttävät lähteiden erilliset virtaosuudet sekä niiden summan.",
    "check": {
      "question": "Mitä lähteiden osavaikutuksista saa tässä laskea yhteen?",
      "options": [
        "Vastuksen erilliset tehot.",
        "Saman haaran etumerkilliset virrat.",
        "Vastuksen resistanssin jokaista lähdettä varten."
      ],
      "correct": 1,
      "explanation": "Virtaosuudet summataan samaan viitesuuntaan. Teho lasketaan vasta kokonaisvirrasta, koska vastuksen teho riippuu virran neliöstä."
    }
  },
  "thevenin": {
    "title": "Sama lähdeverkko, kaksi esitystä",
    "definition": "Tämän kokeilun lähteistä ja vastuksista koostuvaa verkkoa voidaan tarkastella kuorman kahden liitäntänavan kautta. Théveninin malli käyttää jännitelähdettä ja sarjavastusta, Nortonin malli virtalähdettä ja rinnakkaisvastusta. Oikein muodostetut mallit antavat samalle kuormalle saman jännitteen ja virran.",
    "why": "Yksinkertainen lähdemalli helpottaa erilaisten kuormien vertaamista ilman koko alkuperäisen verkon ratkaisemista uudelleen.",
    "terms": [
      {
        "term": "Kuorma R_L",
        "text": "Lähdeverkkoon kytketty piirin osa, joka vastaanottaa energiaa. Kokeilussa kuorma on vastus."
      },
      {
        "term": "Thévenin-jännite V_Th",
        "text": "Kuorman liitäntänapojen välinen jännite kuorman ollessa irrotettu. Yksikkö on voltti (V)."
      },
      {
        "term": "R_Th ja R_N",
        "text": "Lähdemallien yhtä suuret resistanssit, ohmeina (Ω). Ne kuuluvat lähdemalliin, eivät kuormaan."
      },
      {
        "term": "Norton-virta I_N",
        "text": "Virtalähteen määräämä virta, ampeereina (A). Se jakautuu kuorman ja sisäisen rinnakkaisvastuksen kesken."
      }
    ],
    "read": "Vasemmalla on Thévenin-mallin jännitelähde ja yläreunassa sen sarjavastus R_Th; oikean reunan R_L on kuorma. Alareunan lukemat kertovat kuorman jännitteen ja virran, jotka vastaava Norton-malli säilyttää.",
    "check": {
      "question": "Mikä säilyy, kun Thévenin-malli vaihdetaan vastaavaksi Norton-malliksi?",
      "options": [
        "Piirroksen muoto.",
        "Kaikkien sisäisten vastusten virrat.",
        "Saman kuorman jännite ja virta."
      ],
      "correct": 2,
      "explanation": "Mallit vastaavat toisiaan ulkoisten liitäntänapojen kannalta. Sisäinen rakenne vaihtuu, mutta sama kuorma käyttäytyy samoin."
    }
  },
  "capacitor": {
    "title": "Mikä kondensaattori on?",
    "definition": "Kondensaattorissa on kaksi sähköä johtavaa pintaa, joiden välissä on eriste. Eriste estää sähkövarausten kulkemisen suoraan pinnalta toiselle. Latauksessa pinnoille kertyy yhtä suuret, vastakkaismerkkiset varaukset. Ne vetävät toisiaan puoleensa: tätä varausten välistä voimavaikutusta kuvataan sähkökentällä, johon varastoituu energiaa.",
    "why": "Kondensaattori voi varata energiaa esimerkiksi kameran salamavalon lyhyttä välähdystä varten.",
    "terms": [
      {
        "term": "Kapasitanssi C",
        "text": "Kertoo, kuinka paljon varausta kondensaattoriin kertyy samalla jännitteellä: suurempi C tarkoittaa enemmän varausta. Yksikkö on faradi (F); 1 µF on miljoonasosa faradista."
      },
      {
        "term": "Varaus q",
        "text": "q kertoo yhden johtavan pinnan varauksen määrän ilman etumerkkiä. Toisella pinnalla on yhtä suuri vastakkaismerkkinen varaus. Yksikkö on coulombi (C); 1 µC on miljoonasosa coulombista."
      },
      {
        "term": "Energia W",
        "text": "Sähkökenttään varastoitu energia, jouleina (J). 1 µJ on miljoonasosa joulesta."
      },
      {
        "term": "RC-aikavakio τ",
        "text": "RC-piirissä on vastus R ja kondensaattori C. Aikavakio τ kertoo latautumisen nopeudesta: suurempi aikavakio tarkoittaa hitaampaa latautumista. Sen yksikkö on sekunti (s)."
      }
    ],
    "read": "Vasemmalla on jännitelähde ja oikealla kondensaattori, jonka symbolissa kaksi erillistä viivaa kuvaa johtavia osia. Kuva esittää valmiiksi ladattua vakiotilaa: varaus ja energia säilyvät kondensaattorissa, vaikka sen virta on nolla.",
    "check": {
      "question": "Mihin kondensaattorin energia varastoituu?",
      "options": [
        "Eristeen läpi jatkuvasti kulkevaan virtaan.",
        "Johtavien osien väliseen sähkökenttään.",
        "Ainoastaan piirin ulkoiseen vastukseen."
      ],
      "correct": 1,
      "explanation": "Latauksessa erotetaan vastakkaiset varaukset eri johtaviin osiin. Niiden sähkökenttä varastoi energiaa; ideaalisen eristeen läpi ei kulje elektroneja."
    }
  },
  "inductor": {
    "title": "Kierretty johdin ja magneettikenttä",
    "definition": "Kela on kierroksille kierrettyä johdinta. Virta synnyttää sen ympärille magneettikentän, jonka vaikutuksen voi huomata esimerkiksi kompassineulan kääntymisenä. Kenttään varastoituu energiaa. Virran muuttuminen synnyttää kelan päiden välille jännitteen, joka vastustaa virran muutosta.",
    "why": "Kelan avulla voidaan esimerkiksi virtalähteessä varastoida energiaa hetkeksi ja tasoittaa virran vaihtelua.",
    "terms": [
      {
        "term": "Induktanssi L",
        "text": "Kuvaa kelan kykyä vastustaa virran muuttumista: samalla jännitteellä suurempi induktanssi saa virran muuttumaan hitaammin. Yksikkö on henry (H); 1 mH on tuhannesosa henrystä."
      },
      {
        "term": "Virta i",
        "text": "Sekunnissa kulkevan sähkövarauksen määrä, ampeereina (A). Virta synnyttää kelan magneettikentän."
      },
      {
        "term": "Energia W",
        "text": "Magneettikenttään varastoitu energia, jouleina (J). 1 mJ on tuhannesosa joulesta."
      },
      {
        "term": "RL-aikavakio τ",
        "text": "RL-piirissä on vastus R ja kela L. Aikavakio τ kertoo virran muutoksen nopeudesta: suurempi aikavakio tarkoittaa hitaampaa muutosta. Sen yksikkö on sekunti (s)."
      }
    ],
    "read": "Vasemmalla on virtalähde ja oikealla kela, joka piirretään kaarista koostuvana symbolina. Kuva esittää vakioista virtaa: magneettikentässä on energiaa, vaikka ideaalisen kelan jännite on tässä nolla.",
    "check": {
      "question": "Mihin virrallisen kelan energia varastoituu?",
      "options": [
        "Kelasta katoaviin sähkövarauksiin.",
        "Kahden levyn väliseen eristeeseen.",
        "Kelan magneettikenttään."
      ],
      "correct": 2,
      "explanation": "Kelan virta muodostaa magneettikentän, joka varastoi energiaa. Virran muuttuessa myös kenttä ja sen energia muuttuvat."
    }
  },
  "phasors": {
    "title": "Aallon suuruus ja huippujen ajoitus",
    "definition": "Vaihtovirta vaihtaa suuntaa toistuvasti, ja tässä tarkasteltava jännite vaihtelee ajan mukana siniaallon tavoin. Saman taajuuden aaltojen huiput voivat osua eri hetkiin; tätä suhteellista ajoitusta kuvataan vaihe-erolla. Vaiheosoitin tiivistää tällaisen aallon suuruuden ja vaiheen nuolen pituudeksi ja kulmaksi.",
    "why": "Osoittimilla voit vertailla saman taajuuden jännitteitä ja virtoja ilman jokaisen aikakäyrän piirtämistä erikseen.",
    "terms": [
      {
        "term": "Taajuus f",
        "text": "Kokonaisten värähtelyjaksojen määrä sekunnissa. Yksikkö on hertsi (Hz)."
      },
      {
        "term": "Vaihe φ",
        "text": "Aallon ajoitus suhteessa valittuun vertailuaaltoon. Yksi kokonainen jakso vastaa 360 astetta."
      },
      {
        "term": "Huippuarvo",
        "text": "Aallon suurin itseisarvo. Se kertoo, kuinka kauas arvo käy nollasta."
      },
      {
        "term": "Tehollisarvo eli RMS",
        "text": "Jännitearvo, joka vastaa saman vastuksen keskimääräisen lämmitystehon kannalta samansuuruista tasajännitettä. Se ei ole siniaallon huippuarvo."
      }
    ],
    "read": "Vasemmalla sinisen nuolen pituus kuvaa jännitteen tehollisarvoa eli RMS-arvoa ja kulma vaihetta; oikealla sininen aalto esittää samaa jännitettä ajan mukana. Harmaa aalto on 20 V RMS:n ja 0°:n vertailu: samanaikaiset huiput tarkoittavat samaa vaihetta, vaikka aaltojen suuruudet eroavat. Re tarkoittaa nuolen vaakasuuntaista osaa ja Im pystysuuntaista osaa; yhdessä ne ilmaisevat saman nuolen pituuden ja suunnan.",
    "check": {
      "question": "Kahden siniaallon taajuus on sama, mutta huiput osuvat eri hetkiin. Mitä eroa tämä kuvaa?",
      "options": [
        "Eri värähtelytaajuutta.",
        "Vaihe-eroa.",
        "Aina eroa huippuarvoissa."
      ],
      "correct": 1,
      "explanation": "Vaihe-ero kertoo aaltojen suhteellisen ajoituksen. Aallot voivat olla yhtä suuria ja saman taajuisia, vaikka niiden huiput eivät osu samaan hetkeen."
    }
  },
  "impedance": {
    "title": "Miksi vaihtovirta reagoi eri komponentteihin?",
    "definition": "Vaihtovirran suunta ja suuruus muuttuvat ajan mukana. Kela tai kondensaattori voi saada virran huiput osumaan eri hetkiin kuin jännitteen huiput. Impedanssi kuvaa yhdellä siniaallon taajuudella sekä jännitteen ja virran suuruuksien suhdetta että niiden ajoituksen eroa.",
    "why": "Impedanssin avulla lasket esimerkiksi, kuinka paljon virtaa vaihtojännitelähde syöttää vastuksen ja kelan muodostamaan piiriin.",
    "terms": [
      {
        "term": "Impedanssi Z",
        "text": "Vaihtovirtapiirin jännitteen ja virran yhteyttä kuvaava suure. Sen yksikkö on ohmi (Ω). Kelan ja kondensaattorin vaihe-eroa aiheuttavaa vaikutusta kutsutaan reaktanssiksi X, jonka yksikkö on myös ohmi."
      },
      {
        "term": "Kulmataajuus ω",
        "text": "Kulmataajuus kertoo aallon etenemisnopeuden kulmana sekunnissa, yksikkönä rad/s. Radiaani on kulman yksikkö: kokonainen kierros on 2π radiaania eli 360°. Siksi kulmataajuus ω = 2πf, kun f on taajuus hertseinä."
      },
      {
        "term": "Virran vaihe",
        "text": "Virran ajoitus suhteessa tässä 0° lähdejännitteeseen. Negatiivinen vaihe tarkoittaa myöhempiä huippuja, positiivinen aikaisempia."
      },
      {
        "term": "RMS-lukema",
        "text": "Tehollisarvo kertoo vaihtuvan jännitteen tai virran suuruuden lämmitysvaikutuksen kannalta. Lukema ei ole hetkellinen arvo eikä huippuarvo."
      }
    ],
    "read": "Vasemmalla on vaihtojännitelähde, yläreunassa vastus R ja oikealla kela L samassa sarjareitissä. Virran I lukemassa ensimmäinen luku on tehollisarvo eli RMS-arvo, ja kulma kertoo virran ajoituksen lähdejännitteeseen nähden.",
    "check": {
      "question": "Voivatko sinimuotoisen jännitteen ja virran huiput osua eri hetkiin samassa piirissä?",
      "options": [
        "Eivät missään piirissä.",
        "Vain silloin, kun virtaa ei kulje.",
        "Kyllä, kela tai kondensaattori voi aiheuttaa vaihe-eron."
      ],
      "correct": 2,
      "explanation": "Energiaa varastoivat kela ja kondensaattori vaikuttavat virran ja jännitteen ajoitukseen. Vaihe-ero ei tarkoita eri värähtelytaajuutta."
    }
  },
  "filters": {
    "title": "Miksi taajuuksia suodatetaan?",
    "definition": "Suodatin on piiri, joka vaimentaa joitakin jännitteen vaihtumisnopeuksia enemmän kuin toisia. Signaali tarkoittaa tässä ajan mukana muuttuvaa jännitettä, jolla voidaan kuvata esimerkiksi ääntä. Alipäästö säilyttää paremmin hitaat vaihtelut, ylipäästö nopeat vaihtelut.",
    "why": "Äänilaitteen alipäästöllä voidaan vaimentaa korkeaa suhinaa ja säilyttää matalampia ääniä.",
    "terms": [
      {
        "term": "Vaihtojännite U (V)",
        "text": "Jännite, jonka napaisuus vaihtuu toistuvasti. Voltti (V) on jännitteen yksikkö; RMS eli tehollinen arvo vastaa samaa vastusta yhtä paljon lämmittävää tasajännitettä."
      },
      {
        "term": "Taajuus f ja rajataajuus f_c (Hz)",
        "text": "Taajuus kertoo täydellisten toistojen määrän sekunnissa. Yksi hertsi (Hz) tarkoittaa yhtä toistoa sekunnissa; rajataajuus merkitsee tämän suodattimen vaimennuksen taitekohtaa."
      },
      {
        "term": "Vastus R (Ω)",
        "text": "Vastus rajoittaa virtaa ja muuttaa sähköenergiaa lämmöksi. Sen resistanssin yksikkö on ohmi (Ω)."
      },
      {
        "term": "Kondensaattori C (F)",
        "text": "Komponentti, joka varastoi energiaa kahden toisistaan eristetyn johtavan pinnan väliin. Kapasitanssin yksikkö on faradi (F); kokeilun nanofaradi (nF) on miljardisosa faradia."
      }
    ],
    "read": "Vasemmalla lähde syöttää vastusta ja kondensaattoria; U_out on ulostulojännite kondensaattorin yli alipäästöllä ja vastuksen yli ylipäästöllä. Oikean kuvaajan vaakaluku 1 tarkoittaa rajataajuutta, ja pystyluku 0 dB yhtä suurta ulostulo- ja sisääntulojännitettä; negatiivinen dB-luku tarkoittaa vaimennusta ja vihreä piste nykyistä taajuutta.",
    "check": {
      "question": "Alipäästön sisääntulossa on sekä hitaasti että nopeasti vaihtelevaa jännitettä. Kumpaa se yleensä vaimentaa enemmän?",
      "options": [
        "Nopeasti vaihtelevaa osaa.",
        "Hitaasti vaihtelevaa osaa.",
        "Molempia yhtä paljon kaikilla taajuuksilla."
      ],
      "correct": 0,
      "explanation": "Alipäästö säilyttää matalia taajuuksia paremmin. Taajuuden kasvaessa ulostulojännite pienenee suhteessa sisääntuloon."
    }
  },
  "resonance": {
    "title": "Yksi taajuus korostuu",
    "definition": "Resonanssi on tässä tila, jossa peräkkäin kytketyn vastuksen, kelan ja kondensaattorin virta on suurimmillaan yhdellä tietyllä taajuudella. Sitä kutsutaan resonanssitaajuudeksi. Sen kohdalla kelan ja kondensaattorin vastakkaiset vaikutukset kumoutuvat, mutta vastus rajoittaa edelleen virtaa. Näitä kelan ja kondensaattorin vaihe-eroa aiheuttavia vaikutuksia kutsutaan reaktansseiksi, ja niiden suuruudet ilmoitetaan ohmeina (Ω).",
    "why": "Radiovastaanottimessa resonanssin avulla voidaan poimia haluttu lähetystaajuus muiden joukosta.",
    "terms": [
      {
        "term": "Taajuus f ja resonanssitaajuus f₀ (Hz)",
        "text": "Vaihtojännitteen napaisuus vaihtuu toistuvasti; hertsi (Hz) kertoo täydellisten toistojen määrän sekunnissa. f₀ on juuri tämän sarjapiirin virtahuipun taajuus."
      },
      {
        "term": "Kela L (H)",
        "text": "Kela on lenkeiksi kierretty johdin, joka varastoi energiaa ja vastustaa virran nopeaa muuttumista. Sen induktanssin yksikkö on henry (H); millihenry (mH) on tuhannesosa henryä."
      },
      {
        "term": "Kondensaattori C (F)",
        "text": "Kondensaattori varastoi energiaa eristettyjen johtavien pintojen väliin. Kapasitanssi ilmoitetaan faradeina (F); mikrofaradi (µF) on miljoonasosa faradia."
      },
      {
        "term": "Virta I (A) ja vastus R (Ω)",
        "text": "Ampeeri (A) on virran ja ohmi (Ω) resistanssin yksikkö. Virran RMS eli tehollinen arvo vastaa vastuksessa samaa lämpöä tuottavaa tasavirtaa."
      }
    ],
    "read": "Piirissä R, L ja C ovat samalla virtareitillä; oikealla kuvaaja näyttää virran suuruuden taajuuden mukaan. Vaakaluku f/f₀ = 1 tarkoittaa resonanssia, pystyakseli vertaa virtaa samalla lähdejännitteellä ja vastuksella saavutettavaan suurimpaan virtaan, ja vihreä piste näyttää nykyisen asetuksen.",
    "check": {
      "question": "Mitä tämän sarjapiirin virralle tapahtuu resonanssitaajuudella, kun lähdejännite pysyy samana?",
      "options": [
        "Virta muuttuu nollaksi.",
        "Virran suuruus saavuttaa huippunsa.",
        "Virta kasvaa rajatta vastuksesta riippumatta."
      ],
      "correct": 1,
      "explanation": "Kelan ja kondensaattorin vastakkaiset vaikutukset kumoutuvat. Vastus jää rajoittamaan virtaa, joten huippu on suuri mutta äärellinen."
    }
  },
  "acpower": {
    "title": "Mitä virta saa aikaan?",
    "definition": "Vaihtovirran suunta ja vaihtojännitteen napaisuus vaihtuvat toistuvasti. Pätöteho kertoo, kuinka nopeasti energiaa muuttuu esimerkiksi lämmöksi tai moottorin työksi. Energiaa voi myös varastoitua hetkeksi ja palata lähteeseen; tätä edestakaista energianvaihtoa kuvaa loisteho.",
    "why": "Moottorin rinnalle voidaan lisätä kondensaattori, jotta sama työ saadaan pienemmällä sähköverkosta otetulla virralla.",
    "terms": [
      {
        "term": "Pätöteho P (W)",
        "text": "Keskimääräinen teho, joka siirtyy kuorman käyttöön. Sen yksikkö on watti (W); kuorma on energiaa vastaanottava piiriosa."
      },
      {
        "term": "Loisteho Q (var)",
        "text": "Kuvaa energian edestakaista vaihtoa lähteen ja energiaa varastoivien komponenttien välillä. Sen yksikkö on var; positiivinen ja negatiivinen Q voivat kumota toisensa."
      },
      {
        "term": "Näennäisteho |S| (VA) ja tehokerroin",
        "text": "Näennäisteho on jännitteen ja virran tehollisten eli RMS-arvojen tulo, yksikkönä volttiampeeri (VA). Tehollinen arvo vastaa vastuksessa saman lämmön tuottavaa tasaista jännitettä tai virtaa. Tehokerroin kertoo pätötehon osuuden näennäistehosta; se on yksikötön suhde."
      },
      {
        "term": "Kompensointi (%)",
        "text": "Tässä kuorman kela eli lenkeiksi kierretty johdin varastoi energiaa. Rinnalle lisättävä kondensaattori varastoi energiaa eristettyjen pintojen väliin ja vähentää lähteen loistehoa; 100 % tarkoittaa sen täyttä kumoamista."
      }
    ],
    "read": "Vasemmalla lähde syöttää kuormaa Z ja sen rinnalle lisättyä kondensaattoria; oikealla tehokolmion vaakasivu kuvaa pätötehoa P ja pystysivu loistehoa Q. Vino vihreä sivu kuvaa lähteen näennäistehoa, ja kuvan cosφ-luku on lähteen tehokerroin.",
    "check": {
      "question": "Sopiva kondensaattori pienentää lähdevirtaa, mutta kuorma tekee saman työn kuin ennen. Mitä sen pätöteholle tapahtuu tässä mallissa?",
      "options": [
        "Se muuttuu nollaksi.",
        "Se pienenee samassa suhteessa kuin lähdevirta.",
        "Se säilyy samana."
      ],
      "correct": 2,
      "explanation": "Kompensointi vähentää lähteen ja kuorman välistä edestakaista energianvaihtoa. Kuorman tarvitsema pätöteho säilyy; loisteho on eri asia kuin pysyvä energian kulutus."
    }
  },
  "matching": {
    "title": "Valitse kuorma tehoa varten",
    "definition": "Tehosovitus tarkoittaa kuorman valitsemista niin, että se saa lähteestä mahdollisimman suuren tehon. Kuorma on energiaa vastaanottava piiriosa, esimerkiksi vastus. Lähteen omassa vastuksessa syntyy myös lämpöä, joten suurin kuormateho ja paras hyötysuhde ovat eri tavoitteita.",
    "why": "Radion antenniliitännän tehosovituksella voidaan siirtää mahdollisimman paljon antennin vastaanottamaa tehoa vastaanottimeen.",
    "terms": [
      {
        "term": "Lähdevastus R_Th (Ω)",
        "text": "Kuorman suunnasta nähtävä lähdeverkon korvaava resistanssi, yksikkönä ohmi (Ω). Th viittaa Thévenin-malliin, jossa lähdeverkko kuvataan yhdellä jännitelähteellä ja sen sarjavastuksella."
      },
      {
        "term": "Kuormavastus R_L (Ω)",
        "text": "Tässä kuorma on vastus, jonka arvoa muutat. Alaindeksi L tarkoittaa kuormaa; sen resistanssi ilmoitetaan ohmeina."
      },
      {
        "term": "Kuormateho P_L (W)",
        "text": "Kuormaan sekunnissa siirtyvää energiaa kuvaava teho. Sen yksikkö on watti (W); tässä vastus muuttaa energian lämmöksi."
      },
      {
        "term": "Hyötysuhde η (%)",
        "text": "Kertoo, kuinka suuri osuus lähteen syöttämästä tehosta päätyy kuormaan. Loput muuttuu tässä mallissa lämmöksi lähdevastuksessa."
      }
    ],
    "read": "Vasemman DC- eli tasajännitepiirin jännite pysyy samana, R_Th on ylähaarassa ja valittava kuorma R_L oikealla. Kuvaajan vaaka-akseli näyttää kuormavastuksen, pystyakseli kuormatehon suhteessa lähdemallin suurimpaan mahdolliseen kuormatehoon, ja vihreä piste nykyisen valinnan.",
    "check": {
      "question": "Tarkoittaako suurimman kuormatehon saavuttaminen tässä tasajännitemallissa myös parasta hyötysuhdetta?",
      "options": [
        "Ei, kuormateho ja hyötysuhde ovat eri tavoitteita.",
        "Kyllä, hyötysuhde on silloin aina 100 %.",
        "Kyllä, lähdevastus lakkaa silloin lämpenemästä."
      ],
      "correct": 0,
      "explanation": "Suurin kuormateho saadaan, kun kuormavastus ja lähdevastus ovat yhtä suuret. Ne vastaanottavat silloin yhtä paljon tehoa, joten hyötysuhde on 50 %."
    }
  },
  "transformer": {
    "title": "Muuntaja muuttaa jännitettä",
    "definition": "Muuntaja muuttaa vaihtojännitteen suuruutta kahden erillisen käämin avulla. Käämi on lenkeiksi kierretty johdin; muuttuva virta yhdessä käämissä synnyttää magneettisen vaikutuksen kautta jännitteen toiseen ilman suoraa johdinliitosta. Tässä ideaalissa eli häviöttömässä mallissa teho siirtyy eteenpäin kokonaan.",
    "why": "Sähköverkon suurta jännitettä voidaan alentaa muuntajalla ennen sähkön toimittamista rakennuksiin.",
    "terms": [
      {
        "term": "Ensiö ja toisio",
        "text": "Ensiö on lähteeseen liitetty ensimmäinen käämi ja toisio kuormaa syöttävä toinen käämi. Käämien välillä siirtyy energiaa, vaikka johtimet eivät ole yhteydessä."
      },
      {
        "term": "Kierrossuhde a = N₁/N₂",
        "text": "N₁ ja N₂ ovat käämien johdinkierrosten lukumäärät. Niiden suhde on yksikötön; a = 5 tarkoittaa viisi kertaa enemmän kierroksia ensiössä kuin toisiossa."
      },
      {
        "term": "Vaihtojännite U RMS (V)",
        "text": "Vaihtojännitteen napaisuus vaihtuu toistuvasti. Sen tehollinen eli RMS-arvo vastaa samaa vastusta yhtä paljon lämmittävää tasajännitettä; yksikkö on voltti (V)."
      },
      {
        "term": "Kuormavastus R_L (Ω)",
        "text": "Toisioon liitetty, energiaa vastaanottava vastus. Sen resistanssi ilmoitetaan ohmeina (Ω) ja virta ampeereina (A)."
      }
    ],
    "read": "Vasemmalla ovat lähde ja ensiökäämi, oikealla toisiokäämi ja kuormavastus; käämien välissä olevat kaksi viivaa kuvaavat niiden yhteistä magneettista sydäntä, eivät johtimia. Ylhäällä näkyy kierrossuhde N₁/N₂, alhaalla ensiövirta I₁ sekä toision jännite U₂ ja virta I₂.",
    "check": {
      "question": "Voiko tämä ideaalinen muuntaja tuottaa enemmän tehoa kuin siihen syötetään?",
      "options": [
        "Kyllä, jos toisiovirta kasvaa.",
        "Ei, ensiön ja toision tehot ovat yhtä suuret.",
        "Kyllä, koska käämien johtimet ovat erilliset."
      ],
      "correct": 1,
      "explanation": "Muuntaja voi muuttaa jännitteen ja virran suhdetta, mutta energia säilyy. Häviöttömässä mallissa lähtöteho on tulotehon suuruinen."
    }
  },
  "opamp": {
    "title": "Pieni jännite suuremmaksi",
    "definition": "Vahvistimella voidaan muodostaa pienestä tulojännitteestä suurempi ulostulojännite. Operaatiovahvistin on tähän käytettävä elektroninen komponentti, jossa on kaksi tuloa ja yksi lähtö. Ulostulon energia tulee erillisestä syöttölähteestä, ja tässä kokeilussa vastukset määräävät vahvistuksen.",
    "why": "Anturin pieni jännite voidaan vahvistaa helpommin mitattavaksi.",
    "terms": [
      {
        "term": "Tulo v_in ja lähtö v_out (V)",
        "text": "Tulo on tutkittava jännite ja lähtö vahvistimen muodostama jännite. Voltti (V) on jännitteen yksikkö; arvot mitataan valittuun 0 V vertailupisteeseen nähden."
      },
      {
        "term": "Vahvistus A",
        "text": "Yksikötön kerroin: vahvistus 2 muuttaa 1 V tulon 2 V lähdöksi, jos toimintarajat sallivat sen. Negatiivinen vahvistus vaihtaa lähtöjännitteen etumerkin."
      },
      {
        "term": "Takaisinkytkentä ja R_f (Ω)",
        "text": "Osa ulostulosta palautetaan vastuksen kautta miinusmerkittyyn tuloon, jotta lähtö asettuu vastusten määräämään arvoon. R_f on palautusvastus; kilo-ohmi (kΩ) on 1000 ohmia."
      },
      {
        "term": "Syöttörajat ja kyllästyminen (V)",
        "text": "Ulostulo ei voi kasvaa rajatta. Tämän opetusmallin rajat ovat −12 V ja +12 V; kyllästyminen tarkoittaa, että lähtö pysähtyy rajalle eikä enää seuraa vahvistuskerrointa."
      }
    ],
    "read": "Kolmio kuvaa vahvistinta: vasemmalla ovat sen + ja − tulot, oikealla lähtö v_out. Yläkautta palaava R_f-polku on takaisinkytkentä, ja oikealla näkyvä v_out-lukema on kuvan ±12 V rajoihin rajoitettu lähtöjännite.",
    "check": {
      "question": "Vahvistuslasku antaa tavoiteulostuloksi +16 V, mutta tämän mallin yläraja on +12 V. Mikä ulostulo näkyy?",
      "options": [
        "+16 V, koska vahvistuslasku ohittaa syöttörajan.",
        "0 V, koska vahvistin katoaa piiristä.",
        "+12 V, koska ulostulo kyllästyy ylärajalle."
      ],
      "correct": 2,
      "explanation": "Syöttöraja rajoittaa ulostuloa. +16 V on vain tavoite; tässä mallissa toteutunut lähtö pysähtyy +12 V:iin."
    }
  },
  "threephase": {
    "title": "Kolme vaihetta yhdessä",
    "definition": "Kolmivaihesähkössä käytetään kolmea yhtä nopeasti toistuvaa vaihtojännitettä, joiden napaisuus vaihtuu toistuvasti. Niiden aallot eivät saavuta huippua yhtä aikaa: huippujen väli on kolmasosa jaksosta eli 120°. Tässä symmetrisessä mallissa jänniteaallot ovat yhtä suuria ja kaikki kolme kuormavastusta samanarvoisia.",
    "why": "Kolmivaihesähköä käytetään esimerkiksi sähkömoottorien käyttämiseen ja suurten sähkötehojen siirtämiseen.",
    "terms": [
      {
        "term": "Vaihe-ero (°)",
        "text": "Kertoo, kuinka eri aikaan saman taajuuden aaltojen huiput tulevat. Yksi kokonainen jakso on 360 astetta (°), joten 120° on kolmasosa jaksosta."
      },
      {
        "term": "Pääjännite U_L ja vaihejännite U_φ (V)",
        "text": "Pääjännite mitataan kahden syöttöjohdon väliltä, vaihejännite yhden kuormavastuksen yli. Yksikkö on voltti (V); RMS-arvo vastaa samaa vastusta yhtä paljon lämmittävää tasajännitettä."
      },
      {
        "term": "Tähti Y ja kolmio Δ",
        "text": "Tähdessä kolme kuormavastusta liittyy yhteiseen pisteeseen. Kolmiossa vastukset yhdistävät syöttöjohdot pareittain; niiden resistanssi R ilmoitetaan ohmeina (Ω)."
      },
      {
        "term": "Linjavirta I_L ja vaihevirta I_φ (A)",
        "text": "Linjavirta kulkee syöttöjohdossa, vaihevirta yhdessä kuormavastuksessa; yksikkö on ampeeri (A). Symmetrisen tähtikuorman virrat kumoutuvat yhteiseen pisteeseen liitetyssä nollajohdossa N."
      }
    ],
    "read": "L₁, L₂ ja L₃ ovat kolme syöttöjohtoa; niiden oikealla puolella kuormavastukset muodostavat valitun tähden tai kolmion. Alhaalla U_φ ja I_φ tarkoittavat yhden vastuksen jännitettä ja virtaa, I_L syöttöjohdon virtaa; N: 0 A koskee tämän mallin symmetristä tähtikuormaa.",
    "check": {
      "question": "Mitä kolmen jännitteen välinen 120° vaihe-ero tarkoittaa?",
      "options": [
        "Jokaisen jännitteen suuruus on 120 V.",
        "Aaltojen huiput tulevat kolmasosan jaksoa eri aikaan.",
        "Jokaisen vastuksen resistanssi on 120 Ω."
      ],
      "correct": 1,
      "explanation": "Vaihe-ero kuvaa aaltojen ajoitusta. 120° on kolmasosa täydestä 360° jaksosta; se ei kerro jännitteen tai vastuksen suuruutta."
    }
  }
};
