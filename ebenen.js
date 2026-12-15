// ============================================================
//  LMU-Austauschpartner für Politikwissenschaft
//  Quelle: Geschwister-Scholl-Institut, Stand 15.12.2026
//  https://www.gsi.lmu.de/de/studium/studium-international/uebersicht-partneruniversitaeten.html
// ============================================================

const EBENEN = [
  {
    name: "Erasmus+ · Politikwissenschaft",
    farbe: "#4f8cff",
    sichtbar: true,
    punkte: [
      {
        name: "University of National and World Economy",
        ort: "Sofia, Bulgarien",
        lon: 23.3219, lat: 42.6977,
        sprache: "Englisch", niveau: "BA / MA / Promotion", kontingent: "2 Plätze für 1 Jahr",
        url: "https://unwe.bg/",
        info: "Stark für Politikwissenschaft und internationale Wirtschaftsfragen. Jura-Leistungen als Nebenfach müssen vorab mit der LMU geklärt werden."
      },
      {
        name: "Københavns Universitet",
        ort: "Kopenhagen, Dänemark",
        lon: 12.5734, lat: 55.6803,
        sprache: "Englisch", niveau: "BA / MA", kontingent: "1 Platz für 1 Semester",
        url: "https://studies.ku.dk/",
        info: "Sehr gutes Umfeld für Politik, Europa und Gesellschaft. Das Kontingent ist klein – früh überlegen und Alternativen offenhalten."
      },
      {
        name: "Helsingin Yliopisto",
        ort: "Helsinki, Finnland",
        lon: 24.9500, lat: 60.1699,
        sprache: "Englisch", niveau: "BA / MA / Promotion", kontingent: "2 Plätze für 1 Semester",
        url: "https://www.helsinki.fi/en",
        info: "Gute Wahl für politische Theorie, europäische Politik und nordische Gesellschaften."
      },
      {
        name: "Institut d'Etudes Politiques d'Aix-en-Provence",
        ort: "Aix-en-Provence, Frankreich",
        lon: 5.4474, lat: 43.5297,
        sprache: "Französisch", niveau: "BA / MA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.sciencespo-aix.fr/",
        info: "Politikwissenschaft steht hier im Mittelpunkt. Für das Studium sind solide Französischkenntnisse wichtig."
      },
      {
        name: "Institut d'Etudes Politiques de Toulouse",
        ort: "Toulouse, Frankreich",
        lon: 1.4442, lat: 43.6047,
        sprache: "Französisch", niveau: "BA / MA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.sciencespo-toulouse.fr/",
        info: "Fachlich passende Universität mit starkem Politikprofil. Französisch B1 ist laut LMU-Mindestniveau für Erasmus+, die Gasthochschule kann höher verlangen."
      },
      {
        name: "Institut d'Etudes Politiques de Paris",
        ort: "Paris, Frankreich",
        lon: 2.3559, lat: 48.8543,
        sprache: "Französisch oder Englisch", niveau: "BA / MA", kontingent: "4 Plätze für 1 Jahr",
        url: "https://www.sciencespo.fr/",
        info: "Politikstudium in einer internationalen Metropole. Vier Plätze machen die Bewerbung realistischer, Kosten und Wohnungssuche sind aber herausfordernd."
      },
      {
        name: "Université Sorbonne Nouvelle Paris 3",
        ort: "Paris, Frankreich",
        lon: 2.3563, lat: 48.8427,
        sprache: "Französisch", niveau: "BA / MA / Promotion", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.univ-paris3.fr/",
        info: "Geeignet für Politik, internationale Beziehungen und Kulturwissenschaften. Das Studienangebot sollte bei der Kurswahl genau geprüft werden."
      },
      {
        name: "University College Cork",
        ort: "Cork, Irland",
        lon: -8.4937, lat: 51.8939,
        sprache: "Englisch", niveau: "BA / MA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.ucc.ie/en/",
        info: "Englischsprachiges Studium in einer lebendigen Universitätsstadt. Besonders interessant für europäische Politik und internationale Beziehungen."
      },
      {
        name: "Università degli Studi di Bologna",
        ort: "Bologna, Italien",
        lon: 11.3568, lat: 44.4949,
        sprache: "Italienisch", niveau: "BA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.unibo.it/en",
        info: "Traditionsreiche Universität mit vielen Politik- und Rechtskursen. Italienischkenntnisse sind Voraussetzung; für Jura könnte das fachlich interessant sein."
      },
      {
        name: "Università degli Studi di Trieste",
        ort: "Trieste, Italien",
        lon: 13.7768, lat: 45.6495,
        sprache: "Italienisch", niveau: "BA / MA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.units.it/en",
        info: "Kleinere, internationale Universität nahe der Grenze. Besonders interessant für europäische, internationale und grenzüberschreitende Themen."
      },
      {
        name: "Vilniaus Universitetas",
        ort: "Vilnius, Litauen",
        lon: 25.2797, lat: 54.6872,
        sprache: "Englisch", niveau: "BA", kontingent: "2 Plätze für 1 Semester",
        url: "https://www.vu.lt/en",
        info: "Gute Option für einen kürzeren Aufenthalt und für Politik, Sicherheit sowie Osteuropa."
      },
      {
        name: "Norges Teknisk-Naturvitenskapelige Universitet",
        ort: "Trondheim, Norwegen",
        lon: 10.3951, lat: 63.4305,
        sprache: "Englisch", niveau: "BA / MA", kontingent: "2 Plätze für 1 Semester",
        url: "https://www.ntnu.edu/",
        info: "Technisch geprägte Universität mit Politikangebot. Das Leben ist teuer, Erasmus-Förderung und Wohnungsplanung sind daher besonders wichtig."
      },
      {
        name: "Universitetet i Bergen",
        ort: "Bergen, Norwegen",
        lon: 5.3221, lat: 60.3913,
        sprache: "Englisch", niveau: "BA / MA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.uib.no/en",
        info: "Stark in Politik, Europastudien und internationalen Beziehungen. Ein Jahr bietet viel Raum für fachliche Vertiefung."
      },
      {
        name: "Uniwersytet Warszawski",
        ort: "Warszawa, Polen",
        lon: 21.0122, lat: 52.2297,
        sprache: "Englisch", niveau: "BA / MA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://en.uw.edu.pl/",
        info: "Gute Wahl für Osteuropa, europäische Politik und internationale Beziehungen; zugleich relativ erschwinglich."
      },
      {
        name: "Stockholms universitet",
        ort: "Stockholm, Schweden",
        lon: 18.0581, lat: 59.3629,
        sprache: "Englisch", niveau: "BA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.su.se/english/",
        info: "Internationales Studium in einer attraktiven Hauptstadt. Politik, Frieden und Konfliktforschung sind naheliegende Schwerpunkte."
      },
      {
        name: "Universität Zürich",
        ort: "Zürich, Schweiz",
        lon: 8.5481, lat: 47.3769,
        sprache: "Deutsch oder Englisch", niveau: "BA / MA / Promotion", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.uzh.ch/en.html",
        info: "Sehr starke Universität und gute Kombination aus Politik und Jura. Hohe Lebenshaltungskosten und der SEMP-Bewerbungsweg sind zu beachten."
      },
      {
        name: "Universidad de Granada",
        ort: "Granada, Spanien",
        lon: -3.5986, lat: 37.1773,
        sprache: "Spanisch", niveau: "BA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.ugr.es/en",
        info: "Spanischsprachiges Studium mit guter Lebensqualität. Besonders sinnvoll, wenn Spanischkenntnisse bereits vorhanden sind."
      },
      {
        name: "Universidad de Santiago de Compostela",
        ort: "Santiago de Compostela, Spanien",
        lon: -8.5457, lat: 42.8782,
        sprache: "Spanisch", niveau: "BA", kontingent: "2 Plätze für 1 Semester",
        url: "https://www.usc.es/en",
        info: "Kleinere Studentenstadt und günstiger als viele große Metropolen. Für die Kurswahl sind Spanischkenntnisse entscheidend."
      },
      {
        name: "Univerzita Karlova",
        ort: "Prag, Tschechien",
        lon: 14.4179, lat: 50.0875,
        sprache: "Englisch", niveau: "BA / MA / Promotion", kontingent: "2 Plätze für 1 Jahr",
        url: "https://cuni.cz/UKEN-1.html",
        info: "Starke Wahl für europäische Politik, internationale Beziehungen und Mitteleuropa. Das Angebot für Jura als Nebenfach sollte einzeln geprüft werden."
      },
      {
        name: "Istanbul Bilgi Üniversitesi",
        ort: "Istanbul, Türkei",
        lon: 28.9418, lat: 41.0669,
        sprache: "Englisch", niveau: "BA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.bilgi.edu.tr/en/",
        info: "Politik, Gesellschaft und internationale Beziehungen in einer geopolitisch besonderen Metropole."
      },
      {
        name: "University of Birmingham",
        ort: "Birmingham, Vereinigtes Königreich",
        lon: -1.9305, lat: 52.4508,
        sprache: "Englisch", niveau: "BA / MA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.birmingham.ac.uk/",
        info: "Breites Angebot in Politik und Jura. Für das UK-Auslandsstudium gelten besondere Visa- und Förderhinweise."
      },
      {
        name: "University of Bradford",
        ort: "Bradford, Vereinigtes Königreich",
        lon: -1.7594, lat: 53.7960,
        sprache: "Englisch", niveau: "BA / MA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.bradford.ac.uk/",
        info: "Interessant für Politik, Frieden, Konflikte und internationale Entwicklung. Das Kursangebot für das Nebenfach Jura muss separat geprüft werden."
      },
      {
        name: "University of Exeter",
        ort: "Exeter, Vereinigtes Königreich",
        lon: -3.5351, lat: 50.7371,
        sprache: "Englisch", niveau: "BA / MA", kontingent: "2 Plätze für 1 Jahr",
        url: "https://www.exeter.ac.uk/",
        info: "Starkes Umfeld für Politik, internationale Beziehungen und Umweltpolitik. Die UK-Bedingungen sollten vor der Bewerbung geprüft werden."
      },
      {
        name: "University of Southampton",
        ort: "Southampton, Vereinigtes Königreich",
        lon: -1.3950, lat: 50.9341,
        sprache: "Englisch", niveau: "BA", kontingent: "2 Plätze für 1 Semester",
        url: "https://www.southampton.ac.uk/",
        info: "Gute Wahl für einen einzelnen Semesteraufenthalt mit breit gefächerten Politik- und Gesellschaftskursen."
      }
    ]
  },
  {
    name: "LMUexchange · Politikwissenschaft",
    farbe: "#f59e0b",
    sichtbar: true,
    punkte: [
      {
        name: "University of New South Wales",
        ort: "Sydney, Australien",
        lon: 151.2313, lat: -33.9173,
        sprache: "Englisch", niveau: "BA / MA / Promotion", kontingent: "1 Platz für 1 Semester",
        url: "https://www.unsw.edu.au/",
        info: "Internationales Studium in Sydney. Für Australien gelten hohe Sprachanforderungen (LMU: B2/C1) und der Bewerbungsschnitt sollte mindestens gut sein."
      },
      {
        name: "Lingnan University",
        ort: "Hongkong",
        lon: 114.1940, lat: 22.4077,
        sprache: "Englisch", niveau: "BA", kontingent: "1 Platz für 1 Jahr",
        url: "https://www.ln.edu.hk/",
        info: "Interessant für Asien-Politik, internationale Beziehungen und Gesellschaft. Ein Jahr bietet Zeit für tiefergehende Kurse."
      },
      {
        name: "University of British Columbia",
        ort: "Vancouver, Kanada",
        lon: -123.2460, lat: 49.2606,
        sprache: "Englisch", niveau: "BA / MA / Promotion", kontingent: "1 Platz für 1 Semester",
        url: "https://www.ubc.ca/",
        info: "Starkes internationales Profil und vielfältige Politikangebote. Das Kontingent ist knapp; Kanada ist wegen der Kosten gut zu planen."
      },
      {
        name: "Sungkyunkwan University",
        ort: "Seoul, Republik Korea",
        lon: 126.9937, lat: 37.5877,
        sprache: "Englisch", niveau: "BA / MA / Promotion", kontingent: "1 Platz für 1 Jahr",
        url: "https://www.skku.edu/eng/",
        info: "Sehr spannende Option für Ostasien, Sicherheitspolitik und internationale Beziehungen. Englischsprachige Kurswahl vorab genau prüfen."
      },
      {
        name: "Thammasat University",
        ort: "Bangkok, Thailand",
        lon: 100.4936, lat: 13.7567,
        sprache: "Englisch", niveau: "BA / MA / Promotion", kontingent: "1 Platz für 1 Jahr",
        url: "https://tu.ac.th/en",
        info: "Gute Wahl für Südostasien, Entwicklungspolitik und internationale Beziehungen. Für Jura als Nebenfach sind passende Kurse besonders sorgfältig zu prüfen."
      },
      {
        name: "University of Georgia",
        ort: "Athens, Georgia, USA",
        lon: -83.3753, lat: 33.9480,
        sprache: "Englisch", niveau: "BA / MA / Promotion", kontingent: "2 Plätze für 1 Semester",
        url: "https://www.uga.edu/",
        info: "Breites Politikangebot in den USA. Die Lebenshaltungskosten und die Kursanmeldung sind früh zu planen."
      }
    ]
  }
];
