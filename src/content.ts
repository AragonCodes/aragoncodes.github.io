import { authorizationShadow, listingMigration, spaceDeletion, statusTags } from './diagrams'

export type Lang = 'en' | 'de'

export interface Metric {
  value: string
  label: string
}

export interface CaseStudy {
  id: string
  title: string
  context: string
  did: string[]
  metrics: Metric[]
  stack: string[]
  diagram: string
  diagramLabel: string
}

export interface Job {
  company: string
  role: string
  period: string
  summary: string
}

export interface Content {
  nav: { work: string; approach: string; experience: string; about: string; contact: string }
  hero: { kicker: string; title: string; lead: string; stats: Metric[]; seeWork: string }
  work: { title: string; intro: string; didTitle: string; cases: CaseStudy[] }
  approach: { title: string; items: { title: string; body: string }[] }
  experience: { title: string; jobs: Job[]; education: string }
  earlier: { title: string; items: { name: string; body: string; image: string; alt: string }[] }
  about: { title: string; paragraphs: string[]; photoAlt: string }
  contact: { title: string; body: string; email: string }
  footer: string
}

export const links = {
  email: 'aragoncodes@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aragonkevin/',
  github: 'https://github.com/aragoncodes',
  source: 'https://github.com/AragonCodes/aragoncodes.github.io',
}

export const stackLine = ['Kotlin', 'Java', 'Spring Boot', 'PostgreSQL', 'gRPC', 'TypeScript', 'React', 'Kubernetes']

const en: Content = {
  nav: { work: 'Work', approach: 'Approach', experience: 'Experience', about: 'About', contact: 'Contact' },
  hero: {
    kicker: 'Senior Full Stack Engineer',
    title: 'I make large products faster and simpler, from the database to the browser.',
    lead: 'Backend-focused full stack engineer with 8+ years of experience. For the last three years at Miro I have built the services and the dashboard that millions of people use every month to find and organise their work.',
    stats: [
      { value: '4x', label: 'faster dashboard load after moving it off a monolith' },
      { value: '−76%', label: 'P99 latency on a core listing page' },
      { value: '1% → 100%', label: 'feature-flagged rollouts, verified with shadow traffic' },
      { value: '8+ years', label: 'building for the web, frontend and backend' },
    ],
    seeWork: 'See the work',
  },
  work: {
    title: 'Selected work',
    intro: 'Four projects from my time at Miro, described at the level of patterns and decisions. The diagrams are simplified.',
    didTitle: 'What I did',
    cases: [
      {
        id: 'listing',
        title: 'A dashboard that loads 4x faster',
        context:
          "The dashboard's board listing was served by a legacy Java monolith and slowed down as organisations grew. I led its migration to Kotlin microservices backed by PostgreSQL.",
        did: [
          'Mapped every field, filter and sort across the client, the monolith and the new services, and turned the gaps into a plan that several engineers could work on in parallel.',
          'Designed the listing API and query: keyset pagination instead of OFFSET, and EXISTS-based visibility filtering.',
          'Shipped the client change behind feature flags and ran shadow reads against the new path, ramping from 1% to 100% of organisations while comparing results and latency.',
          'Cut over, removed the old code path from the client and moved the remaining callers off the legacy endpoint.',
        ],
        metrics: [
          { value: '4x', label: 'faster dashboard load (P90 950 ms → 250 ms)' },
          { value: '5x', label: 'faster for the largest organisation (P99 2.5 s → 500 ms)' },
          { value: '100%', label: 'of users on the new path' },
        ],
        stack: ['Kotlin', 'PostgreSQL', 'gRPC', 'REST', 'React', 'TypeScript', 'Feature flags'],
        diagram: listingMigration,
        diagramLabel: 'Diagram: the client keeps reading from the monolith while a shadow read goes to the new services and results are compared.',
      },
      {
        id: 'authorization',
        title: 'Changing authorization without breaking anyone',
        context:
          "Permission checks for content lived inside one service and had to move to the company's central authorization service, on a path every request depends on.",
        did: [
          'Ran both checks side by side: the existing one answered the request, the new one ran in shadow and was compared.',
          'Built dashboards for match rate and latency, traced every class of mismatch to its cause and fixed it.',
          'Rolled the single-item check out from 1% to 100%.',
          'Kept the batch check in-service: the measurements showed mean latency rising from 147 ms to 561 ms, so the data decided what shipped.',
        ],
        metrics: [
          { value: '≈100%', label: 'match rate before cut-over' },
          { value: '1% → 100%', label: 'gradual rollout' },
          { value: '1,000+', label: 'lines of superseded code removed' },
        ],
        stack: ['Kotlin', 'gRPC', 'Grafana', 'Prometheus', 'Feature flags'],
        diagram: authorizationShadow,
        diagramLabel: 'Diagram: the in-service check serves the request while the central authorization check runs in shadow and both decisions are compared.',
      },
      {
        id: 'status',
        title: 'A status system, demo-ready in a week',
        context:
          'Product needed boards to carry a status for an upcoming launch, with demos scheduled for the following week. I led the engineering.',
        did: [
          'Proposed a generic key-value tag model instead of a one-off status field, so later features could reuse it.',
          'Exposed it over REST for writes, gRPC for listings and Pub/Sub events for other services, using a transactional outbox.',
          "Coordinated with a partner team's frontend engineers and product manager, and delivered on time.",
          'The model became the foundation for later status features.',
        ],
        metrics: [
          { value: '~1 week', label: 'from plan to demo-ready' },
          { value: '3', label: 'interfaces: REST, gRPC, events' },
        ],
        stack: ['Kotlin', 'PostgreSQL', 'gRPC', 'Pub/Sub', 'Transactional outbox'],
        diagram: statusTags,
        diagramLabel: 'Diagram: a status is written over REST into a tags table, published as an event through an outbox, and returned in gRPC listings.',
      },
      {
        id: 'deletion',
        title: 'Deleting a Space safely across two systems',
        context:
          'Deleting a Space left its boards scattered at team level, a real blocker for enterprise customers. The data lived in two systems that had to stay consistent.',
        did: [
          'Wrote the RFC comparing three orchestration approaches and chose a synchronous one, where a simple retry covers every failure.',
          'Built the orchestration over gRPC, the React flow and the end-to-end tests.',
          'Ran the rollout myself, from enterprise beta to general availability.',
        ],
        metrics: [
          { value: '3', label: 'approaches compared in the RFC' },
          { value: 'Beta → GA', label: 'rollout in three weeks' },
        ],
        stack: ['Kotlin', 'Java', 'gRPC', 'React', 'TypeScript'],
        diagram: spaceDeletion,
        diagramLabel: 'Diagram: the content service orchestrates trashing boards, detaching boards and deleting the project in the monolith, then answers synchronously.',
      },
    ],
  },
  approach: {
    title: 'How I work',
    items: [
      { title: 'Measure, then decide', body: 'I put numbers on a change before and after it ships. Sometimes the numbers say not to ship.' },
      { title: 'Roll out gradually', body: 'Feature flags, shadow traffic and parity tests come first. The cut-over should be the boring part.' },
      { title: 'Write it down first', body: 'An RFC with alternatives and trade-offs gets better decisions and faster reviews than a pull request does.' },
      { title: 'Finish the job', body: 'A migration is done when the old path is deleted. Retiring old endpoints and flags, I have removed 26,000+ lines of legacy code in three years.' },
      { title: 'AI as a multiplier', body: 'I use Claude Code daily for design, tests and review. Writing a test suite went from 1–2 days to under an hour, and I teach the workflows to my team.' },
    ],
  },
  experience: {
    title: 'Experience',
    jobs: [
      {
        company: 'Miro',
        role: 'Full Stack Engineer',
        period: 'Aug 2023 – Present',
        summary: "Content Management team: the file system for Miro's content and the dashboard on top of it. The only full stack engineer in a team of nine engineers.",
      },
      {
        company: 'Adjust',
        role: 'Senior Software Engineer',
        period: 'Jul 2020 – Aug 2023',
        summary: 'Micro-frontend applications for a mobile analytics platform. Helped launch 3 beta products that gained 150 new clients, and hired and onboarded 7 engineers during rapid growth. Promoted from Software Engineer in 2022.',
      },
      {
        company: 'AgHelp',
        role: 'Founding Full Stack Engineer',
        period: 'Aug 2019 – Jul 2020',
        summary: 'Built a hiring platform for the agricultural sector that helped the startup obtain $160,000 in funding.',
      },
      {
        company: 'Brounie',
        role: 'Software Engineer',
        period: 'Aug 2018 – Aug 2019',
        summary: 'Full stack web and Android applications in Kotlin and Node.js.',
      },
    ],
    education: 'B.S. Mechatronics Engineering, Tecnológico de Monterrey (Mexico). Summa Cum Laude, GPA 9.6/10.',
  },
  earlier: {
    title: 'Earlier work',
    items: [
      {
        name: 'AgHelp',
        body: 'Hiring platform connecting farmworkers, employers and support services across the US. Node.js, Parse, real-time chat.',
        image: '/img/work/aghelp.png',
        alt: 'AgHelp platform shown on desktop, tablet and phone',
      },
      {
        name: 'ATuMesa',
        body: 'Food delivery system with customer and restaurant apps: real-time orders, live location, payments. Kotlin (Android), Node.js, Firebase.',
        image: '/img/work/atumesa.png',
        alt: 'ATuMesa food delivery app welcome screen on a phone',
      },
    ],
  },
  about: {
    title: 'About',
    paragraphs: [
      'I studied mechatronics engineering in Mexico, graduated summa cum laude, and found that I liked building software more than building robots. Since 2018 I have worked across mobile, frontend and backend: first at startups in Mexico and the US, then in Germany at Adjust and Miro.',
      'I live in Germany and speak Spanish, English and German. Outside work I sing (I used to perform on stage at university), swim and travel.',
    ],
    photoAlt: 'Portrait of Kevin Aragon',
  },
  contact: {
    title: 'Get in touch',
    body: 'The best way to reach me is by email or on LinkedIn.',
    email: 'Email',
  },
  footer: 'Built with React and TypeScript.',
}

const de: Content = {
  nav: { work: 'Projekte', approach: 'Arbeitsweise', experience: 'Erfahrung', about: 'Über mich', contact: 'Kontakt' },
  hero: {
    kicker: 'Senior Full Stack Engineer',
    title: 'Ich mache große Produkte schneller und einfacher, von der Datenbank bis zum Browser.',
    lead: 'Full Stack Engineer mit Backend-Schwerpunkt und über 8 Jahren Erfahrung. In den letzten drei Jahren habe ich bei Miro die Services und das Dashboard gebaut, mit denen Millionen Menschen jeden Monat ihre Arbeit finden und organisieren.',
    stats: [
      { value: '4x', label: 'schnelleres Dashboard nach der Ablösung eines Monolithen' },
      { value: '−76 %', label: 'P99-Latenz auf einer zentralen Listenseite' },
      { value: '1 % → 100 %', label: 'Rollouts mit Feature Flags, abgesichert durch Shadow Traffic' },
      { value: '8+ Jahre', label: 'Web-Entwicklung, Frontend und Backend' },
    ],
    seeWork: 'Projekte ansehen',
  },
  work: {
    title: 'Ausgewählte Projekte',
    intro: 'Vier Projekte aus meiner Zeit bei Miro, beschrieben auf der Ebene von Mustern und Entscheidungen. Die Diagramme sind vereinfacht.',
    didTitle: 'Mein Beitrag',
    cases: [
      {
        id: 'listing',
        title: 'Ein Dashboard, das 4x schneller lädt',
        context:
          'Die Board-Liste des Dashboards wurde von einem alten Java-Monolithen ausgeliefert und wurde mit wachsenden Organisationen immer langsamer. Ich habe die Migration auf Kotlin-Microservices mit PostgreSQL geleitet.',
        did: [
          'Alle Felder, Filter und Sortierungen über Client, Monolith und neue Services hinweg abgeglichen und die Lücken in einen Plan übersetzt, an dem mehrere Engineers parallel arbeiten konnten.',
          'API und Abfrage entworfen: Keyset-Pagination statt OFFSET und Sichtbarkeitsfilter auf Basis von EXISTS.',
          'Die Client-Änderung hinter Feature Flags ausgeliefert und Shadow Reads gegen den neuen Pfad gefahren, von 1 % bis 100 % der Organisationen, mit Vergleich von Ergebnissen und Latenz.',
          'Umgestellt, den alten Codepfad im Client entfernt und die übrigen Aufrufer vom alten Endpunkt abgezogen.',
        ],
        metrics: [
          { value: '4x', label: 'schnelleres Laden des Dashboards (P90 950 ms → 250 ms)' },
          { value: '5x', label: 'schneller für die größte Organisation (P99 2,5 s → 500 ms)' },
          { value: '100 %', label: 'der Nutzer auf dem neuen Pfad' },
        ],
        stack: ['Kotlin', 'PostgreSQL', 'gRPC', 'REST', 'React', 'TypeScript', 'Feature Flags'],
        diagram: listingMigration,
        diagramLabel: 'Diagramm: Der Client liest weiter aus dem Monolithen, während ein Shadow Read an die neuen Services geht und die Ergebnisse verglichen werden.',
      },
      {
        id: 'authorization',
        title: 'Autorisierung umbauen, ohne dass es jemand merkt',
        context:
          'Die Berechtigungsprüfungen für Inhalte lagen in einem einzelnen Service und sollten in den zentralen Autorisierungsdienst des Unternehmens wandern, auf einem Pfad, von dem jede Anfrage abhängt.',
        did: [
          'Beide Prüfungen parallel ausgeführt: Die bestehende beantwortete die Anfrage, die neue lief im Shadow-Modus mit und wurde verglichen.',
          'Dashboards für Übereinstimmungsrate und Latenz gebaut, jede Art von Abweichung auf ihre Ursache zurückgeführt und behoben.',
          'Die Einzelprüfung schrittweise von 1 % auf 100 % ausgerollt.',
          'Die Batch-Prüfung im Service belassen: Die Messungen zeigten einen Anstieg der mittleren Latenz von 147 ms auf 561 ms. Die Daten haben entschieden, was live geht.',
        ],
        metrics: [
          { value: '≈100 %', label: 'Übereinstimmung vor der Umstellung' },
          { value: '1 % → 100 %', label: 'schrittweiser Rollout' },
          { value: '1.000+', label: 'Zeilen abgelösten Codes entfernt' },
        ],
        stack: ['Kotlin', 'gRPC', 'Grafana', 'Prometheus', 'Feature Flags'],
        diagram: authorizationShadow,
        diagramLabel: 'Diagramm: Die Prüfung im Service beantwortet die Anfrage, die zentrale Autorisierung läuft im Shadow-Modus mit, beide Entscheidungen werden verglichen.',
      },
      {
        id: 'status',
        title: 'Ein Status-System, in einer Woche demo-fähig',
        context:
          'Für einen anstehenden Launch sollten Boards einen Status tragen können. Die Demos waren für die Folgewoche angesetzt, und ich habe die technische Umsetzung geleitet.',
        did: [
          'Statt eines einmaligen Statusfelds ein generisches Key-Value-Tag-Modell vorgeschlagen, das spätere Features wiederverwenden können.',
          'Bereitgestellt über REST für Schreibzugriffe, gRPC für Listen und Pub/Sub-Events für andere Services, mit Transactional Outbox.',
          'Mit Frontend-Engineers und Product Manager eines Partnerteams abgestimmt und pünktlich geliefert.',
          'Das Modell wurde zur Grundlage für spätere Status-Features.',
        ],
        metrics: [
          { value: '~1 Woche', label: 'vom Plan bis zur Demo' },
          { value: '3', label: 'Schnittstellen: REST, gRPC, Events' },
        ],
        stack: ['Kotlin', 'PostgreSQL', 'gRPC', 'Pub/Sub', 'Transactional Outbox'],
        diagram: statusTags,
        diagramLabel: 'Diagramm: Ein Status wird per REST in eine Tags-Tabelle geschrieben, über eine Outbox als Event veröffentlicht und in gRPC-Listen zurückgegeben.',
      },
      {
        id: 'deletion',
        title: 'Einen Space sicher löschen, über zwei Systeme hinweg',
        context:
          'Beim Löschen eines Space blieben dessen Boards verstreut auf Team-Ebene zurück, ein echtes Hindernis für Enterprise-Kunden. Die Daten lagen in zwei Systemen, die konsistent bleiben mussten.',
        did: [
          'Ein RFC mit drei Orchestrierungsansätzen geschrieben und einen synchronen Ansatz gewählt, bei dem ein einfacher Retry jeden Fehlerfall abdeckt.',
          'Die Orchestrierung über gRPC, den React-Flow und die End-to-End-Tests gebaut.',
          'Den Rollout selbst durchgeführt, von der Enterprise-Beta bis zur allgemeinen Verfügbarkeit.',
        ],
        metrics: [
          { value: '3', label: 'Ansätze im RFC verglichen' },
          { value: 'Beta → GA', label: 'Rollout in drei Wochen' },
        ],
        stack: ['Kotlin', 'Java', 'gRPC', 'React', 'TypeScript'],
        diagram: spaceDeletion,
        diagramLabel: 'Diagramm: Der Content-Service orchestriert das Verschieben in den Papierkorb, das Lösen der Boards und das Löschen des Projekts im Monolithen und antwortet synchron.',
      },
    ],
  },
  approach: {
    title: 'Wie ich arbeite',
    items: [
      { title: 'Erst messen, dann entscheiden', body: 'Ich belege eine Änderung mit Zahlen, bevor und nachdem sie live geht. Manchmal sagen die Zahlen: nicht ausliefern.' },
      { title: 'Schrittweise ausrollen', body: 'Zuerst kommen Feature Flags, Shadow Traffic und Paritätstests. Die eigentliche Umstellung soll der langweilige Teil sein.' },
      { title: 'Erst aufschreiben', body: 'Ein RFC mit Alternativen und Abwägungen führt zu besseren Entscheidungen und schnelleren Reviews als ein Pull Request.' },
      { title: 'Die Arbeit zu Ende bringen', body: 'Eine Migration ist fertig, wenn der alte Pfad gelöscht ist. Beim Abschalten alter Endpunkte und Flags habe ich in drei Jahren über 26.000 Zeilen Legacy-Code entfernt.' },
      { title: 'KI als Verstärker', body: 'Ich nutze Claude Code täglich für Design, Tests und Reviews. Eine Test-Suite zu schreiben dauert statt 1–2 Tagen weniger als eine Stunde, und ich gebe die Workflows an mein Team weiter.' },
    ],
  },
  experience: {
    title: 'Erfahrung',
    jobs: [
      {
        company: 'Miro',
        role: 'Full Stack Engineer',
        period: 'Aug. 2023 – heute',
        summary: 'Content-Management-Team: das Dateisystem für Miros Inhalte und das Dashboard darauf. Der einzige Full Stack Engineer in einem Team von neun Engineers.',
      },
      {
        company: 'Adjust',
        role: 'Senior Software Engineer',
        period: 'Juli 2020 – Aug. 2023',
        summary: 'Micro-Frontend-Anwendungen für eine Mobile-Analytics-Plattform. Mitarbeit am Launch von 3 Beta-Produkten, die 150 neue Kunden gewannen, und in einer Wachstumsphase 7 Engineers eingestellt und eingearbeitet. 2022 vom Software Engineer befördert.',
      },
      {
        company: 'AgHelp',
        role: 'Founding Full Stack Engineer',
        period: 'Aug. 2019 – Juli 2020',
        summary: 'Eine Jobplattform für die Landwirtschaft gebaut, die dem Start-up zu 160.000 US-Dollar Finanzierung verhalf.',
      },
      {
        company: 'Brounie',
        role: 'Software Engineer',
        period: 'Aug. 2018 – Aug. 2019',
        summary: 'Full-Stack-Web- und Android-Anwendungen mit Kotlin und Node.js.',
      },
    ],
    education: 'B.S. Mechatronik, Tecnológico de Monterrey (Mexiko). Summa cum laude, Notendurchschnitt 9,6/10.',
  },
  earlier: {
    title: 'Frühere Projekte',
    items: [
      {
        name: 'AgHelp',
        body: 'Jobplattform, die Landarbeiter, Arbeitgeber und Hilfsangebote in den USA verbindet. Node.js, Parse, Echtzeit-Chat.',
        image: '/img/work/aghelp.png',
        alt: 'AgHelp-Plattform auf Desktop, Tablet und Smartphone',
      },
      {
        name: 'ATuMesa',
        body: 'Essensliefersystem mit Apps für Kunden und Restaurants: Bestellungen in Echtzeit, Live-Standort, Zahlungen. Kotlin (Android), Node.js, Firebase.',
        image: '/img/work/atumesa.png',
        alt: 'Startbildschirm der Essensliefer-App ATuMesa auf einem Smartphone',
      },
    ],
  },
  about: {
    title: 'Über mich',
    paragraphs: [
      'Ich habe in Mexiko Mechatronik studiert, mit summa cum laude abgeschlossen und dabei gemerkt, dass mir Software mehr liegt als Roboter. Seit 2018 arbeite ich an Mobile-Apps, Frontend und Backend: zuerst in Start-ups in Mexiko und den USA, dann in Deutschland bei Adjust und Miro.',
      'Ich lebe in Deutschland und spreche Spanisch, Englisch und Deutsch (telc B1). In meiner Freizeit singe ich (an der Uni stand ich regelmäßig auf der Bühne), schwimme und reise.',
    ],
    photoAlt: 'Porträt von Kevin Aragon',
  },
  contact: {
    title: 'Kontakt',
    body: 'Am besten erreichen Sie mich per E-Mail oder über LinkedIn.',
    email: 'E-Mail',
  },
  footer: 'Gebaut mit React und TypeScript.',
}

export const content: Record<Lang, Content> = { en, de }
