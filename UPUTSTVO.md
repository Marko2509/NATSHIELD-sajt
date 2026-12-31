# NATSHIELD sajt

Na server se postavlja **ceo sadržaj foldera `dist/`** (uključujući `.htaccess` ako je server Apache). Sajt je statičan i ne traži bazu ni PHP. Stranice se mogu pregledati i lokalno, otvaranjem `dist/index.html`.

## Izmene

1. Tekstovi su u `src/sr/` i `src/en/`, po jedan HTML fajl za svaku stranicu.
2. Podešavanja, navigacija i opisi za pretraživače su u `src/site.mjs`.
3. Posle izmene pokrenuti `node build.mjs` (Node 18 ili noviji, bez instalacije paketa).

Ne menjati fajlove u `dist/` ručno: sledeće pokretanje ih prepisuje.

## Obavezno pre objave

- `src/site.mjs`, polje `email`: uneti potvrđenu adresu. Dok je prazno, red za e-mail se ne prikazuje.
- Kada tim odobri tekstove, iz `.github/workflows/pages.yml` ukloniti korak koji dodaje `noindex`. Do tada pretraživači ne prikazuju sajt.
- Potvrditi zvanja i afilijacije, pa ukloniti napomenu na vrhu stranice tima.
- Potvrditi obaveznu formulaciju zahvalnice Fonda i pravila za logotipe.
- Stručno pregledati ilustracije i kratke opise uz njih (`src/figures.mjs`). Nisu deo dostavljenog teksta.
- Proći ostatak interne kontrolne liste iz izvornog dokumenta.

## Nova vest

U `src/sr/aktivnosti.html` i `src/en/activities.html`, u odeljku Novosti / News, zameniti postojeći pasus:

```html
<h3>Naslov</h3>
<p><time datetime="2026-05-12">12. maj 2026.</time>, Beograd</p>
<p>Šta je ostvareno, ko je učestvovao i značaj za projekat.</p>
```

Fotografije staviti u `dist/assets/` tek uz saglasnost za objavu, sa atributima `alt`, `width`, `height` i `loading="lazy"`.

## Fontovi

Archivo i STIX Two Text, licenca SIL OFL (tekst licence je uz fontove). Sadrže samo znakove za srpsku latinicu i engleski; za ćirilicu je potreban novi podskup.
