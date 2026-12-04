"use strict";

/**
 * Official MC Istanbul Lieferservice Zones & Fahrtkosten (from printed menu)
 * Lieferzeiten: Mo–Fr & So/Feiertage 12:00 – 22:00 Uhr (Samstag Ruhetag)
 */
const DELIVERY_ZONES = [
  {
    id: "zone1",
    minOrder: 16.00,
    fee: 2.00,
    towns: ["Birkenfeld", "Umweltcampus Birkenfeld"]
  },
  {
    id: "zone2",
    minOrder: 20.00,
    fee: 3.00,
    towns: [
      "Brücken",
      "Buhlenberg",
      "Rimsberg",
      "Schmißberg",
      "Elchweiler",
      "Ellenberg",
      "Dienstweiler",
      "Gollenberg",
      "Dambach"
    ]
  },
  {
    id: "zone3",
    minOrder: 24.00,
    fee: 4.00,
    towns: [
      "Niederhambach",
      "Achtelsbach",
      "Nohen",
      "Niederbrombach",
      "Oberhambach",
      "Hoppstädten-Weiersbach",
      "Neubrücke",
      "Ellweiler",
      "Rinzenberg",
      "Abentheuer"
    ]
  },
  {
    id: "zone4",
    minOrder: 38.00,
    fee: 4.00,
    towns: [
      "Meckenbach",
      "Gimbweiler",
      "Kronweiler",
      "Schwollen",
      "Oberbrombach",
      "Hattgenstein",
      "Heimbach",
      "Wilzenberg-Hußweiler"
    ]
  }
];

function normalizeTown(str) {
  return String(str || "")
    .trim()
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/witzenberg/g, "wilzenberg")
    .replace(/achtellsbach/g, "achtelsbach")
    .replace(/^umweltcampus$/, "umweltcampus birkenfeld");
}

function resolveDeliveryTown(townInput) {
  const norm = normalizeTown(townInput);
  if (!norm) return null;
  for (const zone of DELIVERY_ZONES) {
    for (const town of zone.towns) {
      if (normalizeTown(town) === norm) {
        return {
          zoneId: zone.id,
          town,
          minOrder: zone.minOrder,
          fee: zone.fee
        };
      }
    }
  }
  return null;
}

module.exports = {
  DELIVERY_ZONES,
  resolveDeliveryTown
};
