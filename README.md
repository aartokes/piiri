# Piiri — piirianalyysi askel kerrallaan

Suomenkielinen, interaktiivinen piirianalyysin oppimisalusta. Sisältää 24 ohjattua oppituntia, interaktiiviset piiri- ja taajuussimulaatiot, harjoitustehtävät, vaihtuvat kertaushaasteet sekä kaavakokoelman ja sanaston.

Oppimistilanne tallentuu paikallisesti selaimeen (`localStorage`), eikä sivusto vaadi taustapalvelinta tai ulkoisia riippuvuuksia.

## Rakenne

- `source/dist/` — käyttövalmis staattinen verkkosivusto (`index.html`, tyylit ja sovellusmoduulit)
- `source/verify.cjs` — automaattinen tarkistussarja laskennalle, simulaatioille ja oppimispolulle
- `avaa.mjs` / `Avaa-sivusto.cmd` — paikallinen kehitys- ja esikatselupalvelin
- `wrangler.jsonc` — staattisen sivuston julkaisumääritys (Cloudflare)

## Paikallinen käyttö

Tarvitset Node.js:n (versio 20 tai uudempi):

```bash
node avaa.mjs
```

Avaa selaimessa `http://127.0.0.1:4173` (voit valita toisen portin esim. `node avaa.mjs 4174`). Windowsissa voit myös käynnistää `Avaa-sivusto.cmd`.

## Testaus

```bash
cd source
node verify.cjs
```
