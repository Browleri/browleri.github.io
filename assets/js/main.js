const translations = {
  en: {
    algorithms: "Algorithms",
    demo: "Demo data",
    back: "Back to projects",
    pageTitle: "Martti Koivisto | Software developer in Helsinki",
    metaDescription: "I’m a Helsinki-based software developer working on PlantSys. Explore my projects in adaptive learning, indoor air monitoring and investment analysis.",
    changeLanguage: "Switch to Finnish",
    darkMode: "Dark mode",
    portrait: "Martti Koivisto",
    role: "Software developer",
    work: "I develop software for monitoring industrial processes at PlantSys, part of Documtec. Before that, I spent five years as an investment analyst.",
    home: "My latest project started at home. I built a study app for my wife as she prepared for her second medical licensing exam in Finland.",
    ctaContact: "Get in touch",
    navLabel: "Portfolio sections",
    tabProjects: "Projects",
    tabExperience: "Experience",
    tabAbout: "About",
    tabStack: "Skills",
    tabContact: "Contact",
    projectsHeading: "Selected projects",
    filter: "Filter by tech",
    all: "All",
    clear: "Clear filter",
    heat: "MediStudy’s topic mastery view with simulated data",
    mobile: "Mobile study plan with simulated data",
    mediType: "Personal project · 2026",
    mediBody: "My wife could mark each answer as a guess, uncertain or certain. If she was sure and got it wrong, the app moved that question to the front of her review queue.",
    linkCase: "Read the case study",
    airPic: "Indoor air dashboard with simulated readings",
    airBody: "I wanted to keep my home air quality history on my own hardware. A Go service reads the sensor over Bluetooth, and SQLite writes to a USB drive to reduce wear on the Pi’s microSD card.",
    linkSource: "View on GitHub",
    fundPic: "Fund-O-Matic portfolio cash flow chart",
    linkDemo: "Watch demo",
    fundBody: "In private equity, investors commit capital before they know exactly when it will be needed. For my CS50x final project, I modelled those cash flows using evenly spaced payments and charted the portfolio totals.",
    linkRead: "Project notes",
    more: "Other projects (9)",
    stationsBody: "Our team built two routing engines for a rail network. The simulator checks for station conflicts and draws the routes on a map. We tested both engines with up to 100 trains.",
    documtecBody: "Our team used Elasticsearch to explore a dataset at the kood/Sisu × Documtec hackathon. We finished second.",
    labTitle: "Home lab",
    walkTitle: "WalkingPad Companion and Kylän tietäjä",
    walkBody: "My treadmill feeds a game prototype. A Python service listens to the WalkingPad over Bluetooth and stores each walk in SQLite. It only reads data, and a test checks that it never sends commands to the treadmill. In the game, set in Finnish mythology, walking builds a forest village.",
    labBody: "I run MediStudy and other services in Docker at home, with public addresses behind Cloudflare Tunnel. In October 2026 a server’s SSD failed and took its own monitoring down with it, unnoticed. Now two monitoring instances watch each other, all four machines back up nightly with an off-site copy, and I’ve tested restoring the databases.",
    lionsBody: "We built a forum with accounts, posts, comments and search. SQLite stores the discussions and bcrypt hashes passwords.",
    istekkiBody: "We tested an email monitoring service against a mock IMAP server and connected it to Gmail for the demo.",
    piBody: "A power cut corrupted my Pi’s microSD card. I moved Pi-hole’s databases to a USB drive, and the services that need it stop rather than write to the card if the drive is missing.",
    carsBody: "We built a comparison tool on top of a car catalogue API. The app suggests models based on the cars a visitor has already viewed.",
    portfolioBody: "I used this bilingual portfolio to explore working with Codex, from the first layouts to testing the site on small screens.",
    experience3Meta: "06/2026 – present",
    experience3Title: "Junior Software Developer · PlantSys / Documtec",
    experience3Body: "I work on PlantSys, a platform for monitoring industrial processes, and on Möyhy, which supports the next generation of PlantSys.",
    experience1Meta: "07/2020 – 09/2025",
    experience1Title: "Investment Analyst · Conficap Oy",
    experience1Body: "I analysed investments across asset classes and built internal tools for portfolio analysis and reporting.",
    experience2Meta: "10/2019 – 05/2020",
    experience2Title: "Finance roles · London",
    experience2Body: "I worked in financial analysis and reporting.",
    leadershipHeading: "Board roles and other commitments",
    conficapMeta: "09/2022 – present",
    conficapTitle: "Board Member · Conficap Oy",
    conficapBody: "I served as a deputy board member from March 2021 until September 2022.",
    leadership1Meta: "01/2022 – present",
    leadership1Title: "Co-founder · Suomen Metsä",
    leadership1Body: "We raised about €100,000 to buy and protect forest land in Finland.",
    leadership2Meta: "11/2021 – 10/2024",
    leadership2Title: "Board Member · E3 Innovations Oy",
    leadership2Body: "Board work at a vehicle data startup covered business strategy and fundraising.",
    leadership3Meta: "03/2018 – present",
    leadership3Title: "Board Member · ARE Oy",
    leadership3Body: "Board work covering strategy, performance and international expansion.",
    experienceHeading: "Work experience",
    aboutBody1: "I used Python in my finance studies to gather data for company valuations. Later, as an investment analyst, I built tools to help with portfolio analysis. Eventually I decided to make software development my day job.",
    aboutBody2: "I’m especially interested in backend services and in how software interacts with physical devices. At home, I experiment with both: a Raspberry Pi reads my indoor air sensor, and my treadmill feeds a game I’m building.",
    howIWorkQuote: "\"Fantastic collaboration experience throughout. Attention to details and the drive to learn and make it better is there. 100 % reliable and dedicated to the project.\"",
    howIWorkSource: "Peer feedback on a student project",
    educationHeading: "Education",
    education1Meta: "10/2025 – present",
    education1Title: "kood/Sisu — Full-Stack Software Development",
    education1Body: "Project-based training in Go, SQL and JavaScript. My average peer review score was 4.9/5 across 27 reviewers.",
    education2Meta: "04/2025 – 07/2025",
    education2Title: "CS50x · Harvard University",
    education2Body: "For my final project I built Fund-O-Matic using Python, Flask and SQLite.",
    education3Meta: "10/2018 – 09/2019",
    education3Title: "Lancaster University — Postgraduate Diploma in Finance",
    education3Body: "My final project used Python to collect financial data and model equity valuations.",
    education4Meta: "09/2015 – 08/2018",
    education4Title: "Católica Lisbon School of Business & Economics — BSc Management",
    education4Body: "I also studied in the Netherlands and the UK and interned in India.",
    aboutHeading: "About me",
    backendHeading: "Backend and data",
    backendInfo: "Go, Node.js, Fastify, Python, Flask, SQL, SQLite, Drizzle ORM and Elasticsearch.",
    frontendHeading: "Web and mobile",
    frontendInfo: "TypeScript, JavaScript, React, HTML and CSS. MediStudy uses IndexedDB to save answers when the connection drops.",
    aiHeading: "AI integration",
    aiInfo: "Anthropic API, source-linked tutoring, review of generated questions and usage limits in MediStudy.",
    opsHeading: "Testing and operations",
    opsInfo: "Vitest, Playwright, Go tests, Git, code reviews, Docker, Linux and Raspberry Pi.",
    ctaProjects: "View projects",
    stackHeading: "Skills in practice",
    contactBody: "I’m based in Helsinki. You can write to me in English or Finnish.",
    contactNamePlaceholder: "Your name",
    contactNameLabel: "Name",
    contactEmailPlaceholder: "you@example.com",
    contactEmailLabel: "Email",
    contactMessagePlaceholder: "What would you like to discuss?",
    contactMessageLabel: "Message",
    contactSubmit: "Send message",
    contactHeading: "Get in touch",
    siteNotes: "How I built this site",
    studyTitle: "MediStudy | Martti Koivisto",
    studyDescription: "How I built a study app for my wife’s second medical licensing exam in Finland.",
    caseDate: "Personal project · September–November 2026",
    caseLead: "I started building a study app for my wife about seven weeks before her second medical licensing exam in Finland. She began using it almost immediately.",
    caseResult: "She took the exam on 12 November 2026 and passed with a high grade.",
    demoNote: "MediStudy, called Kuulustelu in the app. All screenshots use simulated study data and example answers.",
    why: "From notes to daily practice",
    material: "The exam, Suomalainen terveydenhuolto, has three parts: social medicine, forensic medicine and prescribing. Finding material wasn’t the problem. Every time she sat down to study, she had to decide what to do first, and I wanted the app to make that decision for her.",
    materials: "I started with three study pages and structured notes. Each topic, paragraph and question got a stable identifier so I could correct the material without losing her progress. She could practise with flashcards, write essays or take a timed mock exam.",
    revision: "When a wrong answer matters most",
    confidence: "After choosing an answer, she’d also say whether she guessed, felt unsure or was confident. The app schedules another review even for a lucky guess. Wrong answers marked “certain” get first priority when they come up for review.",
    fsrs: "I wanted the schedule to adapt to a fixed deadline. The app uses the FSRS spaced repetition library and shortens the maximum review interval as the exam approaches. If there are too many reviews for the day, it prioritises material she’s likely to forget by exam day.",
    drillPic: "A mobile practice question asking how confident the learner is",
    guardrails: "A second opinion on essays",
    grade: "She graded her own essay against an outline first. She could then ask for AI feedback and compare the two assessments point by point. Her own assessment determined the next review. During a mock exam the tutor was switched off.",
    essayPic: "Example of a disagreement between the tutor and the learner on the third grading criterion",
    essayNote: "Example feedback on a fictional study plan. The learner and the tutor disagree on how to track progress.",
    errors: "Some tutor answers went wrong when the model went beyond the study notes. The app now flags those passages and lets the learner request a review. When I corrected an answer, the app also flagged the correction in any note where she had saved it.",
    loop: "What changed with use",
    feedback: "An early change limited new questions to topics she had marked as read. In October we added a follow-up to each clarification so she could reopen it if my answer didn’t help. A few days before the exam, she asked for a single printable sheet of Latin abbreviations and Roman numerals.",
    lesson: "At the start I was thinking about how to schedule revision. In the final week we used a browser test to make sure that list would fit on one sheet of A4.",
    engineering: "How it runs",
    architecture: "The React app and Telegram bot connect to a Fastify server that handles scheduling, SQLite storage and optional AI calls.",
    offline: "The app runs on my home server in Docker, with automated backups. If her phone lost its connection mid-session, IndexedDB held the answers until it reconnected. Each answer carried its original timestamp and a unique ID, so it counted for the day it was answered and a retry couldn’t count it twice. Telegram quizzes fed into the same schedule. The same code now runs a second course, with its own title, exam date and topics in a configuration file.",
    limitsHeading: "Limits and security",
    limitsAccess: "The app is on the public internet, so it sets its own limits on both access and AI spending. Passwords are hashed with Argon2, and repeated failed logins lock the account for longer each time. The container runs with a read-only file system and no extra privileges. It publishes no ports: the public address goes through a Cloudflare Tunnel.",
    limitsBudget: "The AI features are optional. The app has a monthly budget for the whole instance and hourly limits for each user. In October, essay feedback and clarifying questions used up the monthly budget twice within a week. AI requests stopped with a clear message, practice carried on, and I raised the budget. If the API account itself ran out of credit, I got a Telegram notice.",
    roleHeading: "My role and Claude Code",
    ownership: "I planned the adaptive review system, home server setup and Telegram quizzes. I also wanted the app to work without AI, with human review for any questions generated by the model. I asked Claude Code to propose solutions, reviewed the plans and directed the implementation. Claude Code implemented features and wrote tests under my direction. My wife’s feedback shaped what we changed next.",
    tests: "Vitest covers scheduling and scoring. Playwright tests exercise full workflows, including answering a question offline and syncing it when the connection returns.",
    match: "matching projects",
    oneMatch: "matching project",
    techAction: "Filter projects by"
  },
  fi: {
    algorithms: "Algoritmit",
    demo: "Esimerkkidata",
    back: "Takaisin projekteihin",
    pageTitle: "Martti Koivisto | Ohjelmistokehittäjä Helsingissä",
    metaDescription: "Kehitän teollisuuden ohjelmistoja PlantSysillä. Tutustu projekteihini opiskelun, sisäilman seurannan ja sijoitusanalyysin parissa.",
    changeLanguage: "Vaihda englantiin",
    darkMode: "Tumma teema",
    portrait: "Martti Koivisto",
    role: "Ohjelmistokehittäjä",
    work: "Kehitän Documtecin PlantSys-tiimissä ohjelmistoja teollisuuden prosessien seurantaan. Aiemmin työskentelin viisi vuotta sijoitusanalyytikkona.",
    home: "Viimeisin projektini sai alkunsa kotona. Rakensin vaimolleni opiskelusovelluksen, kun hän valmistautui lääkärin toiseen laillistamiskuulusteluun Suomessa.",
    ctaContact: "Ota yhteyttä",
    navLabel: "Portfolion osiot",
    tabProjects: "Projektit",
    tabExperience: "Kokemus",
    tabAbout: "Minusta",
    tabStack: "Taidot",
    tabContact: "Yhteys",
    projectsHeading: "Valikoidut projektit",
    filter: "Suodata",
    all: "Kaikki",
    clear: "Poista suodatus",
    heat: "MediStudyn osaamisnäkymä esimerkkitiedoilla",
    mobile: "Päivän harjoitukset puhelimessa esimerkkitiedoilla",
    mediType: "Oma projekti · 2026",
    mediBody: "Vaimoni sai arvioida, kuinka varma hän oli vastauksestaan. Jos hän oli varma mutta vastasi väärin, sovellus nosti kysymyksen kertausjonon kärkeen.",
    linkCase: "Lue projektista",
    airPic: "Sisäilman seuranta esimerkkimittauksilla",
    airBody: "Halusin säilyttää kotini sisäilman mittaushistorian omalla laitteellani. Go-palvelu lukee anturia Bluetoothilla. SQLite tallentaa mittaukset USB-muistiin, jotta Raspberry Pi -tietokoneen muistikortti kuluisi vähemmän.",
    linkSource: "Avaa GitHubissa",
    fundPic: "Fund-O-Maticin kassavirtaennuste",
    linkDemo: "Katso demo",
    fundBody: "Pääomasijoittaja sitoutuu sijoitukseen ennen kuin tietää tarkkaan, milloin rahat tarvitaan. CS50x-lopputyössäni mallinsin rahastojen kassavirtoja tasaisin maksuin ja piirsin niistä koko salkun ennusteen.",
    linkRead: "Projektikuvaus",
    more: "Muut projektit (9)",
    stationsBody: "Rakensimme ryhmässä kaksi erilaista junien reititysratkaisua. Simulaattori tarkistaa asemien kapasiteetin ja piirtää reitit kartalle. Testasimme molempia ratkaisuja jopa sadalla junalla.",
    documtecBody: "Tutkimme aineistoa Elasticsearchin avulla kood/Sisun ja Documtecin hackathonissa. Tiimimme sijoittui toiseksi.",
    labTitle: "Kotipalvelimet",
    walkTitle: "WalkingPad Companion ja Kylän tietäjä",
    walkBody: "Kävelymattoni syöttää tietoja pelin prototyyppiin. Python-palvelu kuuntelee WalkingPadia Bluetoothilla ja tallentaa jokaisen kävelyn SQLiteen. Palvelu vain lukee tietoja, ja testi varmistaa, ettei se koskaan lähetä komentoja matolle. Suomalaiseen mytologiaan perustuvassa pelissä kävely rakentaa korpikylää.",
    labBody: "Ajan MediStudya ja muita palveluita kotona Dockerissa, ja julkiset osoitteet kulkevat Cloudflare Tunnelin kautta. Lokakuussa 2026 yhden palvelimen SSD-levy hajosi ja vei palvelimen oman valvonnan mukanaan huomaamatta. Nyt kaksi valvontapalvelua seuraa toisiaan, kaikki neljä konetta varmuuskopioidaan joka yö myös talon ulkopuolelle, ja olen testannut tietokantojen palauttamisen.",
    lionsBody: "Rakensimme keskustelufoorumin, jossa voi julkaista, kommentoida ja hakea viestejä. Keskustelut tallentuvat SQLiteen ja salasanat suojataan bcryptillä.",
    istekkiBody: "Testasimme sähköpostin seurantapalvelua simuloidulla IMAP-palvelimella ja liitimme sen demoa varten Gmailiin.",
    piBody: "Sähkökatko vioitti Raspberry Pi -tietokoneen muistikorttia. Siirsin Pi-holen tietokannat USB-muistiin. Jos muisti puuttuu, sitä tarvitsevat palvelut pysähtyvät eivätkä kirjoita kortille.",
    carsBody: "Rakensimme autorajapinnan päälle vertailutyökalun. Sovellus ehdottaa malleja jo katseltujen autojen perusteella.",
    portfolioBody: "Kokeilin tässä kaksikielisessä portfoliossa työskentelyä Codexin kanssa ensimmäisistä luonnoksista mobiilinäkymien testaamiseen.",
    experience3Meta: "06/2026 – nykyhetki",
    experience3Title: "Junioriohjelmistokehittäjä · PlantSys / Documtec",
    experience3Body: "Osallistun teollisuuden prosessien seurantaan käytettävän PlantSysin ja sen seuraavan sukupolven pohjana toimivan Möyhyn kehittämiseen.",
    experience1Meta: "07/2020 – 09/2025",
    experience1Title: "Sijoitusanalyytikko · Conficap Oy",
    experience1Body: "Analysoin eri omaisuusluokkien sijoituksia ja rakensin sisäisiä työkaluja salkkuanalyysiin ja raportointiin.",
    experience2Meta: "10/2019 – 05/2020",
    experience2Title: "Rahoitusalan tehtävät · Lontoo",
    experience2Body: "Työskentelin taloudellisen analyysin ja raportoinnin parissa.",
    leadershipHeading: "Luottamustehtävät ja muu toiminta",
    conficapMeta: "09/2022 – nykyhetki",
    conficapTitle: "Hallituksen jäsen · Conficap Oy",
    conficapBody: "Toimin hallituksen varajäsenenä maaliskuusta 2021 syyskuuhun 2022.",
    leadership1Meta: "01/2022 – nykyhetki",
    leadership1Title: "Perustajajäsen · Suomen Metsä",
    leadership1Body: "Keräsimme noin 100 000 euroa metsämaan hankintaan ja suojeluun Suomessa.",
    leadership2Meta: "11/2021 – 10/2024",
    leadership2Title: "Hallituksen jäsen · E3 Innovations Oy",
    leadership2Body: "Osallistuin ajoneuvodataa hyödyntävän startupin liiketoiminnan ja varainhankinnan suunnitteluun.",
    leadership3Meta: "03/2018 – nykyhetki",
    leadership3Title: "Hallituksen jäsen · ARE Oy",
    leadership3Body: "Hallitustyössä käsittelen muun muassa strategiaa, tuloskehitystä ja kansainvälistymistä.",
    experienceHeading: "Työkokemus",
    aboutBody1: "Käytin Pythonia rahoituksen opinnoissani yritysten arvonmääritykseen tarvittavan datan keräämiseen. Sijoitusanalyytikkona rakensin työkaluja salkkuanalyysin tueksi. Lopulta päätin tehdä ohjelmistokehityksestä ammattini.",
    aboutBody2: "Minua kiinnostavat erityisesti taustapalvelut ja ohjelmistojen yhteys fyysisiin laitteisiin. Kotona kokeilen molempia: Raspberry Pi lukee sisäilma-anturiani, ja kävelymattoni syöttää tietoja rakentamaani peliin.",
    howIWorkQuote: "\"Yhteistyö sujui läpi projektin erinomaisesti. Huolellisuus ja halu oppia sekä kehittyä näkyivät selvästi. 100 % luotettava ja omistautunut projektille.\"",
    howIWorkSource: "Vertaispalaute opiskeluprojektista",
    educationHeading: "Koulutus",
    education1Meta: "10/2025 – nykyhetki",
    education1Title: "kood/Sisu — Full-Stack Software Development",
    education1Body: "Opiskelen ohjelmistokehitystä Go-, SQL- ja JavaScript-projekteissa. Vertaisarvioideni keskiarvo oli 4,9/5 (27 arvioijaa).",
    education2Meta: "04/2025 – 07/2025",
    education2Title: "CS50x · Harvardin yliopisto",
    education2Body: "Rakensin lopputyönäni Fund-O-Maticin Pythonilla, Flaskilla ja SQLitella.",
    education3Meta: "10/2018 – 09/2019",
    education3Title: "Lancaster University — Postgraduate Diploma in Finance",
    education3Body: "Keräsin lopputyössäni talousdataa ja mallinsin osakkeiden arvoa Pythonilla.",
    education4Meta: "09/2015 – 08/2018",
    education4Title: "Católica Lisbon School of Business & Economics — BSc Management",
    education4Body: "Olin vaihto-opiskelijana Alankomaissa ja Isossa-Britanniassa sekä harjoittelussa Intiassa.",
    aboutHeading: "Minusta",
    backendHeading: "Taustapalvelut ja data",
    backendInfo: "Go, Node.js, Fastify, Python, Flask, SQL, SQLite, Drizzle ORM ja Elasticsearch.",
    frontendHeading: "Verkko ja mobiili",
    frontendInfo: "TypeScript, JavaScript, React, HTML ja CSS. MediStudy tallentaa vastaukset IndexedDB:hen verkkokatkon aikana.",
    aiHeading: "Tekoälyintegraatiot",
    aiInfo: "Anthropic-rajapinta, lähteisiin viittaava opastaja, generoitujen kysymysten tarkistus ja käyttörajat MediStudyssä.",
    opsHeading: "Testaus ja ylläpito",
    opsInfo: "Vitest, Playwright, Go-testit, Git, koodikatselmoinnit, Docker, Linux ja Raspberry Pi.",
    ctaProjects: "Katso projektit",
    stackHeading: "Taidot käytännössä",
    contactBody: "Asun Helsingissä. Voit kirjoittaa minulle suomeksi tai englanniksi.",
    contactNamePlaceholder: "Nimesi",
    contactNameLabel: "Nimi",
    contactEmailPlaceholder: "nimi@esimerkki.fi",
    contactEmailLabel: "Sähköposti",
    contactMessagePlaceholder: "Mistä haluaisit jutella?",
    contactMessageLabel: "Viesti",
    contactSubmit: "Lähetä viesti",
    contactHeading: "Ota yhteyttä",
    siteNotes: "Tietoa sivustosta",
    studyTitle: "MediStudy | Martti Koivisto",
    studyDescription: "Kuinka rakensin vaimolleni opiskelusovelluksen lääkärin toiseen laillistamiskuulusteluun.",
    caseDate: "Oma projekti · Syys–marraskuu 2026",
    caseLead: "Aloin rakentaa vaimolleni opiskelusovellusta noin seitsemän viikkoa ennen lääkärin toista laillistamiskuulustelua. Hän otti sovelluksen käyttöön lähes heti.",
    caseResult: "Hän osallistui kuulusteluun 12.11.2026 ja läpäisi sen korkealla arvosanalla.",
    demoNote: "MediStudyn nimi käyttöliittymässä on Kuulustelu. Kaikissa kuvissa näkyvät opiskelutiedot ja vastaukset ovat esimerkkejä.",
    why: "Muistiinpanoista päivän harjoituksiin",
    material: "Suomalainen terveydenhuolto -kuulustelussa on kolme osaa: sosiaalilääketiede, oikeuslääketiede ja reseptioppi. Materiaalista ei ollut pulaa. Joka kerta opiskelemaan istuessaan hänen piti päättää, mistä aloittaa, ja halusin sovelluksen tekevän sen päätöksen hänen puolestaan.",
    materials: "Lähdin liikkeelle kolmesta opiskelusivusta ja jäsennellyistä muistiinpanoista. Aiheet, kappaleet ja kysymykset saivat pysyvät tunnisteet, jotta pystyin korjaamaan materiaalia kesken opiskelun ja säilyttämään harjoitushistorian. Vaimoni pystyi kertaamaan muistikorteilla, kirjoittamaan esseitä ja tekemään ajastettuja harjoituskokeita.",
    revision: "Kun omasta vastauksestaan on varma",
    confidence: "Vastauksen valittuaan vaimoni kertoi, arvasiko hän, oliko hän epävarma vai tiesikö hän mielestään vastauksen. Oikein arvattua asiaa piti vielä harjoitella. Väärä vastaus, josta hän oli varma, nousi kertausvuorossa olevien kysymysten kärkeen.",
    fsrs: "Halusin kertauksen mukautuvan kiinteään koepäivään. Sovellus käyttää jaksotettuun kertaukseen FSRS-kirjastoa ja lyhentää pisintä kertausväliä kokeen lähestyessä. Jos päivän aika ei riitä kaikkeen, etusijalle nousevat asiat, jotka todennäköisimmin unohtuvat kokeeseen mennessä.",
    drillPic: "Puhelimen harjoitusnäkymä kysyy, kuinka varma opiskelija on vastauksestaan",
    guardrails: "Toinen näkökulma esseisiin",
    grade: "Vaimoni arvioi esseensä ensin itse vastausrungon avulla. Sen jälkeen hän saattoi pyytää tekoälyltä palautetta ja verrata arvioita kohta kohdalta. Oma arvio määräsi seuraavan kertausajan. Harjoituskokeen ajaksi tekoälyopastaja kytkeytyi pois päältä.",
    essayPic: "Esimerkki opiskelijan ja tekoälyn eriävistä arvioista vastausrungon kolmannessa kohdassa",
    essayNote: "Esimerkkipalaute kuvitteellisesta opiskelusuunnitelmasta. Opiskelija ja opastaja ovat eri mieltä siitä, onko edistymisen seuranta kuvattu riittävän tarkasti.",
    errors: "Osa opastajan vastauksista meni pieleen, kun malli täydensi oppimateriaalia omilla tiedoillaan. Sovellus merkitsee nämä kohdat varoituksella ja antaa opiskelijan pyytää tarkistusta. Kun korjasin vastauksen, sovellus näytti korjauksen myös muistiinpanossa, johon vaimoni oli tallentanut vastauksen.",
    loop: "Mitä käyttö opetti",
    feedback: "Yksi ensimmäisistä muutoksista rajasi uudet kysymykset aiheisiin, jotka vaimoni oli merkinnyt luetuiksi. Lokakuussa lisäsimme tarkennuksiin jatkokysymyksen, jotta hän saattoi avata pyynnön uudelleen, jos vastaukseni ei auttanut. Muutama päivä ennen koetta hän toivoi latinan lyhenteet ja roomalaiset numerot yhdelle tulostettavalle sivulle.",
    lesson: "Alussa mietin, miten ajoittaisin kertaukset. Viimeisellä viikolla varmistimme selaintestillä, että lista todella mahtui yhdelle A4-arkille.",
    engineering: "Tekninen toteutus",
    architecture: "React-sovellus ja Telegram-botti ovat yhteydessä Fastify-palvelimeen, joka hoitaa kertauksen, SQLite-tallennuksen ja valinnaiset tekoälykutsut.",
    offline: "Sovellus toimii kotipalvelimellani Dockerissa, ja varmuuskopiointi on automatisoitu. Jos puhelimen verkkoyhteys katkesi kesken harjoituksen, selain tallensi vastaukset IndexedDB:hen yhteyden palautumiseen asti. Alkuperäinen aikaleima ja yksilöllinen tunniste estivät vastausten kirjautumisen väärälle päivälle tai kahteen kertaan. Telegramin pistokokeet käyttivät samaa kertausaikataulua. Sama koodi pyörittää nyt myös toista kurssia, jonka nimi, koepäivä ja aihealueet määritellään asetustiedostossa.",
    limitsHeading: "Rajat ja tietoturva",
    limitsAccess: "Sovellus on julkisessa verkossa, joten se rajoittaa itse sekä pääsyä että tekoälyn kuluja. Salasanat tallennetaan Argon2-tiivisteinä, ja toistuvat väärät kirjautumisyritykset lukitsevat tunnuksen joka kerta pidemmäksi aikaa. Kontin tiedostojärjestelmä on vain luku -tilassa ilman lisäoikeuksia. Kontilla ei ole avoimia portteja: julkinen osoite kulkee Cloudflare Tunnelin kautta.",
    limitsBudget: "Tekoälyominaisuudet ovat valinnaisia. Sovelluksella on koko palvelua koskeva kuukausikiintiö ja jokaiselle käyttäjälle tuntikohtaiset rajat. Lokakuussa esseepalaute ja tarkentavat kysymykset käyttivät kuukausikiintiön loppuun kahdesti viikon sisällä. Tekoälypyynnöt pysähtyivät selkeään ilmoitukseen, harjoittelu jatkui ja nostin kiintiötä. Jos API-tilin saldo loppui, sain ilmoituksen Telegramiin.",
    roleHeading: "Oma työni ja Claude Code",
    ownership: "Ideoin mukautuvan kertauksen, kotipalvelinratkaisun ja Telegram-pistokokeet. Halusin, että sovellus toimii myös ilman tekoälyä ja että ihminen tarkistaa mallin tuottamat kysymykset ennen käyttöä. Pyysin Claude Codelta ratkaisuehdotuksia, tarkistin suunnitelmat ja ohjasin toteutusta. Claude Code toteutti ominaisuuksia ja kirjoitti testejä. Vaimoni palaute ohjasi sitä, mitä muutimme seuraavaksi.",
    tests: "Kertauksen ja pisteytyksen toiminta tarkistetaan Vitestillä. Playwright-testeissä käydään läpi kokonaisia käyttötilanteita, kuten vastaaminen ilman verkkoyhteyttä ja vastauksen synkronointi yhteyden palattua.",
    match: "osumaa",
    oneMatch: "osuma",
    techAction: "Suodata projektit tekniikalla"
  }
};

const root = document.documentElement;
const tabs = [...document.querySelectorAll("[data-tab]")];
const panels = [...document.querySelectorAll("[data-panel]")];
const techButtons = [...document.querySelectorAll("[data-tech]")];
const cards = [...document.querySelectorAll(".project-card")];
const archive = document.querySelector(".archive");
const results = document.querySelector(".results");
const filters = document.querySelector("#filters");
const filterToggle = document.querySelector(".filter-toggle");
let activeTech = null;

// Private browsing or a storage policy can prevent either operation.
function preference(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch {
    // The controls still work for this visit.
  }
}

function setLanguage(language) {
  const strings = translations[language];
  if (document.querySelector(".language-toggle")) root.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = strings[element.dataset.i18n];
  });
  const attributes = { content: "content", placeholder: "placeholder", aria: "aria-label", alt: "alt" };
  for (const [key, attribute] of Object.entries(attributes)) {
    document.querySelectorAll("[data-i18n-" + key + "]").forEach(element => {
      element.setAttribute(attribute, strings[element.getAttribute("data-i18n-" + key)]);
    });
  }
  techButtons.forEach(button => {
    button.setAttribute("aria-label", strings.techAction + " " + button.textContent);
  });
  if (activeTech) updateCount();
}

function setTheme(theme) {
  root.dataset.theme = theme;
  document.querySelector(".theme-toggle")?.setAttribute("aria-pressed", theme === "dark");
}

const savedLanguage = preference("language");
const savedTheme = preference("theme");
setLanguage(["fi", "en"].includes(savedLanguage) ? savedLanguage : navigator.language.startsWith("fi") ? "fi" : "en");
setTheme(["light", "dark"].includes(savedTheme) ? savedTheme : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

document.querySelector(".language-toggle")?.addEventListener("click", () => {
  setLanguage(root.lang === "fi" ? "en" : "fi");
  preference("language", root.lang);
});
const themeButton = document.querySelector(".theme-toggle");
themeButton?.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  preference("theme", root.dataset.theme);
});
const controls = document.querySelector(".controls");
if (controls) controls.hidden = false;
if (themeButton) themeButton.hidden = false;

// Only enhance the section links into tabs once the script is available.
function selectTab(name) {
  const selected = tabs.find(tab => tab.dataset.tab === name) || tabs[0];
  tabs.forEach(tab => {
    tab.setAttribute("aria-selected", tab === selected);
    tab.tabIndex = tab === selected ? 0 : -1;
  });
  panels.forEach(panel => {
    panel.hidden = panel.dataset.panel !== selected.dataset.tab;
  });
  return selected;
}

function navigate(name, focus = false) {
  const tab = selectTab(name);
  if (location.hash !== tab.hash) history.pushState(null, "", tab.hash);
  if (focus) tab.focus({ preventScroll: true });
  tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  document.getElementById(tab.dataset.tab).scrollIntoView();
}

function initTabs() {
  document.querySelector(".tabs").setAttribute("role", "tablist");
  panels.forEach(panel => {
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", "tab-" + panel.id);
    panel.tabIndex = 0;
  });
  tabs.forEach((tab, i) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", tab.dataset.tab);
    tab.addEventListener("keydown", event => {
      const shifts = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
      if (!Object.hasOwn(shifts, event.key)) return;
      event.preventDefault();
      navigate(tabs[(shifts[event.key] + tabs.length) % tabs.length].dataset.tab, true);
    });
  });
  document.querySelectorAll("[data-tab], [data-tab-link]").forEach(link => {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(link.dataset.tab || link.dataset.tabLink, true);
    });
  });

  function restoreTab() {
    const name = location.hash.slice(1);
    const tab = selectTab(name);
    if (tab.dataset.tab === name) {
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
      document.getElementById(name).scrollIntoView();
    }
  }
  restoreTab();
  window.addEventListener("hashchange", restoreTab);
}

function updateCount() {
  const count = cards.filter(card => !card.hidden).length;
  const name = techButtons.find(button => button.dataset.tech === activeTech).textContent;
  const strings = translations[root.lang];
  results.querySelector("[role=status]").textContent =
    name + " · " + count + " " + (count === 1 ? strings.oneMatch : strings.match);
}

function showFilters(open) {
  filters.hidden = !open;
  filterToggle.setAttribute("aria-expanded", open);
}

function applyTechFilter(tech) {
  activeTech = tech === activeTech ? null : tech;
  cards.forEach(card => {
    const match = card.dataset.tags.split(/\s+/).includes(activeTech);
    card.hidden = Boolean(activeTech && !match);
    card.classList.toggle("is-highlight", match);
  });
  techButtons.forEach(button => {
    const pressed = button.dataset.tech === activeTech;
    button.classList.toggle("is-active", pressed);
    button.setAttribute("aria-pressed", pressed);
  });
  filters.querySelector("[data-clear]").setAttribute("aria-pressed", !activeTech);
  // Matching archive entries appear immediately below the featured matches.
  archive.open = Boolean(activeTech);
  archive.hidden = Boolean(activeTech && !archive.querySelector(".is-highlight"));
  results.hidden = !activeTech;
  if (activeTech) updateCount();
}

function initFilters() {
  filterToggle.hidden = false;
  filterToggle.addEventListener("click", () => showFilters(filters.hidden));
  techButtons.forEach(button => {
    button.disabled = false;
    button.addEventListener("click", () => {
      applyTechFilter(button.dataset.tech);
      if (!filters.contains(button)) {
        showFilters(false);
        (activeTech ? results.querySelector("button") : filterToggle).focus({ preventScroll: true });
      }
      document.querySelector("#projects").scrollIntoView();
    });
  });
  document.querySelectorAll("[data-clear]").forEach(button => {
    button.addEventListener("click", () => {
      applyTechFilter(null);
      if (filters.hidden || results.contains(button)) filterToggle.focus({ preventScroll: true });
    });
  });
  applyTechFilter(null);
}

if (tabs.length) {
  initFilters();
  initTabs();
}
