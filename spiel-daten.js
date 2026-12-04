/* =====================================================================
   WALDKRIMI – SPIELDATEN
   Hier stehen alle Texte, Rätsel, Lösungen und Koordinaten.
   Alles, was mit  TODO  markiert ist, trägst du nach der Begehung ein.

   Hinweise zum Bearbeiten:
   - lat / lng: Koordinaten der Station (z. B. aus Google Maps: Rechtsklick
     auf den Punkt → Zahlen kopieren). Solange sie null sind, kann man die
     Station ohne GPS freischalten.
   - radius: wie nah (in Metern) man dran sein muss. 30–50 m ist im Wald gut.
   - answers: Liste erlaubter Antworten. Groß-/Kleinschreibung, Leerzeichen
     und Satzzeichen sind egal. answers: null = jede Antwort wird akzeptiert.
   - correct: Nummer der richtigen Auswahl (0 = erste). null = alles richtig.
   - min / max: erlaubter Zahlenbereich. null = jede Zahl richtig.
   - Medien: Dateien in den Ordner "media" legen, Name wie bei src.
     Fehlt eine Datei, zeigt das Spiel stattdessen den Text an.
   ===================================================================== */

const GAME = {
  title: "Waldkrimi der FBG Dürrbachgrund",
  brand: "Forstbetriebsgemeinschaft Dürrbachgrund",   // Text oben in der Kopfzeile
  logo: "media/logo.png",      // Logo (optional) – fehlt es, wird nur der Text gezeigt
  banner: "media/banner.jpg",  // Waldbild für den Startbildschirm (optional)
  version: "1",
  /* GPS-Indizien: Bilder, Videos und Audios einer Station (außer dem ersten = Begrüßung)
     erscheinen erst, wenn man nah genug an ihrem GPS-Punkt steht – als Popup.
     Dafür beim Indiz  lat: ..., lng: ...  eintragen (optional  radius: 5).
     geo: false = Indiz erscheint ohne GPS direkt im Ablauf.
     Hinweis: Handy-GPS ist im Wald meist nur auf 5–15 m genau. Bei 3 m kann es dauern,
     bis ein Indiz aufpoppt. Daher 10 m (Bereich 8–10 m empfohlen). */
  clueRadius: 10,

  hintPenaltyMin: 2,       // Strafminuten pro Hinweis
  solutionPenaltyMin: 5,   // Strafminuten für "Lösung anzeigen"

  /* Wegeroute für die Karte: Liste von Punkten [Breite, Länge] entlang der Wege,
     in Laufrichtung. Bleibt sie leer, verbindet die Karte einfach die Stationen.
     Tipp: Route in komoot/OSM planen, als GPX exportieren und mir schicken. */
  route: [
    // [50.0000, 11.0000],
  ],

  locations: [
    { name: "Holzlagerplatz am Parkplatz", lat: null, lng: null, radius: 40 }, // TODO
    { name: "Wegekreuzung im Mischbestand", lat: null, lng: null, radius: 40 }, // TODO
    { name: "Der alte Grenzstein", lat: null, lng: null, radius: 30 },          // TODO
    { name: "Der große Eichenstumpf", lat: null, lng: null, radius: 30 },       // TODO
    { name: "Der Hochsitz", lat: null, lng: null, radius: 40 },                 // TODO
    { name: "Die Rückegasse", lat: null, lng: null, radius: 40 },               // TODO
    { name: "Die Schutzhütte", lat: null, lng: null, radius: 40 }               // TODO
  ],

  safety: "Bleibt auf den Wegen. Hochsitze nicht betreten. Bei Sturm oder Gewitter nicht spielen. Haltet Abstand zu Holzpoltern – nicht darauf klettern!",

  modes: {

    /* =================================================================
       FAMILIE – Die verschwundene Königseiche
       ================================================================= */
    familie: {
      label: "Familie",
      title: "Die verschwundene Königseiche",
      teaser: "Heute Nacht ist der wertvollste Baum im Wald verschwunden. Findet den Dieb!",
      duration: "ca. 1,5–2 Stunden · für Kinder ab ca. 6 Jahren",
      certTitle: "Ehren-Walddetektive",
      certText: "haben den Fall der Königseiche gelöst",
      intro: {
        text: "Die 300 Jahre alte Königseiche ist verschwunden – einfach weg, über Nacht! Im Dorf flüstert man vom Grenzgänger, einem Geist, der nachts durch den Wald streift. Försterin Marie braucht eure Hilfe.",
        media: []
      },
      stations: [
        {
          title: "Der leere Platz",
          media: [
            { type: "audio", src: "media/F1.mp3", title: "Nachricht von Försterin Marie",
              transcript: "Hallo, hier ist Försterin Marie! Ihr müsst mir helfen. Heute Nacht ist die Königseiche verschwunden – 300 Jahre alt, der wertvollste Baum im ganzen Wald! Ich hab gehört, ihr seid gute Detektive. Schaut euch auf dem Lagerplatz um. Irgendwo hat der Dieb eine Nummer hinterlassen." },
            { type: "image", src: "media/F1-koenigseiche.jpg", title: "Die Königseiche – vorher",
              transcript: "Foto der Königseiche, mit einem gesprühten Krone-Symbol am Stamm." }
          ],
          tasks: [
            { type: "code", q: "Findet die große Infotafel. Welche Zahl steht dort bei [TODO: Frage anpassen]?", answers: null },
            { type: "choice", q: "Auf einem Stein steht „P-117 EI“. Was bedeutet „EI“?", options: ["Eiche", "Ei", "Eisen"], correct: 0 }
          ],
          hints: ["Sucht eine große Tafel mit Text.", "Die Nummer ist auf einen Stein oder alten Stumpf gesprüht."],
          solution: "Zahl von der Infotafel: [TODO] · EI = Eiche"
        },
        {
          title: "Die geheimen Zeichen",
          media: [
            { type: "audio", src: "media/F2.mp3", title: "Holzhändler Grimm",
              transcript: "Was schnüffelt ihr Gören hier rum? Das ist mein Holz, das ich kaufen will! Geht nach Hause, im Wald ist es nachts nicht geheuer … Der Grenzgänger, sagen die Leute." },
            { type: "image", src: "media/F2-notizbuch.jpg", title: "Maries Notizbuch (halbe Seite)",
              transcript: "Eine abgerissene Notizbuchseite. Zu lesen ist nur: Kreis = E, Dreieck = I. Der Rest fehlt." },
            { type: "image", src: "media/F2-baumarten.jpg", title: "Bildkarten: Baumarten",
              transcript: "Bildkarten mit Blatt/Nadeln und Rinde von Eiche, Buche und Fichte." }
          ],
          tasks: [
            { type: "photo", q: "Hier hat jemand Bäume mit geheimen Zeichen markiert. Findet alle Zeichen und macht ein Foto davon." },
            { type: "code", q: "Wie viele Zeichen habt ihr gefunden?", answers: ["5", "fünf", "fuenf"] },
            { type: "choice", q: "Auf welcher Baumart ist der Kreis gesprüht? Schaut euch die Bildkarten an.", options: ["Eiche", "Buche", "Fichte"], correct: 0 }
          ],
          hints: ["Die Zeichen sind alle in derselben Farbe gesprüht.", "Schaut auf Augenhöhe an den Stämmen entlang des Weges."],
          solution: "5 Zeichen: Kreis, Dreieck, Welle, Kreuz, Stern. Der Kreis ist auf einer Eiche.",
          after: { text: "Merkt euch die Reihenfolge der Zeichen: Kreis, Dreieck, Welle, Kreuz, Stern!", media: [] }
        },
        {
          title: "Der Grenzstein",
          media: [
            { type: "audio", src: "media/F3.mp3", title: "Eine Stimme am Grenzstein …",
              transcript: "Wer hier steht, steht auf der Grenze … Seit hundert Jahren passe ich auf diesen Stein auf. Ihr sucht die andere Hälfte? Dann zählt zwanzig Schritte dorthin, wo abends die Sonne schlafen geht." },
            { type: "image", src: "media/F3-grenzstein-alt.jpg", title: "Ein altes Foto",
              transcript: "Altes Schwarz-Weiß-Foto: ein Waldarbeiter neben genau diesem Grenzstein." }
          ],
          tasks: [
            { type: "code", q: "Was steht auf dem Grenzstein? [TODO: Frage anpassen, z. B. Jahreszahl]", answers: null },
            { type: "code", q: "Geht 20 Schritte nach Westen. Dort findet ihr die zweite Hälfte des Schlüssels. Übersetzt jetzt die 5 Zeichen: Kreis – Dreieck – Welle – Kreuz – Stern.", answers: ["eiche"] }
          ],
          hints: ["Westen ist da, wo die Sonne untergeht. Öffnet den Kompass im Handy.", "Kreis = E, Dreieck = I, Welle = C, Kreuz = H, Stern = E"],
          solution: "Grenzstein: [TODO] · Lösungswort: EICHE"
        },
        {
          title: "Das Spurenlabor",
          media: [
            { type: "audio", src: "media/F4.mp3", title: "Sepp Sägemann, der Sägewerker",
              transcript: "Ach, die Königseiche? Furchtbar! Ich hab die ganze Nacht geschlafen, ehrlich. Und meine Motorsäge ist seit Wochen kaputt." },
            { type: "image", src: "media/F4-schnitt.jpg", title: "Spurensicherung: der Stumpf der Königseiche",
              transcript: "Nahaufnahme vom Stumpf der Königseiche: ein glatter Schnitt, Sägespäne – und ein roter Wollfaden." }
          ],
          tasks: [
            { type: "range", q: "Zählt die Jahresringe an diesem Stumpf. Ungefähr reicht!", min: null, max: null, unit: "Ringe" }, // TODO min/max
            { type: "choice", q: "Schaut euch den Schnitt auf dem Foto an. Womit wurde die Königseiche gefällt?", options: ["Axt", "Handsäge", "Motorsäge"], correct: 2 }
          ],
          hints: ["Zählt jeden dunklen Ring. In 10er-Schritten geht es schneller.", "Ein ganz glatter, gerader Schnitt – das schafft nur eine Maschine."],
          solution: "Ringe: [TODO] · Motorsäge",
          after: { text: "Sepp hat gelogen! Seine Motorsäge war gar nicht kaputt …", media: [] }
        },
        {
          title: "Die Wildkamera",
          media: [
            { type: "audio", src: "media/F5.mp3", title: "Jägerin Ilse",
              transcript: "Psst! Ich hab meine Wildkamera hier am Weg. Die filmt nachts alles, was vorbeikommt. Schaut euch das an – aber nicht auf den Hochsitz klettern, der ist nur für Jäger!" },
            { type: "video", src: "media/F5-wildkamera.mp4", title: "Wildkamera, letzte Nacht",
              transcript: "Nachtaufnahme in Schwarz-Weiß: Erst läuft ein Fuchs vorbei. Dann ein Lichtkegel. Dann eine Person mit Mütze und Motorsäge. Am Ende ein Bild in der Morgendämmerung: eine rote Mütze liegt am Wegrand." }
          ],
          tasks: [
            { type: "choice", q: "Welches Tier läuft zuerst durchs Bild?", options: ["Reh", "Fuchs", "Wildschwein", "Dachs"], correct: 1 },
            { type: "choice", q: "Welche Farbe hat die Mütze?", options: ["Blau", "Grün", "Rot", "Schwarz"], correct: 2 }
          ],
          hints: ["Schaut das Video bis ganz zum Ende.", "Achtet auf das letzte Bild in der Morgendämmerung."],
          solution: "Fuchs · Rot"
        },
        {
          title: "Die Fahrspur",
          media: [
            { type: "audio", src: "media/F6.mp3", title: "Holzhändler Grimm",
              transcript: "Na gut, ich war gestern Abend im Wald. Aber nur, um mir das Holz anzusehen. Mit meinem Auto komm ich in so eine Gasse gar nicht rein!" },
            { type: "image", src: "media/F6-reifenspur.jpg", title: "Reifenspur in der Rückegasse",
              transcript: "Foto einer Reifenspur mit großem, grobem Profil." },
            { type: "image", src: "media/F6-fahrzeuge.jpg", title: "Die Fahrzeuge der Verdächtigen",
              transcript: "Drei Fotos: Grimms Kombi, Ilses Geländewagen, Sepps Traktor mit Rückewagen." }
          ],
          tasks: [
            { type: "code", q: "Folgt den gesprühten Pfeilen in die Gasse. Wie viele Pfeile zählt ihr?", answers: null }, // TODO
            { type: "choice", q: "Welches Fahrzeug passt zur Spur?", options: ["Grimms Kombi", "Ilses Geländewagen", "Sepps Traktor"], correct: 2 }
          ],
          hints: ["Die Pfeile führen euch bis zu einem Kreuz.", "Ein Traktor hat große, grobe Reifen."],
          solution: "Pfeile: [TODO] · Sepps Traktor"
        },
        {
          title: "Wer war es?",
          media: [],
          intro: "Ihr habt alle Spuren gesammelt. Jetzt müsst ihr den Dieb überführen!",
          tasks: [
            { type: "choice", q: "Wer hat die Königseiche gestohlen?", options: ["Holzhändler Grimm", "Sepp Sägemann", "Jägerin Ilse", "Der Grenzgänger"], correct: 1 },
            { type: "multi", q: "Welche Beweise überführen ihn? Wählt alle richtigen aus.", options: ["Die Motorsäge", "Die rote Mütze", "Die Traktorspur", "Grimms Auto", "Der Fuchs"], correct: [0, 1, 2] }
          ],
          hints: ["Wer hat gelogen?", "Wem gehört die Mütze – und wer fährt Traktor?"],
          solution: "Sepp Sägemann · Motorsäge, rote Mütze, Traktorspur"
        }
      ],
      outro: {
        text: "Fall gelöst! Sepp Sägemann hat die Königseiche gestohlen – und den Grenzgänger nur erfunden, damit nachts niemand in den Wald kommt.",
        media: [
          { type: "video", src: "media/F7-aufloesung.mp4", title: "Die Auflösung",
            transcript: "Försterin Marie und Sepp im Sägewerk. Sepp gibt zu: „Ich wollte so viel Geld wie noch nie verdienen. Den Grenzgänger hab ich erfunden.“ Marie: „Die Eiche kommt zurück in den Wald – als Bank für alle Spaziergänger.“" }
        ]
      }
    },

    /* =================================================================
       PROFI – Tod am Polter
       ================================================================= */
    profi: {
      label: "Profi",
      title: "Tod am Polter",
      teaser: "Eine Holzvermarkterin stirbt am Holzpolter. Die Polizei sagt: Unfall. Ihr glaubt das nicht.",
      duration: "ca. 2–2,5 Stunden · für Erwachsene und Jugendliche",
      certTitle: "Ermittlerteam Fall Lindner",
      certText: "haben den Mord am Polter aufgeklärt",
      intro: {
        text: "In der Nacht zum 14. November stirbt Holzvermarkterin Marie Lindner am Holzpolter – angeblich erfasst von einem abgerollten Stamm. Ihr seid Maries Freunde. Ihr habt ihr Handy bekommen: Mailbox, Fotos, Videos. Und ihr glaubt nicht an einen Unfall.",
        media: []
      },
      stations: [
        {
          title: "Der Tatort",
          media: [
            { type: "audio", src: "media/P1.mp3", title: "Revierleiter Bernd Kolbe",
              transcript: "Ihr seid Maries Freunde? Furchtbar, was passiert ist. Die Polizei sagt, ein Stamm ist vom Polter gerollt. Dass sie ausgerechnet unter der Eiche lag … Sie hat die Eichen so geliebt. Wenn ihr Fragen habt, meldet euch. Ich helf euch, wo ich kann." },
            { type: "image", src: "media/P1-zeitung.jpg", title: "Zeitungsartikel",
              transcript: "Lokalzeitung (fiktiv): „Tödlicher Unfall im Wald – Holzvermarkterin von Stamm erfasst“. Eine Holzart wird im Artikel nicht genannt." },
            { type: "image", src: "media/P1-polterliste.jpg", title: "Offizielle Polterliste",
              transcript: "Polterliste: P-117 – Fichte – Abschnitte 4 m – 32 fm." }
          ],
          tasks: [
            { type: "code", q: "Code von der Infotafel: [TODO: Frage anpassen]", answers: null },
            { type: "choice", q: "Vor Ort ist „P-117 EI“ gesprüht. Was stimmt?", options: ["Liste und Gelände passen zusammen", "Laut Liste Fichte, laut Spray Eiche – die Liste ist falsch", "Laut Liste Eiche, laut Spray Fichte", "P-117 gibt es gar nicht"], correct: 1 }
          ],
          hints: ["Vergleicht die Polterliste mit dem, was vor Ort gesprüht ist.", "„EI“ ist eine Abkürzung für eine Holzart."],
          solution: "Code: [TODO] · Laut Liste Fichte, laut Spray Eiche",
          after: {
            text: "Auf Maries Mailbox ist eine neue Nachricht freigeschaltet.",
            media: [
              { type: "audio", src: "media/P2.mp3", title: "Mailbox – Marie",
                transcript: "Hey, ich bin’s. Ich muss dir was erzählen, aber nicht am Telefon. Mit den Eichen stimmt was nicht. Die Listen sind falsch, und ich glaub, ich weiß, wer dahintersteckt. Ruf mich zurück, ja?" }
            ]
          }
        },
        {
          title: "Maries Geheimschrift",
          media: [
            { type: "image", src: "media/P2-notizbuch.jpg", title: "Maries Notizbuch",
              transcript: "Notizbuchseite: „Nur was auf Eiche steht, zählt. Lies rückwärts.“ Halber Schlüssel: Kreis = 1, Dreieck = 7. Der Rest ist abgerissen." },
            { type: "audio", src: "media/P3.mp3", title: "Verhör: Thomas Reuter, Holzkäufer",
              transcript: "Ich kauf, was mir angeboten wird. Die Messprotokolle macht der Revierleiter, nicht ich. Marie? Die hat zu viele Fragen gestellt. Mehr sag ich ohne Anwalt nicht." }
          ],
          tasks: [
            { type: "photo", q: "Findet alle gesprühten Symbole in diesem Waldstück und fotografiert sie." },
            { type: "multi", q: "Welche Symbole stehen auf Eichen?", options: ["Kreis", "Dreieck", "Welle", "Kreuz", "Stern"], correct: [0, 1, 2] }
          ],
          hints: ["Nicht jedes Symbol zählt.", "Bestimmt die Baumart unter jedem Symbol – Blätter, Rinde, Knospen."],
          solution: "Kreis, Dreieck und Welle stehen auf Eichen.",
          after: { text: "Notiert euch die Reihenfolge, in der die Eichen-Symbole am Weg stehen.", media: [] }
        },
        {
          title: "Der Grenzstein",
          media: [
            { type: "audio", src: "media/P4.mp3", title: "Opa Gustav, ehemaliger Waldarbeiter",
              transcript: "1926 ist hier einer verschwunden. Anton hieß er, Waldarbeiter. Er hatte rausgefunden, dass der Förster beim Holz betrügt. Man hat ihn nie gefunden. Die Leute sagen, er geht heute noch die Grenze ab. Und wer betrügt, den holt er sich." },
            { type: "audio", src: "media/P5.mp3", title: "??? – unbekannte Nummer",
              transcript: "(verzerrt, geflüstert) Ihr sucht die Wahrheit? Peilt [TODO] Grad vom Stein und geht [TODO] Schritte. Und passt auf, wer euch dabei hilft." },
            { type: "image", src: "media/P3-grenzstein-alt.jpg", title: "Altes Foto, ca. 1925",
              transcript: "Schwarz-Weiß-Foto: ein Waldarbeiter neben genau diesem Grenzstein." }
          ],
          tasks: [
            { type: "code", q: "Inschrift des Grenzsteins: [TODO: Frage anpassen]", answers: null },
            { type: "code", q: "Folgt der Peilung zur zweiten Schlüsselhälfte. Lest dann die Eichen-Symbole rückwärts: Welche Zahl ergibt sich?", answers: ["471"] }
          ],
          hints: ["Kompass-App öffnen, Gradzahl vom Stein aus einstellen, Schritte zählen.", "Reihenfolge am Weg: Kreis, Dreieck, Welle. Rückwärts: Welle (4), Dreieck (7), Kreis (1)."],
          solution: "Inschrift: [TODO] · Zahl: 471",
          after: {
            text: "Neue Mailbox-Nachricht von Marie.",
            media: [
              { type: "audio", src: "media/P6.mp3", title: "Mailbox – Marie",
                transcript: "Stamm 471. Schau dir den Stumpf an, dann verstehst du es. Die echten Protokolle hab ich versteckt, falls mir was passiert. Ich hab Angst, ehrlich." }
            ]
          }
        },
        {
          title: "Stamm 471",
          media: [
            { type: "image", src: "media/P4-protokoll-falsch.jpg", title: "Offizielles Messprotokoll",
              transcript: "Messprotokoll: Stamm 471 – Eiche – Länge 8 m – Mittendurchmesser 38 cm – Güte C – Käufer: Reuter – unterschrieben: B. Kolbe." }
          ],
          tasks: [
            { type: "range", q: "Messt den Umfang des Stumpfs mit „471“. Durchmesser = Umfang ÷ 3,14. Wie viele Zentimeter Durchmesser hat er?", min: null, max: null, unit: "cm" }, // TODO z. B. min 62, max 72
            { type: "choice", q: "Kann dieser Stamm laut Protokoll 38 cm Durchmesser gehabt haben?", options: ["Ja", "Nein"], correct: 1,
              reveal: [
                { type: "image", src: "media/P4-protokoll-echt.jpg", title: "Maries echtes Protokoll",
                  transcript: "Maries Protokoll: Stamm 471 – Mittendurchmesser 60 cm – Güte A (Furnier). Dazu eine Preisliste (Spielwerte): Güte A = 900 €/fm, Güte C = 150 €/fm." }
              ] },
            { type: "range", q: "Wie viel Geld ist bei diesem einen Stamm verschwunden? Volumen = 0,785 × d² × Länge (d in Metern). Echter Wert minus Protokoll-Wert.", min: 1850, max: 1950, unit: "€" }
          ],
          hints: ["Durchmesser in Metern einsetzen: 0,60 und 0,38. Länge: 8 m.", "Echt: 2,26 fm × 900 € ≈ 2.036 €. Protokoll: 0,91 fm × 150 € ≈ 136 €."],
          solution: "Durchmesser: [TODO] · Nein · ca. 1.900 €"
        },
        {
          title: "Die Wildkamera",
          media: [
            { type: "audio", src: "media/P7.mp3", title: "Verhör: Ilse Brandt, Jagdpächterin",
              transcript: "Ich saß von zehn bis eins auf dem Hochsitz. Ich hab nichts gesehen, nichts gehört. Lasst mich damit in Ruhe." },
            { type: "video", src: "media/P5-wildkamera.mp4", title: "Wildkamera am Hochsitz",
              transcript: "Infrarot, mit Zeitstempel. 22:41 Uhr: Ilse klettert vom Hochsitz und geht. 23:14 Uhr: ein Pickup ohne Licht fährt Richtung Lagerplatz, Wappen an der Tür, Kennzeichen halb lesbar: „[TODO]-BK …“." }
          ],
          tasks: [
            { type: "choice", q: "Hochsitz nicht betreten! Schaut vom Weg aus: Kann man von hier den Lagerplatz sehen?", options: ["Ja", "Nein"], correct: null }, // TODO
            { type: "code", q: "Um wie viel Uhr fährt das Fahrzeug vorbei? (hh:mm)", answers: ["2314"] }
          ],
          hints: ["Achtet auf die Zeitstempel im Video.", "Wer verlässt den Hochsitz – und wann?"],
          solution: "[TODO Sicht] · 23:14 Uhr – Ilse hat gelogen",
          after: {
            text: "Ilse hat gelogen. Konfrontiert sie damit …",
            media: [
              { type: "audio", src: "media/P8.mp3", title: "Ilse Brandt",
                transcript: "Ja, ich bin früher gegangen. Ich hatte Angst. Da kam ein Pickup, ohne Licht. So einen fährt hier nur einer. Mehr sag ich nicht." }
            ]
          }
        },
        {
          title: "Die letzte Aufnahme",
          media: [
            { type: "video", src: "media/P6-letztes-video.mp4", title: "Maries letztes Video",
              transcript: "Hochkant, Stirnlampe, wackelig. Marie filmt den Polter und flüstert: „Das ist die 471er, Güte A, und auf der Liste steht Fichte …“ Eine Motorsäge springt an. Eine Männerstimme ruft: „Marie! Warte mal!“ Das Video bricht ab." },
            { type: "image", src: "media/P6-chat.jpg", title: "Chat auf Reuters Handy",
              transcript: "Chat zwischen Reuter und „B.“: „Sie hat die Listen gesehen.“ – „Ich red heute Nacht mit ihr.“" },
            { type: "image", src: "media/P6-polizeibericht.jpg", title: "Interner Polizeibericht",
              transcript: "„Todesursache: erfasst durch Eichenstamm. Holzart wurde nicht an die Presse gegeben.“" }
          ],
          tasks: [
            { type: "code", q: "Folgt den gesprühten Pfeilen bis zum Kreuz. Wie viele Pfeile sind es?", answers: null }, // TODO
            { type: "choice", q: "Wessen Stimme ruft im Video „Marie! Warte mal!“?", options: ["Thomas Reuter", "Bernd Kolbe", "Opa Gustav", "Ein Harvesterfahrer"], correct: 1 }
          ],
          hints: ["Die Stimme habt ihr heute schon einmal gehört.", "Hört euch die allererste Nachricht an Station 1 noch einmal an."],
          solution: "Pfeile: [TODO] · Bernd Kolbe"
        },
        {
          title: "Die Anklage",
          media: [],
          intro: "Ihr habt alle Indizien. Erhebt Anklage – aber nur, wenn ihr euch sicher seid.",
          tasks: [
            { type: "choice", q: "Wer hat Marie Lindner getötet?", options: ["Thomas Reuter", "Ilse Brandt", "Bernd Kolbe", "Der Grenzgänger"], correct: 2 },
            { type: "choice", q: "Was ist das Motiv?", options: ["Eifersucht", "Holzbetrug – Marie wollte ihn melden", "Streit um die Jagd", "Eine Erbschaft"], correct: 1 },
            { type: "choice", q: "Welcher Beweis überführt ihn endgültig?", options: ["Die Wildkamera", "Sein Versprecher „unter der Eiche“", "Der Chat mit Reuter", "Die Polterliste"], correct: 1 }
          ],
          hints: ["Was wusste nur der Täter?", "Lest den Polizeibericht – und hört Bernds erste Nachricht noch einmal."],
          solution: "Bernd Kolbe · Holzbetrug · Er wusste, dass es eine Eiche war – das wusste nur die Polizei und der Täter."
        }
      ],
      outro: {
        text: "Revierleiter Bernd Kolbe hat Marie Lindner getötet, um den Holzbetrug zu vertuschen.",
        media: [
          { type: "video", src: "media/P7-gestaendnis.mp4", title: "Das Geständnis",
            transcript: "Nachts am Polter, Stirnlampe. Bernd: „Ich wollte nur reden. Sie wollte zur Geschäftsführung. Es ging so schnell … Es sollte aussehen wie ein Unfall.“" },
          { type: "audio", src: "media/P10.mp3", title: "Eine letzte Nachricht",
            transcript: "Wenn ihr das hört, habt ihr es geschafft. Der Grenzgänger, das war ich. Nur so konnte ich euch führen, ohne dass Bernd es merkt. Danke." }
        ]
      }
    }
  }
};
