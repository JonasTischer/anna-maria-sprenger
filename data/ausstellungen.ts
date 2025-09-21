export const data = {
  name: "Anne-Marie Sprenger",
  job: "Bildende Künstlerin",
  email: "atelier.sprenger@t-online.de",
  phone: "06347 1781",
  address: "Lohngasse 5, 67363 Lustadt",
  aboutme_para1:
    "Anne-Marie Sprenger studierte Bildende Kunst in Karlsruhe und Landau und absolvierte eine Weiterbildung bei Prof. Markus Lüpertz, der sie zur Meisterschülerin ernannte. In ihrem Atelier in Lustadt verbindet sie scheinbar unvereinbare Materialien und Formen zu ausdrucksstarken Werken voller Ambivalenz - bewegungsreich vibrierend und doch unwirklich starr, sanft fließend in Übergängen und scharf getrennt im Nebeneinander.",
  aboutme_para2:
    "Ihre Werke schlagen Brücken zwischen Vergangenheit, Gegenwart und Zukunft und verwandeln Fragmente längst vergangener Zeiten in zeitgenössische Formen. Als stellvertretende Vorsitzende des Kunstvereins Germersheim im Zeughaus und Mitglied im BBK Rheinland-Pfalz ist sie aktiv in der regionalen Kunstszene engagiert. Mit ihrem Buch 'Schuhe Spuren Wege' verwirklichte sie einen lang gehegten Traum.",
};


export interface GalleryProject {
  id: string;
  title: string;
  description: string;
  year: string;
  images: string[];
  category: string;
}

export const galleryProjects: GalleryProject[] = [

  {
    id: "offene-ateliere-2025",
    title: "Offene Ateliere Rheinland-Pfalz",
    description: "Anlässlich der landesweit Offenen Ateliers öffne ich meine neuen Räume in der Lohngasse 5. Mit umfangreichem Begleitprogramm: Lesungen mit Regina Pfanger, Musik mit Klaus Tischer und Mascha Ulbrich, Märchen mit Gabriele King und Cello-Konzert mit Isabel Eichenlaub.",
    year: "2025",
    images: [
      "/images/projects/offene-ateliere-2025/image_1.jpeg",
      "/images/projects/offene-ateliere-2025/image_2.jpeg",
      "/images/projects/offene-ateliere-2025/image_3.jpeg",
      "/images/projects/offene-ateliere-2025/image_4.jpeg",
      "/images/projects/offene-ateliere-2025/image_5.jpeg",
      "/images/projects/offene-ateliere-2025/image_6.jpeg",
    ],
    category: "Offene Ateliere"
  },
  {
    id: "lebens-himmels-kommunikationsleiter",
    title: "Lebens-Himmels-Kommunikationsleiter",
    description: "Eine künstlerische Auseinandersetzung mit den Spuren, die wir im Leben hinterlassen. Jeder Schritt erzählt eine Geschichte, jede Spur ist ein Fragment unserer Existenz. Diese Serie verbindet physische und metaphorische Spuren zu einem Gesamtwerk über menschliche Wege.",
    year: "2014",
    images: [
      "/images/projects/lebens-himmels-kommunikationsleiter/1.jpg",
      "/images/projects/lebens-himmels-kommunikationsleiter/2.jpg",
      "/images/projects/lebens-himmels-kommunikationsleiter/3.jpg",
      "/images/projects/lebens-himmels-kommunikationsleiter/4.jpg",
      "/images/projects/lebens-himmels-kommunikationsleiter/5.png",
      "/images/projects/lebens-himmels-kommunikationsleiter/6.jpg",
      "/images/projects/lebens-himmels-kommunikationsleiter/7.jpg",
    ],
    category: "Konzeptuelle Arbeiten"
  },
  {
    id: "fragmente",
    title: "Fragmente",
    description: "'Anne-Marie Sprengers Bilder sind zumeist mehrteilig, so als ob ein metaphysischer Sachverhalt nie auf ein einziges Bild passen würde.\n\nSie liebt Diptychen und Triptychen sowie ganze Serien, die Prozesse umfassen, Bewusstseinsprozesse, denen sie malerisch-farblich Gesicht verleiht. Dabei handelt es sich nicht selten um kaum darstellbare Vorgänge wie \"Grenzverletzung\",  \"Berührungen\",  \"Wahrnehmung\",  \"Wandlungen\".\n\nUnsichtbares also, das sie künstlerisch materialisiert und oftmals direkt in Farbe übersetzt. Farben sind für die Künstlerin das natürliche Gegengewicht zur behutsam ins Werk gesetzten Präzision ihrer materialreichen, stofflich so differenzierten Kompositionen und sie sprechen eine starke Sprache.' - Gabriele Weingartner, Autorin und Kulturjournalistin",
    year: "2012",
    images: [
      "/images/projects/fragmente/1.jpg",
      "/images/projects/fragmente/2.jpg",
      "/images/projects/fragmente/3.jpg",
    ],
    category: "Konzeptuelle Arbeiten"
  },
  {
    id: "architektur-natur-2011",
    title: "Architektur Natur",
    description: "Architektur und Natur sind zwei der wichtigsten Elemente der menschlichen Umwelt. Diese Serie verbindet diese beiden Elemente zu einem Gesamtwerk über menschliche Wege.",
    year: "2011",
    images: [
      "/images/projects/architektur-natur-2011/1.jpg",
      "/images/projects/architektur-natur-2011/2.jpg",
      "/images/projects/architektur-natur-2011/3.jpg",
      "/images/projects/architektur-natur-2011/4.jpg",
    ],
    category: "Konzeptuelle Arbeiten"
  },
  {
    id: "linie-flaeche-raum",
    title: "Linie Fläche Raum",
    description: "LinieFlächeRaum ist wohl der kleinstmögliche gemeinsame Nenner, unter dem sich Anne-Marie Sprengers hier vorgestellte Arbeiten begreifen lassen. Es handelt sich um eine klassische Untertreibung, die bewusst jene Magie unberücksichtigt lässt, welche die Serien \"architectura\", \"impressio urbi\" und \"inspectiones\" doch bereits beim ersten Blick auslösen.\n\nSchon die Farbgebung tut die Zurückhaltung kund, der sich die Künstlerin unterzieht. Grau, schwarz, weiß - in unendlicher Differenzierung, Farben, die man aus fotografischen Dokumentationen zu kennen glaubt, Farben, die einen Zustand festzuhalten scheinen. Dabei ist es genau umgekehrt: Sprengers Bilder vibrieren vor Bewegung.\n\nSie bergen einen inneren Gegensatz, sie sind reine Ambivalenz. Und zeigen auf sehr beunruhigende Weise, wie unruhig unsere Erde ist und das Leben, das wir auf ihr führen. Wir wissen nicht, was Statisches und Flüssiges voneinander trennt. Wie so oft hat die Künstlerin die Gesetze der konkreten Anschauung ausgehebelt und uns in die Blackbox der Assoziation geschickt.\n\n- Gabriele Weingartner, Katalogtext (Auszug), Berlin 2012",
    year: "2010",
    images: [
      "/images/projects/linie-flaeche-raum-2010/1.jpg",
      "/images/projects/linie-flaeche-raum-2010/2.jpg",
      "/images/projects/linie-flaeche-raum-2010/3.jpg",
      "/images/projects/linie-flaeche-raum-2010/4.jpg",
    ],
    category: "Metaphysik, malerisch"
  }
];

export interface Exhibition {
  id: string;
  title: string;
  location: string;
  date: string;
  description: string;
  type: "upcoming" | "current" | "past";
}

export const exhibitions: Exhibition[] = [
  // Upcoming Exhibitions
  {
    id: "offene-ateliere-2024",
    title: "Offene Ateliere Rheinland-Pfalz",
    location: "Atelier Lohngasse 5, Lustadt",
    date: "20./21. & 27./28. September 2024, ab 14 Uhr",
    description: "Anlässlich der landesweit Offenen Ateliers öffne ich meine neuen Räume in der Lohngasse 5. Mit umfangreichem Begleitprogramm: Lesungen mit Regina Pfanger, Musik mit Klaus Tischer und Mascha Ulbrich, Märchen mit Gabriele King und Cello-Konzert mit Isabel Eichenlaub.",
    type: "current"
  },
  {
    id: "winterausstellung-2024",
    title: "Winterausstellung: Materialcollagen",
    location: "Kunstverein Germersheim im Zeughaus",
    date: "Dezember 2024 - Februar 2025",
    description: "Gruppenausstellung mit Fokus auf aktuelle Materialcollagen. Eine Auswahl meiner neuesten Arbeiten, die scheinbar unvereinbare Materialien zu ausdrucksstarken Kompositionen verbinden.",
    type: "past"
  },
  {
    id: "psalm-bilder-retrospektive",
    title: "Retrospektive: Bilder zu Psalmen",
    location: "Protestantische Kirche Lustadt",
    date: "Ostern 2025 (März/April)",
    description: "Geplante Ausstellung der kompletten Psalm-Serie von 2006 im sakralen Kontext. Eine Rückbesinnung auf die Anfänge meiner Auseinandersetzung mit spirituellen Themen.",
    type: "past"
  },
  {
    id: "solo-ausstellung-2025",
    title: "Einzelausstellung: Ambivalenz",
    location: "Galerie im Kulturzentrum Landau",
    date: "Herbst 2025 (September - November)",
    description: "Geplante erste große Einzelausstellung mit einem Querschnitt meines Schaffens der letzten Jahre. Fokus auf die Ambivalenz meiner Werke zwischen Bewegung und Starre.",
    type: "past"
  },

  // Awards and Special Projects (2022-2016)
  {
    id: "forum-franklin-skulptur-2022",
    title: "Skulptur für das Forum Franklin",
    location: "Forum Franklin, Mannheim",
    date: "2022",
    description: "Auszeichnung: Skulptur für das Forum Franklin, Mannheim",
    type: "past"
  },
  {
    id: "forum-franklin-installation-2022",
    title: "Installation für das Forum Franklin",
    location: "Forum Franklin, Mannheim",
    date: "2022",
    description: "Auszeichnung: Installation für das Forum Franklin, Mannheim",
    type: "past"
  },
  {
    id: "krankenhaus-gruenstadt-2018",
    title: "Gestaltung der Kapelle",
    location: "Krankenhaus Grünstadt",
    date: "2018",
    description: "Auszeichnung: Gestaltung der Kapelle im Krankenhaus Grünstadt",
    type: "past"
  },
  {
    id: "st-oswald-stockach-2016",
    title: "Lebens-Himmelsleiter",
    location: "St. Oswald, Stockach",
    date: "2016",
    description: "Gewonnener Wettbewerb: Lebens-Himmelsleiter für St. Oswald in Stockach",
    type: "past"
  },
  {
    id: "miniatur-nomination-2015",
    title: "Nominierung Kunstpreis Miniatur",
    location: "Galerie Altes Rathaus Fürstenwalde",
    date: "2015",
    description: "Nominierung zum Kunstpreis 'Miniatur in der bildenden Kunst'",
    type: "past"
  },
  {
    id: "kunstpreis-karlsdorf-2014",
    title: "Kunstpreis Karlsdorf-Neuthardt",
    location: "Kunstkreis Karlsdorf-Neuthardt",
    date: "2014",
    description: "Kunstpreis des Kunstkreises Karlsdorf-Neuthardt",
    type: "past"
  },
  {
    id: "perronpreis-nomination-2013",
    title: "Nominierung Perronpreis",
    location: "Stadt Frankenthal",
    date: "2013",
    description: "Nominierung zum Perronpreis der Stadt Frankenthal",
    type: "past"
  },

  // Recent Exhibitions (2023-2020)
  {
    id: "kunstverein-dahn-2023",
    title: "Kunstverein in Dahn",
    location: "Kunstverein Dahn",
    date: "2023",
    description: "Gruppenausstellung im Kunstverein Dahn",
    type: "past"
  },
  {
    id: "talita-kum-2022",
    title: "TALITA KUM",
    location: "GCK Hegne",
    date: "2022",
    description: "Ausstellung TALITA KUM im GCK Hegne",
    type: "past"
  },
  {
    id: "kulturhof-flachsgasse-2022",
    title: "Kulturhof Flachsgasse",
    location: "Kulturhof Flachsgasse, Speyer",
    date: "2022",
    description: "Gruppenausstellung im Kulturhof Flachsgasse, Speyer",
    type: "past"
  },
  {
    id: "pfalzgalerie-kaiserslautern-2022",
    title: "Pfalzgalerie Kaiserslautern",
    location: "Pfalzgalerie Kaiserslautern",
    date: "2022",
    description: "Ausstellungsbeteiligung in der Pfalzgalerie Kaiserslautern",
    type: "past"
  },
  {
    id: "kunstverein-germersheim-jubileum-2022",
    title: "Jubiläumsausstellung Kunstverein Germersheim",
    location: "Kunstverein Germersheim im Zeughaus",
    date: "2022",
    description: "Jubiläumsausstellung des Kunstvereins Germersheim",
    type: "past"
  },
  {
    id: "banner-bonn-2021",
    title: "Banner in der Stadt",
    location: "Bonn",
    date: "2021",
    description: "IKV Projekt: Banner in der Stadt Bonn",
    type: "past"
  },
  {
    id: "galerie-nisters-2020",
    title: "Galerie Josef Nisters",
    location: "Galerie Josef Nisters, Speyer",
    date: "2020",
    description: "Ausstellung in der Galerie Josef Nisters, Speyer",
    type: "past"
  },
  {
    id: "kunsthaus-frankenthal-2020",
    title: "Kunsthaus Frankenthal",
    location: "Kunsthaus Frankenthal",
    date: "2020",
    description: "Gruppenausstellung im Kunsthaus Frankenthal",
    type: "past"
  },

  // 2019-2017 Exhibitions
  {
    id: "ikv-offenbach-2019",
    title: "IKV Kunstverein Offenbach",
    location: "IKV Kunstverein Offenbach am Main",
    date: "2019",
    description: "Ausstellung im IKV Kunstverein Offenbach am Main",
    type: "past"
  },
  {
    id: "ortswechsel-2019",
    title: "OrtsWechsel",
    location: "Kunstverein Germersheim",
    date: "2019",
    description: "Ausstellung 'OrtsWechsel' im Kunstverein Germersheim",
    type: "past"
  },
  {
    id: "landgericht-baden-baden-2018",
    title: "Landgericht Baden-Baden",
    location: "Landgericht Baden-Baden",
    date: "2018",
    description: "Ausstellung im Landgericht Baden-Baden",
    type: "past"
  },
  {
    id: "kunsthaus-frankenthal-apk-2018",
    title: "APK Ausstellung",
    location: "Kunsthaus Frankenthal",
    date: "2018",
    description: "APK Ausstellung im Kunsthaus Frankenthal",
    type: "past"
  },
  {
    id: "docu-center-ramstein-2018",
    title: "DOCU Center",
    location: "DOCU Center Ramstein-Miesenbach",
    date: "2018",
    description: "Ausstellung im DOCU Center Ramstein-Miesenbach",
    type: "past"
  },
  {
    id: "galerie-nisters-2017",
    title: "Galerie Josef Nisters",
    location: "Galerie Josef Nisters, Speyer",
    date: "2017",
    description: "Ausstellung in der Galerie Josef Nisters, Speyer",
    type: "past"
  },
  {
    id: "komm-offenbach-2017",
    title: "Kunstverein Offenbach im KOMM",
    location: "Kunstverein Offenbach am Main im KOMM",
    date: "2017",
    description: "Ausstellung im Kunstverein Offenbach am Main im KOMM",
    type: "past"
  },
  {
    id: "freimersheim-kirche-2017",
    title: "Ev. Kirche Freimersheim",
    location: "Ev. Kirche Freimersheim",
    date: "2017",
    description: "Ausstellung in der Ev. Kirche Freimersheim",
    type: "past"
  },
  {
    id: "kunstverein-germersheim-2017",
    title: "Kunstverein Germersheim",
    location: "Kunstverein Germersheim im Zeughaus",
    date: "2017",
    description: "Gruppenausstellung im Kunstverein Germersheim",
    type: "past"
  },
  {
    id: "kloster-hegne-2017",
    title: "Kloster Hegne",
    location: "Kloster Hegne am Bodensee, Haus Elisabeth",
    date: "2017",
    description: "Ausstellung im Kloster Hegne am Bodensee",
    type: "past"
  },
  {
    id: "kunstfestival-osthofen-2017",
    title: "Kunstfestival Osthofen",
    location: "Christusgemeinde Osthofen",
    date: "2017",
    description: "Kunstfestival Osthofen in der Christusgemeinde",
    type: "past"
  },

  // 2016-2010 Major Exhibitions
  {
    id: "scheinbar-speyer-2016",
    title: "SCHEINBAR",
    location: "Kulturhof Flachsgasse, Städtische Galerie Speyer",
    date: "2016",
    description: "Ausstellung 'SCHEINBAR' in der Städtischen Galerie Speyer",
    type: "past"
  },
  {
    id: "fuerstenwalde-2016",
    title: "Kunstgalerie Altes Rathaus",
    location: "Kunstgalerie Altes Rathaus, Fürstenwalde",
    date: "2016",
    description: "Ausstellung in der Kunstgalerie Altes Rathaus, Fürstenwalde",
    type: "past"
  },
  {
    id: "kunstprojektionen-kirche-2016",
    title: "KunstProjektionenKirche",
    location: "St. Oswald, Stockach",
    date: "2016",
    description: "'KunstProjektionenKirche' der Diözese Freiburg in St. Oswald, Stockach",
    type: "past"
  },
  {
    id: "multi-location-2015",
    title: "Galerie der VHS Schwetzingen",
    location: "Schwetzingen, Speyer, Köln, Karlsruhe",
    date: "2015",
    description: "Ausstellungen in Schwetzingen (Galerie der VHS), Speyer (Heiliggeistkirche), Köln (Kulturzentrum Alte Feuerwache), Karlsruhe (Alte Seilerei)",
    type: "past"
  },
  {
    id: "multi-location-2014",
    title: "Kunsthaus Lohmar",
    location: "Lohmar, Mainz, Schwarzwald, Karlsdorf-Neuthardt",
    date: "2014",
    description: "Kunsthaus Lohmar (IKV), Mainz 'Kunst direkt', Feldbergkirche im Schwarzwald, Kunstkreis Karlsdorf-Neuthardt (1. Preis der Fachjury), Galerie Mainzer Kunst!, Galerie Altes Rathaus Fürstenwalde",
    type: "past"
  },
  {
    id: "multi-location-2013",
    title: "Kunsthaus Frankenthal",
    location: "Frankenthal, Mainz, Germersheim, Mannheim, Allensbach",
    date: "2013",
    description: "Kunsthaus Frankenthal (Juryausstellung zum Perron Preis), Friedenskirche Mainz-Mombach, Kunstverein Germersheim, Galerie Mainzer Kunst!, Kunst in L10 Mannheim, Allensbach Kloster Hegne",
    type: "past"
  },
  {
    id: "multi-location-2012",
    title: "Kunst direkt 2012",
    location: "Mainz, Germersheim, Speyer, Mainz-Kastel, Landau",
    date: "2012",
    description: "Kunstmesse 'Kunst direkt 2012' Mainz, Kunstverein Germersheim, Kunstverein Kulturhof Speyer, Erlöserkirche Mainz-Kastel, Galerie Mainzer Kunst!, Villa Streccius Landau",
    type: "past"
  },
  {
    id: "grenzgang-2011",
    title: "Grenzgang I & II",
    location: "Karlsruhe, Wiesbaden, Mainz, Speyer, Ebringen",
    date: "2011",
    description: "BBK Künstlerhaus Karlsruhe, Künstlerhaus Wiesbaden 'Grenzgang I', BBK Galerie Mainz 'Grenzgang II', Künstlerhaus Speyer, Kulturhof 'Die Pfalz malt für den Dom', Galerie im Winzerhof Ebringen",
    type: "past"
  },
  {
    id: "bilder-zu-psalmen-2010",
    title: "Bilder zu Psalmen",
    location: "Mainz, Bad Dürkheim, Hagen, Bruchsal",
    date: "2010",
    description: "Mainz 'Kunst direkt 2010', Ev. Krankenhaus Bad Dürkheim 'Bilder zu Psalmen' (E), Landtag Rheinland-Pfalz, Hagen Wasserschloss Werdringen, Bruchsal Kunstverein Das Damianstor",
    type: "past"
  },

  // Historical Exhibitions (2009-1998)
  {
    id: "multi-location-2009",
    title: "Wehrkirche Dörrenbach",
    location: "Dörrenbach, Remagen, Karlsruhe, Landau, Jockgrim",
    date: "2009",
    description: "Wehrkirche Dörrenbach, Galerie Artspace Remagen, Galerie Unikat Karlsruhe, Stadtbibliothek Landau (E), Zehnthaus Jockgrim, Atelier und Künstler Rhein-Neckar-Kreis",
    type: "past"
  },
  {
    id: "schuhe-chaussures-2008",
    title: "schuhe – chaussures",
    location: "Mainz, Löffingen, Neuwied, Bonn, Görlitz, Hauenstein, Berlin, Kaiserslautern, Saint-Apollinaire",
    date: "2008",
    description: "Kunstmesse Mainz 'Kunst direkt 2008', Kunstverein Löffingen (E), Röntgenmuseum Neuwied, BBK Rheinland-Pfalz 'von Fluss und Land', BBK Bonn, Annenkapelle Görlitz, Deutsches Schuhmuseum Hauenstein 'schuhe – chaussures', Berlin Landesvertretung Rheinland-Pfalz, Caritas Zentrum Kaiserslautern, Saint-Apollinaire Maison des Associations",
    type: "past"
  },
  {
    id: "abtauchen-auftauchen-2007",
    title: "abtauchen - auftauchen",
    location: "Dahn, Landau, Laboe, Dortmund, Neu-Isenburg",
    date: "2007",
    description: "Kreisgalerie Dahn (E), Villa Streccius Landau, Marine Ehrenmahl Laboe 'abtauchen - auftauchen', Galerie art-isotope Dortmund, Städtische Galerie Neu-Isenburg",
    type: "past"
  },
  {
    id: "kunst-direkt-2006",
    title: "Kunst direkt 2006",
    location: "Mainz, Dortmund, Berlin, Bonn, Kaiserslautern, Wiesbaden, Bad Kreuznach, Göppingen",
    date: "2006",
    description: "Kunstmesse Mainz 'Kunst direkt 2006', Galerie art-isotope Dortmund, Presse- und Informationsamt der Bundesregierung, BBK Bonn Galerie der TU Kaiserslautern (E), Wiesbaden Künstlerverein Walkmühle 'Papier', Kunstverein Bad Kreuznach (E), Rathaus Göppingen",
    type: "past"
  },
  {
    id: "kunst-direkt-2004",
    title: "Kunst direkt 2004",
    location: "Mainz, Wörth",
    date: "2004",
    description: "Kunstmesse Mainz 'Kunst direkt 2004', Galerie Altes Rathaus Wörth",
    type: "past"
  },
  {
    id: "queichtalmuseum-2003",
    title: "Queichtalmuseum Offenbach",
    location: "Queichtalmuseum Offenbach",
    date: "2003",
    description: "Einzelausstellung im Queichtalmuseum Offenbach",
    type: "past"
  },
  {
    id: "drk-international-2002",
    title: "DRK-Zentrale Genf",
    location: "BBK Galerie Mainz, DRK-Zentrale Genf, Villa Meixner Brühl, Bad Bergzabern, DRK Zentrale Berlin",
    date: "2002",
    description: "BBK Galerie Mainz, DRK-Zentrale Genf, Villa Meixner Brühl, Artgalerie Bad Bergzabern (E), DRK Zentrale Berlin",
    type: "past"
  },
  {
    id: "reissmuseum-2000",
    title: "Reissmuseum Mannheim",
    location: "Reissmuseum Mannheim, Kunstverein Germersheim",
    date: "2000",
    description: "Reissmuseum Mannheim, Kunstverein Germersheim im Zeughaus",
    type: "past"
  },
  {
    id: "kreishaus-suedpfalz-1999",
    title: "Kreishaus Südliche Weinstraße",
    location: "Kreishaus Südliche Weinstraße, Villa Wieser Herxheim",
    date: "1999",
    description: "Kreishaus Südliche Weinstraße (E), Villa Wieser Herxheim (E)",
    type: "past"
  },
  {
    id: "kunstvereine-1998",
    title: "Kunstverein Bingen",
    location: "Bingen, Speyer, Lingenfeld, Südpfalz",
    date: "1998",
    description: "Kunstverein Bingen, Kunstverein Speyer, Kunstverein Lingenfeld, Kreishaus SÜW Südpfalz-Kunstausstellung",
    type: "past"
  }
];