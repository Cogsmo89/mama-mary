export type ImageRef = {
  url: string;
  alt: string;
  attribution: string;
  sourceUrl: string;
};

/**
 * Builds a Wikimedia Commons image URL using the Special:FilePath service,
 * which auto-resolves filenames to the actual thumbnail without needing the
 * MD5 hash directories of the upload.wikimedia.org/thumb path.
 */
function wm(filename: string, width = 1000): string {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
    filename
  )}?width=${width}`;
}

function wmSource(filename: string): string {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(
    filename.replace(/ /g, "_")
  )}`;
}

const F = {
  hero: "Bartolomé Esteban Murillo - Immaculada Concepción, c. 1670.jpg",
  guadalupe: "Virgen de guadalupe1.jpg",
  lourdes: "Notre-Dame de Lourdes Statue 01.jpg",
  fatima: "Capelinha Fátima.jpg",
  knock: "Knock Shrine.jpg",
  kibeho: "Our Lady of Kibeho.jpg",
  akita: "Virgin Mary of Akita Japan.jpg",
  laSalette: "LaSalette3.jpg",
  banneux: "Banneux Maagd der armen.jpg",
  beauraing: "Our Lady of Beauraing 02.jpg",
  pillar: "Basílica de Nuestra Señora del Pilar (Zaragoza).jpg",
  czestochowa: "Poland Black Madonna of Częstochowa.jpg",
  aparecida:
    "Basilica of the National Shrine of Our Lady of Aparecida 2019 46.jpg",
  laVang: "Tháp chuông La Vang.JPG",
  velankanni: "Basilica of Our Lady of Good Health in Velankanni, Tamil Nadu.jpg",
  rosary: "Rosary 2006-01-16.jpg",
  scapular:
    "Brown scapular showing the Blessed Virgin of Mount Carmel, E Wellcome L0058985.jpg",
  miraculousMedal: "Miraculous medal (3).jpg",
  materDolorosa: "Titian - Mater Dolorosa - WGA22818.jpg",
  immaculateHeart: "Statue of Immaculate Heart of Mary in Tangerang, May 2024.jpg",
  montfort: "Louis de Montfort.jpg",
  annunciation: "Fra Angelico - The Annunciation - WGA0455.jpg",
  angelusPainting: "Jean-François Millet Angelus.jpg",
  bernard:
    "Follower of Master of Magdalene Legend - Virgin and Child with Saint Bernard of Clairvaux.jpg",
  manaoag: "Our Lady of Manaoag 1.JPG",
  penafrancia: "Our Lady of Peñafrancia Shrine (Naga City).jpg",
  antipolo: "Our Lady of Antipolo 2023-11-26.jpg",
  piat: "Basilica of Our Lady of Piat.jpg",
  laNaval: "La Naval de Manila at the Manila Cathedral 2022-10-09.jpg",
  birhenRegla: "Birhen sa Regla.jpg",
  guadalupeCebu: "Guadalupe Church in Cebu City.jpg",
  bernadette: "Saint Bernadette's incorrupt body.jpg",
  // New apparitions
  laus: "Notre-dame-du-laus.jpg",
  pontmain: "Our Lady of Pontmain Mayenne France.jpg",
  champion: "National Shrine of Our Lady of Champion July 2025 4 (Apparition Chapel).jpg",
  goodSuccess: "Our Lady of Good Success in Quito.jpg",
  lasLajas: "Santuario Nuestra Señora de las Lajas (Colombia) - 1.jpg",
  walsingham: "Statue of Our Lady of Walsingham in Saint Bede Catholic Church, February 2020.jpg",
  zeitoun: "Our Lady of Zeitun.jpg",
  coromoto: "Virgen de Coromoto.jpg",
  // New miracles
  lepanto: "Battle of Lepanto 1571.jpg",
};

const ATTR = "via Wikimedia Commons";

function img(
  filename: string,
  alt: string,
  attribution: string = ATTR
): ImageRef {
  return {
    url: wm(filename, 1000),
    alt,
    attribution,
    sourceUrl: wmSource(filename),
  };
}

export const HERO_IMAGE: ImageRef = img(
  F.hero,
  "The Immaculate Conception by Bartolomé Esteban Murillo (c. 1670)",
  "Bartolomé Esteban Murillo, public domain, via Wikimedia Commons"
);

export const APPARITION_IMAGES: Record<string, ImageRef> = {
  guadalupe: img(F.guadalupe, "The original tilma of Our Lady of Guadalupe (1531)", "Public domain, via Wikimedia Commons"),
  lourdes: img(F.lourdes, "Statue of Our Lady of Lourdes in the Grotto of Massabielle"),
  fatima: img(F.fatima, "Capelinha das Aparições — Chapel of the Apparitions, Fátima"),
  knock: img(F.knock, "Knock Shrine, County Mayo, Ireland"),
  kibeho: img(F.kibeho, "Our Lady of Kibeho, Rwanda"),
  akita: img(F.akita, "Statue of Our Lady of Akita, Japan"),
  "la-salette": img(F.laSalette, "Statue of Our Lady of La Salette weeping"),
  banneux: img(F.banneux, "Our Lady of Banneux — the Virgin of the Poor"),
  beauraing: img(F.beauraing, "Our Lady of Beauraing — the Virgin with the Golden Heart"),
  pillar: img(F.pillar, "Basilica of Our Lady of the Pillar, Zaragoza"),
  czestochowa: img(F.czestochowa, "The Black Madonna of Częstochowa", "Public domain, via Wikimedia Commons"),
  aparecida: img(F.aparecida, "Basilica of the National Shrine of Our Lady of Aparecida, Brazil"),
  "la-vang": img(F.laVang, "Bell tower of the La Vang Basilica, Quảng Trị, Vietnam"),
  velankanni: img(F.velankanni, "Basilica of Our Lady of Good Health, Velankanni, India"),
  laus: img(F.laus, "Sanctuary of Notre-Dame du Laus, French Alps"),
  pontmain: img(F.pontmain, "Statue of Our Lady of Pontmain, Mayenne, France"),
  champion: img(F.champion, "Apparition Chapel, National Shrine of Our Lady of Champion, Wisconsin"),
  "good-success": img(F.goodSuccess, "Statue of Our Lady of Good Success, Quito, Ecuador"),
  "las-lajas": img(F.lasLajas, "Sanctuary of Our Lady of Las Lajas, Colombia"),
  walsingham: img(F.walsingham, "Statue of Our Lady of Walsingham"),
  zeitoun: img(F.zeitoun, "Our Lady of Zeitoun, Cairo (1968 photograph)"),
  coromoto: img(F.coromoto, "The miraculous miniature image of Our Lady of Coromoto, Venezuela"),
};

export const DEVOTION_IMAGES: Record<string, ImageRef> = {
  "holy-rosary": img(F.rosary, "A wooden rosary with crucifix"),
  "brown-scapular": img(F.scapular, "Brown Scapular of Our Lady of Mount Carmel", "Wellcome Collection, CC BY 4.0, via Wikimedia Commons"),
  "miraculous-medal": img(F.miraculousMedal, "The Miraculous Medal of the Immaculate Conception"),
  "seven-sorrows": img(F.materDolorosa, "Mater Dolorosa by Titian", "Titian, public domain, via Wikimedia Commons"),
  "first-five-saturdays": img(F.immaculateHeart, "Statue of the Immaculate Heart of Mary"),
  "total-consecration": img(F.montfort, "St. Louis-Marie Grignion de Montfort", "Public domain, via Wikimedia Commons"),
  "three-hail-marys": img(F.annunciation, "The Annunciation by Fra Angelico", "Fra Angelico, public domain, via Wikimedia Commons"),
  angelus: img(F.angelusPainting, "The Angelus by Jean-François Millet (1857–59)", "Jean-François Millet, public domain, via Wikimedia Commons"),
  memorare: img(F.bernard, "Virgin and Child with St. Bernard of Clairvaux", "Public domain, via Wikimedia Commons"),
};

export const FILIPINO_IMAGES: Record<string, ImageRef> = {
  manaoag: img(F.manaoag, "Our Lady of Manaoag, Pangasinan"),
  penafrancia: img(F.penafrancia, "Our Lady of Peñafrancia Shrine, Naga City"),
  antipolo: img(F.antipolo, "Our Lady of Peace and Good Voyage, Antipolo"),
  piat: img(F.piat, "Basilica of Our Lady of Piat, Cagayan"),
  "la-naval": img(F.laNaval, "La Naval de Manila ivory image at the Manila Cathedral"),
  "birhen-sa-regla": img(F.birhenRegla, "Birhen sa Regla, Lapu-Lapu City"),
  "guadalupe-de-cebu": img(F.guadalupeCebu, "Our Lady of Guadalupe Church, Cebu City"),
};

export const MIRACLE_IMAGES: Record<string, ImageRef> = {
  "tilma-of-guadalupe": APPARITION_IMAGES.guadalupe,
  "miracle-of-the-sun": APPARITION_IMAGES.fatima,
  "marie-bailly-lourdes": APPARITION_IMAGES.lourdes,
  "vittorio-micheli-lourdes": APPARITION_IMAGES.lourdes,
  "incorrupt-bernadette": img(F.bernadette, "The incorrupt body of St. Bernadette Soubirous at Nevers"),
  "akita-weeping-statue": APPARITION_IMAGES.akita,
  "manaoag-fire": FILIPINO_IMAGES.manaoag,
  "pierre-de-rudder": APPARITION_IMAGES.lourdes,
  "gabriel-gargam": APPARITION_IMAGES.lourdes,
  "delizia-cirolli": APPARITION_IMAGES.lourdes,
  "jean-pierre-bely": APPARITION_IMAGES.lourdes,
  "zeitoun-apparitions": APPARITION_IMAGES.zeitoun,
  lepanto: img(F.lepanto, "The Battle of Lepanto, October 7, 1571 (anonymous painting)"),
};
