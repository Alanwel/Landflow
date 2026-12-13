/**
 * THE DISTRICTS OF UGANDA.
 *
 * Uganda is divided into four REGIONS, and each region into DISTRICTS. Land
 * is described by district (Wakiso) and area (Kasagati, Gayaza Road) -- never
 * by "region". An agency says "land in Kasagati"; the district that
 * answer is Wakiso. That is why the site asks for both.
 *
 * WHY THE LIST IS SHORT RIGHT NOW: the agencies listing here are in the
 * Central region first. ACTIVE_DISTRICT_REGION is the ONE switch that
 * decides which districts the form and the filters offer -- change it when
 * the land is there, and the pages, sitemap and footer follow it.
 */
export const DISTRICTS_BY_REGION = {
  Central: [
    "Buikwe", "Bukomansimbi", "Butambala", "Buvuma", "Gomba", "Kalangala",
    "Kampala", "Kalungu", "Kasanda", "Kayunga", "Kiboga", "Kyankwanzi",
    "Kyotera", "Luweero", "Lwengo", "Lyantonde", "Masaka", "Mityana",
    "Mpigi", "Mubende", "Mukono", "Nakaseke", "Nakasongola", "Rakai",
    "Sembabule", "Wakiso",
  ],
  Eastern: [
    "Amuria", "Budaka", "Bududa", "Bugiri", "Bugweri", "Bukedea", "Bukwo",
    "Bulambuli", "Busia", "Butaleja", "Butebo", "Buyende", "Iganga",
    "Jinja", "Kaberamaido", "Kalaki", "Kaliro", "Kamuli", "Kapchorwa",
    "Kapelebyong", "Katakwi", "Kibuku", "Kumi", "Kween", "Luuka",
    "Manafwa", "Mayuge", "Mbale", "Namayingo", "Namisindwa", "Namutumba",
    "Ngora", "Pallisa", "Serere", "Sironko", "Soroti", "Tororo",
  ],
  Northern: [
    "Abim", "Adjumani", "Agago", "Alebtong", "Amolatar", "Amudat", "Amuru",
    "Apac", "Arua", "Dokolo", "Gulu", "Kaabong", "Karenga", "Kitgum",
    "Koboko", "Kole", "Kotido", "Kwania", "Lamwo", "Lira", "Madi-Okollo",
    "Maracha", "Moroto", "Moyo", "Nabilatuk", "Nakapiripirit", "Napak",
    "Nebbi", "Nwoya", "Obongi", "Omoro", "Otuke", "Oyam", "Pader",
    "Pakwach", "Terego", "Yumbe", "Zombo",
  ],
  Western: [
    "Buhweju", "Buliisa", "Bundibugyo", "Bunyangabu", "Bushenyi", "Hoima",
    "Ibanda", "Isingiro", "Kabale", "Kabarole", "Kagadi", "Kakumiro",
    "Kamwenge", "Kanungu", "Kasese", "Kazo", "Kibaale", "Kikuube",
    "Kiruhura", "Kiryandongo", "Kisoro", "Kitagwenda", "Kyegegwa",
    "Kyenjojo", "Masindi", "Mbarara", "Mitooma", "Ntoroko", "Ntungamo",
    "Rubanda", "Rubirizi", "Rukiga", "Rukungiri", "Rwampara", "Sheema",
  ],
} as const;

/** The region whose districts are live right now. */
export const ACTIVE_DISTRICT_REGION = "Central";

/**
 * The districts a seller may pick, and the districts the browse filters offer.
 */
export const DISTRICTS = DISTRICTS_BY_REGION[ACTIVE_DISTRICT_REGION];

export type District = (typeof DISTRICTS)[number];

/**
 * AREAS -> DISTRICT.
 *
 * Sub-counties, town councils, municipalities and towns -- the names agents
 * actually use. "Kasagati" is a town council in Wakiso; "Kasanda" is a
 * different district entirely. The form uses this to suggest the district
 * when a seller types the area, so nobody has to remember.
 */
export const AREA_TO_DISTRICT: Record<string, string> = {
  "amolatar": "Amolatar",
  "aputi": "Amolatar",
  "avocado": "Mbarara",
  "bamunanika": "Luweero",
  "beans": "Mbarara",
  "boda-boda business": "Lira",
  "bombo": "Luweero",
  "bookshop business": "Kole",
  "brick making": "Lira",
  "bubogo": "Kikuube",
  "budomero": "Kaliro",
  "bugaya": "Buvuma",
  "bulumba": "Kaliro",
  "bumanya": "Kaliro",
  "bumwoni - bumwoni, bukhabusi, and bupoto": "Namisindwa",
  "busamuzi": "Buvuma",
  "busiika": "Luweero",
  "bussi": "Wakiso",
  "busukumu": "Wakiso",
  "buvuma": "Buvuma",
  "buwambwa - buwambwa, bukokho, and soono": "Namisindwa",
  "buwooya": "Buvuma",
  "buyinda": "Kaliro",
  "bweema": "Buvuma",
  "cabbage": "Mbarara",
  "carpentry": "Lira",
  "cassava": "Kayunga",
  "comnstruction": "Kole",
  "construction": "Lira",
  "crop processing & marketing": "Lira",
  "embroidery": "Lira",
  "entebbe": "Wakiso",
  "farming": "Kole",
  "fishing": "Lira",
  "gadumire": "Kaliro",
  "gayaza": "Wakiso",
  "gombe": "Wakiso",
  "grain milling": "Lira",
  "igwanjura": "Kikuube",
  "irish potatoes": "Mbarara",
  "ivukula": "Namutumba",
  "kajjansi": "Wakiso",
  "kakiri": "Wakiso",
  "kakuuto": "Rakai",
  "kalagala": "Luweero",
  "kaliro": "Kaliro",
  "kalisizo": "Rakai",
  "kalule": "Luweero",
  "kapeeka": "Nakaseke",
  "kasagati": "Wakiso",
  "kasangati": "Wakiso",
  "kasangombe": "Nakaseke",
  "kasanje": "Wakiso",
  "kaseeta": "Kikuube",
  "kasokwe": "Kaliro",
  "katabi": "Wakiso",
  "kibaale": "Namutumba",
  "kigorobya sub-county - hanha and kyabisagazi": "Hoima",
  "kikamulo": "Nakaseke",
  "kiwenda": "Wakiso",
  "kimbugu": "Kikuube",
  "kinyogoga": "Nakaseke",
  "kira": "Wakiso",
  "kisinda": "Kaliro",
  "kyengera": "Wakiso",
  "leisure industry": "Lira",
  "logging": "Lira",
  "lubya": "Buvuma",
  "lwajje": "Buvuma",
  "lyabaana": "Buvuma",
  "magale - magale, bukiabi, and makhonge": "Namisindwa",
  "maize": "Kayunga",
  "makindye ssabagabo": "Wakiso",
  "mangoes": "Mbarara",
  "masuliita": "Wakiso",
  "masulita": "Wakiso",
  "matooke": "Kayunga",
  "mende": "Wakiso",
  "metal repairs & fabrication": "Lira",
  "millet": "Kayunga",
  "muntu sub-county:": "Amolatar",
  "mutukula": "Rakai",
  "nabweru": "Wakiso",
  "nabweyo": "Namutumba",
  "nairambi": "Buvuma",
  "nakaseke": "Nakaseke",
  "namasale": "Amolatar",
  "namayumba": "Wakiso",
  "namitsa - namitsa, bupoto, and bukhaweka": "Namisindwa",
  "namugongo": "Kaliro",
  "namwiwa": "Kaliro",
  "nangabo": "Wakiso",
  "nangonde": "Namutumba",
  "nansana": "Wakiso",
  "ndejje": "Luweero",
  "ngoma": "Nakaseke",
  "nkondo": "Kikuube",
  "nsangi": "Wakiso",
  "papaya": "Mbarara",
  "passion fruit": "Kayunga",
  "passionfruit": "Mbarara",
  "pharmaceutical sales": "Lira",
  "pineapples": "Kayunga",
  "pottery": "Lira",
  "printing services": "Kole",
  "roof tile making": "Lira",
  "semuto": "Nakaseke",
  "ssisa": "Wakiso",
  "sweet bananas": "Mbarara",
  "sweet potatoes": "Mbarara",
  "tomatoes": "Mbarara",
  "vanilla": "Kayunga",
  "wakiso": "Wakiso",
  "wakyaato": "Nakaseke",
  "watermelon": "Kayunga",
  "wholesale and retail sales": "Lira",
  "wobulenzi": "Luweero",
  "ziroobwe": "Luweero",
};

/**
 * The district an area belongs to, or null.
 *
 * The text an agent types is rarely exactly the official name -- "Gayaza
 * Road", "Kasagati town", "Kiwenda" -- so the lookup matches the
 * longest known area name inside the text, not the whole string.
 */
export function districtForArea(text: string): string | null {
  const haystack = text.toLowerCase();
  if (haystack.trim().length < 3) return null;
  let best: { area: string; district: string } | null = null;
  for (const [area, district] of Object.entries(AREA_TO_DISTRICT)) {
    if (!haystack.includes(area)) continue;
    if (!best || area.length > best.area.length) best = { area, district };
  }
  return best?.district ?? null;
}
