// Podešavanja sajta. Posle svake izmene pokrenuti: node build.mjs
export const site = {
  // Potvrđena službena adresa projekta. Dok je prazno, red „E-mail“ se ne prikazuje.
  email: '',
  // Konačna adresa sajta bez kose crte na kraju, npr. 'https://natshield.example.rs'.
  // Kada je uneta, generišu se canonical i hreflang oznake, sitemap.xml i robots.txt.
  url: 'https://natshield.rs',
  // IndexNow ključ. Po pravilima je javan i objavljuje se kao /<ključ>.txt.
  indexNowKey: 'f456388de785903899a8f8f825b49d21',
};

// Redosled određuje navigaciju i vezu „Sledeća stranica“.
export const pages = [
  { id: 'home',
    sr: { file: 'index', nav: 'Početna', title: 'NATSHIELD: Snaga probiotika – prirodni štit protiv bakterijske virulencije', desc: 'Naučnoistraživački projekat o potencijalu probiotskih mikroorganizama i njihovih bezćelijskih supernatanata u borbi protiv antimikrobne rezistencije.' },
    en: { file: 'index', nav: 'Home', title: 'NATSHIELD: Probiotic Power – A Natural Shield Against Bacterial Virulence', desc: 'A research project exploring probiotic microorganisms and their cell-free supernatants to support innovative strategies against antimicrobial resistance.' } },
  { id: 'about',
    sr: { file: 'o-projektu', nav: 'O projektu', desc: 'Zašto NATSHIELD: antimikrobna rezistencija, antivirulentna strategija, uloga probiotika i međunarodna saradnja.' },
    en: { file: 'about', nav: 'About the project', desc: 'Why NATSHIELD: antimicrobial resistance, the anti-virulence strategy, the role of probiotics and international collaboration.' } },
  { id: 'objectives',
    sr: { file: 'ciljevi', nav: 'Ciljevi', desc: 'Četiri cilja projekta NATSHIELD: saradnja sa dijasporom, napredne metode, antivirulentni potencijal i razmena znanja.' },
    en: { file: 'objectives', nav: 'Objectives', desc: 'The four NATSHIELD objectives: diaspora collaboration, advanced methods, anti-virulence potential and knowledge exchange.' } },
  { id: 'research',
    sr: { file: 'istrazivanje', nav: 'Istraživanje', desc: 'Naučni pristup, faktori virulencije Gram-negativnih bakterija i planirane metode projekta NATSHIELD.' },
    en: { file: 'research', nav: 'Research', desc: 'Scientific approach, virulence factors of Gram-negative bacteria and the methods planned in NATSHIELD.' } },
  { id: 'packages',
    sr: { file: 'radni-paketi', nav: 'Radni paketi', desc: 'Pet radnih paketa projekta NATSHIELD i njihovi rukovodioci.' },
    en: { file: 'work-packages', nav: 'Work packages', desc: 'The five NATSHIELD work packages and their leaders.' } },
  { id: 'team',
    sr: { file: 'projektni-tim', nav: 'Projektni tim', desc: 'Istraživači projekta NATSHIELD sa Farmaceutskog fakulteta Univerziteta u Beogradu i Instituta Pasteur u Parizu.' },
    en: { file: 'project-team', nav: 'Project team', desc: 'NATSHIELD researchers from the Faculty of Pharmacy, University of Belgrade, and Institut Pasteur, Paris.' } },
  { id: 'activities',
    sr: { file: 'aktivnosti', nav: 'Aktivnosti i novosti', desc: 'Planirane istraživačke posete, obuke, predavanja, radionice i naučni skupovi projekta NATSHIELD.' },
    en: { file: 'activities', nav: 'Activities & news', desc: 'Planned research visits, training, lectures, workshops and scientific meetings of the NATSHIELD project.' } },
  { id: 'results',
    sr: { file: 'rezultati', nav: 'Rezultati i publikacije', desc: 'Prethodno ostvareni rezultati, očekivani rezultati i publikacije projekta NATSHIELD.' },
    en: { file: 'results', nav: 'Results & publications', desc: 'Previous achievements, expected outcomes and publications of the NATSHIELD project.' } },
  { id: 'open',
    sr: { file: 'otvorena-nauka', nav: 'Otvorena nauka i značaj', desc: 'Otvoreni pristup, repozitorijum FARFAR, FAIR principi i dugoročni značaj projekta NATSHIELD.' },
    en: { file: 'open-science', nav: 'Open science & impact', desc: 'Open access, the FARFAR repository, FAIR principles and the long-term impact of NATSHIELD.' } },
  { id: 'partners',
    sr: { file: 'partneri', nav: 'Partneri i finansiranje', desc: 'Farmaceutski fakultet Univerziteta u Beogradu, Institut Pasteur i Fond za nauku Republike Srbije.' },
    en: { file: 'partners', nav: 'Partners & funding', desc: 'Faculty of Pharmacy, University of Belgrade, Institut Pasteur and the Science Fund of the Republic of Serbia.' } },
  { id: 'contact',
    sr: { file: 'kontakt', nav: 'Kontakt', desc: 'Kontakt podaci projektnog tima NATSHIELD.' },
    en: { file: 'contact', nav: 'Contact', desc: 'Contact details of the NATSHIELD project team.' } },
];

export const ui = {
  sr: { lang: 'sr-Latn', skip: 'Pređi na sadržaj', menu: 'Meni', nav: 'Glavna navigacija', homeLabel: 'NATSHIELD, početna strana',
        other: 'English', otherLang: 'en', next: 'Sledeća stranica',
        fund: 'Projekat NATSHIELD finansira Fond za nauku Republike Srbije u okviru programa saradnje sa naučnom dijasporom.',
        email: 'E-mail' },
  en: { lang: 'en', skip: 'Skip to content', menu: 'Menu', nav: 'Main navigation', homeLabel: 'NATSHIELD, home page',
        other: 'Srpski', otherLang: 'sr-Latn', next: 'Next page',
        fund: 'NATSHIELD is funded by the Science Fund of the Republic of Serbia under its scientific diaspora collaboration programme.',
        email: 'Email' },
};
