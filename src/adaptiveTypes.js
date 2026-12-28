// Champions whose adaptive force defaults to AP when bonus AD and AP are tied. All others default to AD.
// Source: mAdaptiveForceToAbilityPowerWeight in Riot's game files, patch 16.24, via
// https://raw.communitydragon.org/latest/game/data/characters/<id>/<id>.bin.json (ids are Data Dragon ids).
// Add new AP champions here when they are released.
export const ADAPTIVE_AP_CHAMPIONS = new Set([
  "Ahri", "Alistar", "Amumu", "Anivia", "Annie", "AurelionSol", "Aurora", "Azir", "Bard",
  "Brand", "Cassiopeia", "Chogath", "Diana", "Ekko", "Elise", "Evelynn", "Fiddlesticks", "Fizz",
  "Galio", "Gragas", "Gwen", "Heimerdinger", "Hwei", "Ivern", "Janna", "Karma", "Karthus",
  "Kassadin", "Katarina", "Kennen", "Leblanc", "Lillia", "Lissandra", "Locke", "Lulu", "Lux",
  "Malphite", "Malzahar", "Maokai", "Mel", "Milio", "Mordekaiser", "Morgana", "Nami",
  "Nautilus", "Neeko", "Nidalee", "Nunu", "Orianna", "Rakan", "Rell", "Renata", "Rumble",
  "Ryze", "Sejuani", "Seraphine", "Singed", "Sona", "Soraka", "Swain", "Sylas", "Syndra",
  "Taliyah", "Teemo", "TwistedFate", "Veigar", "Velkoz", "Vex", "Viktor", "Vladimir", "Xerath",
  "Yuumi", "Zac", "Ziggs", "Zilean", "Zoe", "Zyra",
]);
