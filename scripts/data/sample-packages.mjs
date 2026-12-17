// Illustrative sample package content for the catalogue (scripts/update-catalogue.mjs). Everything here
// is provisional demonstration content until the client confirms it: no departures, availability,
// safety guarantees or reviews. Day counts follow each listing's duration.

/* Per listing: duration (destinations), highlights and days as [title, details]. */
export const SAMPLE_PACKAGES = {
  // Treks
  "chopta-tungnath-trek": {
    highlights: ["Tungnath, the highest Shiva temple in the world", "Sunrise views from Chandrashila summit", "Rhododendron and oak forest trail", "Camp stay in the Chopta meadows"],
    days: [
      ["Rishikesh to Chopta", "A scenic mountain drive along the Alaknanda river through Rudraprayag, ending in the meadows of Chopta."],
      ["Chopta to Tungnath and Chandrashila", "An early start on the stone trail to Tungnath temple, then the climb to Chandrashila summit for views of the Garhwal peaks before returning to Chopta."],
      ["Chopta to Rishikesh", "Breakfast in the meadows and a return drive to Rishikesh by evening."],
    ],
  },
  "nag-tibba-trek": {
    highlights: ["Highest point of the Mussoorie range", "Easy weekend escape from Dehradun", "Oak forest trail and open campsite", "Views of the Bandarpoonch range"],
    days: [
      ["Dehradun to Nag Tibba campsite", "Drive past Mussoorie to Pantwari village and trek through oak forest to the campsite below the summit."],
      ["Summit and return to Dehradun", "Climb to Nag Tibba for wide Himalayan views, descend to Pantwari and drive back to Dehradun."],
    ],
  },
  "khaliya-top": {
    highlights: ["Close views of the Panchachuli peaks", "High alpine meadows above Munsiyari", "Quiet Kumaon trail away from the crowds", "Village culture of the Johar valley"],
    days: [
      ["Kathgodam to Munsiyari", "A long, scenic drive through the Kumaon hills to Munsiyari, facing the Panchachuli peaks."],
      ["Munsiyari to Khaliya Top and back", "Trek through rhododendron forest to the open meadows of Khaliya Top for wide mountain views, then return to Munsiyari."],
      ["Munsiyari to Kathgodam", "Return drive through the hills to Kathgodam."],
    ],
  },
  "kuari-pass-trek": {
    highlights: ["Views of Nanda Devi, Dronagiri and Kamet", "Part of the historic Curzon Trail", "Oak and rhododendron forest trails", "Meadow campsites at Tali"],
    days: [
      ["Rishikesh to Joshimath", "Drive along the Alaknanda through Devprayag and Rudraprayag to Joshimath."],
      ["Joshimath to Gulling", "A short drive to the trailhead and a gentle walk through village fields and forest to the Gulling campsite."],
      ["Gulling to Tali", "Climb through oak and rhododendron forest to the meadows of Tali, with the first wide views of the range."],
      ["Tali to Kuari Pass and back", "Summit day to the pass for close views of the high Garhwal peaks, then return to camp."],
      ["Tali to Joshimath", "Descend through the forest to the road head and drive to Joshimath."],
      ["Joshimath to Rishikesh", "Return drive to Rishikesh by evening."],
    ],
  },
  "kedarkantha-trek": {
    highlights: ["Sunrise from the Kedarkantha summit", "Snow trails in the winter months", "Juda ka Talab forest lake", "Pine forest campsites"],
    days: [
      ["Dehradun to Sankri", "A scenic drive via Mussoorie and Purola to Sankri, the base village of the trek."],
      ["Sankri to Juda ka Talab", "Trek through pine forest to a small lake ringed by tall trees, the first campsite."],
      ["Juda ka Talab to Kedarkantha base", "A short climb to the open base camp with views of the summit ridge."],
      ["Summit day and descent to Hargaon", "An early climb to the summit for sunrise, then descend to the Hargaon campsite."],
      ["Hargaon to Sankri and Dehradun", "Walk down to Sankri and drive back to Dehradun."],
    ],
  },
  "brahmatal-trek": {
    highlights: ["Frozen alpine lakes in winter", "Views of Mount Trishul and Nanda Ghunti", "Ridge walk above the clouds", "Forest campsite at Bekaltal"],
    days: [
      ["Kathgodam to Lohajung", "A long drive through Kumaon to the village of Lohajung."],
      ["Lohajung to Bekaltal", "Trek through oak and rhododendron forest to the quiet lake of Bekaltal."],
      ["Bekaltal to Brahmatal", "Climb along the ridge with mountain views to the campsite near Brahmatal lake."],
      ["Jhandi Top and Brahmatal lake", "Climb to Jhandi Top for wide views, visit the lake and return to camp."],
      ["Brahmatal to Lohajung", "Descend through the forest back to Lohajung."],
      ["Lohajung to Kathgodam", "Return drive to Kathgodam."],
    ],
  },
  "gulabi-kantha-trek": {
    highlights: ["Uncrowded meadow trail", "Views of Bandarpoonch and the Gangotri peaks", "Village stay at Agoda", "Snow covered meadows in winter"],
    days: [
      ["Dehradun to Agoda", "Drive to Uttarkashi and on to the road head, then a short walk to Agoda village."],
      ["Agoda to Shikaru", "Climb through oak and rhododendron forest to the clearing at Shikaru."],
      ["Shikaru to Gulabi Kantha and back", "Summit day across wide meadows to the Gulabi Kantha ridge for views of the Gangotri peaks."],
      ["Shikaru to Agoda", "Descend through the forest to Agoda village."],
      ["Agoda to Dehradun", "Walk to the road head and drive back to Dehradun."],
    ],
  },
  "har-ki-doon": {
    highlights: ["Valley below the Swargarohini peaks", "Old wooden villages of Osla and Seema", "Trail along the Supin river", "Pine and birch forests"],
    days: [
      ["Dehradun to Sankri", "Drive via Mussoorie and Purola to Sankri village."],
      ["Sankri to Pauni Garaat", "Drive to Taluka and trek along the Supin river to the Pauni Garaat campsite."],
      ["Pauni Garaat to Har Ki Dun", "Walk past the old village of Osla and climb into the wide valley below Swargarohini."],
      ["Har Ki Dun to Pauni Garaat", "A morning in the valley, then trek back along the river."],
      ["Pauni Garaat to Sankri and Dehradun", "Return to Taluka and drive back to Dehradun."],
    ],
  },
  "valley-of-flowers-trek": {
    highlights: ["UNESCO listed valley of alpine flowers", "Visit to Hemkund Sahib lake", "Pushpawati river trail", "Best in the monsoon flowering season"],
    days: [
      ["Rishikesh to Joshimath", "Drive along the Alaknanda through Devprayag and Rudraprayag to Joshimath."],
      ["Joshimath to Ghangaria", "Drive to Govindghat and trek along the Pushpawati river to Ghangaria."],
      ["Valley of Flowers", "A full day in the valley among alpine flowers, streams and glaciers."],
      ["Hemkund Sahib", "Climb to the high lake and gurudwara of Hemkund Sahib and return to Ghangaria."],
      ["Ghangaria to Joshimath", "Trek down to Govindghat and drive to Joshimath."],
      ["Joshimath to Rishikesh", "Return drive to Rishikesh by evening."],
    ],
  },
  "kareri-lake": {
    highlights: ["Clear glacial lake in the Dhauladhar range", "Trail along a mountain stream", "Gaddi shepherd villages", "Short drive from Dharamshala"],
    days: [
      ["Dharamshala to Kareri village", "Drive to the road head and trek along the stream to Kareri village."],
      ["Kareri village to Kareri Lake", "Climb through oak forest to the glacial lake and camp nearby."],
      ["Kareri Lake to Dharamshala", "A morning by the lake, then descend to the road head and drive to Dharamshala."],
    ],
  },
  "hampta-pass": {
    highlights: ["Crossover from green Kullu to desert Lahaul", "High pass with glacier views", "Riverside meadow campsites", "Chandratal lake when the road is open"],
    days: [
      ["Manali to Chika", "Drive to Jobra and walk through forest to the riverside camp at Chika."],
      ["Chika to Balu ka Ghera", "Follow the river through wide meadows to the camp below the pass."],
      ["Balu ka Ghera to Shea Goru via Hampta Pass", "Cross the pass and descend into the stark landscape of Lahaul."],
      ["Shea Goru to Chatru", "Walk down to Chatru, with a visit to Chandratal lake when conditions allow."],
      ["Chatru to Manali", "Drive back to Manali through the Atal Tunnel."],
    ],
  },
  "beas-kund": {
    highlights: ["Glacial source of the Beas river", "Views of Hanuman Tibba and the Seven Sisters", "Meadow camps above Solang", "Short trek from Manali"],
    days: [
      ["Manali to Bakarthach", "Drive to Solang and trek through meadows to the Bakarthach campsite."],
      ["Bakarthach to Beas Kund and back", "Walk across the moraine to the glacial lake at the source of the Beas, then return to camp."],
      ["Day around Bakarthach", "A relaxed day for short walks around the meadows and mountain views."],
      ["Bakarthach to Manali", "Descend to Solang and drive back to Manali."],
    ],
  },

  // Domestic destinations
  "spiti-valley": {
    duration: "7 days, 6 nights",
    highlights: ["Key and Dhankar monasteries", "Langza, Hikkim and Komic villages", "Chandratal lake", "Drive over Kunzum Pass"],
    days: [
      ["Arrival in Manali", "Arrive in Manali and rest to adjust to the mountains."],
      ["Manali to Kaza", "Cross the Atal Tunnel and Kunzum Pass into the cold desert of Spiti."],
      ["Key Monastery and Kibber", "Visit the hilltop Key Monastery and the high village of Kibber."],
      ["Langza, Hikkim and Komic", "Explore the fossil village of Langza, the high post office at Hikkim and the village of Komic."],
      ["Dhankar and Tabo", "Visit the cliff top Dhankar Monastery and the ancient monastery at Tabo."],
      ["Kaza to Chandratal", "Drive to the crescent shaped lake of Chandratal and stay nearby."],
      ["Chandratal to Manali", "Return over Kunzum Pass and the Atal Tunnel to Manali."],
    ],
  },
  "leh-ladakh": {
    duration: "6 days, 5 nights",
    highlights: ["Pangong Lake", "Drive over Khardung La", "Nubra Valley sand dunes and Diskit Monastery", "Thiksey and Hemis monasteries"],
    days: [
      ["Arrival in Leh", "Rest to adjust to the altitude, with an easy evening walk in Leh market."],
      ["Leh sightseeing", "Visit Shanti Stupa, Leh Palace and the monasteries of Thiksey and Hemis."],
      ["Leh to Nubra Valley", "Cross Khardung La to the sand dunes of Hunder and Diskit Monastery."],
      ["Nubra to Pangong Lake", "Drive along the Shyok river to the blue waters of Pangong Lake."],
      ["Pangong to Leh", "Return to Leh over Chang La."],
      ["Departure from Leh", "Transfer to Leh airport for your onward journey."],
    ],
  },
  srinagar: {
    duration: "4 days, 3 nights",
    highlights: ["Houseboat stay on Dal Lake", "Shikara ride at sunset", "Mughal gardens of Nishat and Shalimar", "Day trip to Sonamarg"],
    days: [
      ["Arrival and houseboat stay", "Check into a houseboat on Dal Lake and enjoy an evening shikara ride."],
      ["Mughal gardens and old city", "Visit Nishat, Shalimar and Chashme Shahi gardens and the old city markets."],
      ["Day trip to Sonamarg", "Drive along the Sindh river to the meadows and glaciers of Sonamarg."],
      ["Departure", "Transfer to Srinagar airport."],
    ],
  },
  kashmir: {
    duration: "6 days, 5 nights",
    highlights: ["Gondola ride in Gulmarg", "Pahalgam and Betaab Valley", "Houseboat stay on Dal Lake", "Saffron fields of Pampore"],
    days: [
      ["Arrival in Srinagar", "Check into a houseboat on Dal Lake and take an evening shikara ride."],
      ["Srinagar to Gulmarg", "Drive to Gulmarg and ride the gondola for wide mountain views."],
      ["Gulmarg to Pahalgam", "Drive past the saffron fields of Pampore to Pahalgam on the Lidder river."],
      ["Pahalgam valleys", "Explore Betaab Valley, Aru Valley and Chandanwari."],
      ["Pahalgam to Srinagar", "Return to Srinagar and visit the Mughal gardens."],
      ["Departure", "Transfer to Srinagar airport."],
    ],
  },
  goa: {
    duration: "4 days, 3 nights",
    highlights: ["Beaches of North and South Goa", "Churches of Old Goa", "Fort Aguada and Chapora Fort", "Goan food and coastal villages"],
    days: [
      ["Arrival in North Goa", "Check in and spend the evening at Calangute or Baga beach."],
      ["North Goa forts and beaches", "Visit Fort Aguada, Chapora Fort and the beach at Anjuna."],
      ["Old Goa and South Goa", "See the churches of Old Goa and relax on the quieter beaches of the south."],
      ["Departure", "Transfer to the airport or railway station."],
    ],
  },
  udaipur: {
    duration: "3 days, 2 nights",
    highlights: ["Boat ride on Lake Pichola", "City Palace", "Saheliyon ki Bari garden", "Old city lanes and handicrafts"],
    days: [
      ["Arrival and Lake Pichola", "Check in and take an evening boat ride on Lake Pichola."],
      ["City Palace and old city", "Visit the City Palace, Jagdish Temple and Saheliyon ki Bari, with an evening folk show at Bagore ki Haveli."],
      ["Departure", "Transfer to the airport or railway station."],
    ],
  },
  jodhpur: {
    duration: "3 days, 2 nights",
    highlights: ["Mehrangarh Fort", "Blue lanes of the old city", "Jaswant Thada", "Clock Tower market"],
    days: [
      ["Arrival and old city", "Check in and walk the blue lanes and the Clock Tower market."],
      ["Mehrangarh and Jaswant Thada", "Visit Mehrangarh Fort, Jaswant Thada and Umaid Bhawan Palace."],
      ["Departure", "Transfer to the airport or railway station."],
    ],
  },
  "jibhi-and-tirthan": {
    duration: "4 days, 3 nights",
    highlights: ["Riverside wooden homestays", "Jalori Pass and Serolsar Lake", "Tirthan river walks", "Edge of the Great Himalayan National Park"],
    days: [
      ["Arrival in Jibhi", "Check into a riverside homestay and walk to the Jibhi waterfall."],
      ["Jalori Pass and Serolsar Lake", "Drive to Jalori Pass and walk through forest to Serolsar Lake."],
      ["Tirthan Valley", "Spend the day on riverside walks near the Great Himalayan National Park."],
      ["Departure", "Drive back towards Aut or Bhuntar for your onward journey."],
    ],
  },
  sikkim: {
    duration: "6 days, 5 nights",
    highlights: ["Tsomgo Lake", "Yumthang Valley", "Rumtek Monastery", "Views of Kanchenjunga"],
    days: [
      ["Arrival in Gangtok", "Transfer from Bagdogra or New Jalpaiguri to Gangtok."],
      ["Tsomgo Lake", "Day trip to the high altitude Tsomgo Lake and Baba Mandir."],
      ["Gangtok to Lachung", "Drive north past waterfalls and river valleys to Lachung."],
      ["Yumthang Valley", "Visit the Yumthang Valley and return to Lachung."],
      ["Lachung to Gangtok", "Return to Gangtok with a stop at Rumtek Monastery."],
      ["Departure", "Transfer to Bagdogra or New Jalpaiguri."],
    ],
  },
  meghalaya: {
    duration: "6 days, 5 nights",
    highlights: ["Living root bridges", "Nohkalikai waterfall", "Clear waters of the Umngot river at Dawki", "Mawlynnong village"],
    days: [
      ["Arrival in Shillong", "Transfer from Guwahati to Shillong with a stop at Umiam Lake."],
      ["Shillong to Cherrapunji", "Visit Nohkalikai waterfall and the Mawsmai caves."],
      ["Living root bridge walk", "Walk down to the double decker living root bridge at Nongriat."],
      ["Mawlynnong and Dawki", "Visit Mawlynnong village and take a boat ride on the Umngot river."],
      ["Back to Shillong", "Return to Shillong and explore the town."],
      ["Departure", "Transfer to Guwahati."],
    ],
  },
  "darma-valley": {
    duration: "7 days, 6 nights",
    highlights: ["Walk towards Panchachuli base camp", "Traditional villages of the Darma valley", "Remote and uncrowded landscapes", "Drive along the Kali river"],
    days: [
      ["Kathgodam to Pithoragarh", "Drive through the Kumaon hills to Pithoragarh."],
      ["Pithoragarh to Dharchula", "Drive along the Kali river to Dharchula."],
      ["Dharchula to Dugtu", "Drive into the Darma valley to the village of Dugtu."],
      ["Panchachuli base camp walk", "Walk towards the Panchachuli base camp for close mountain views."],
      ["Dugtu and Dantu villages", "Explore the traditional villages of the valley."],
      ["Dugtu to Dharchula", "Return drive to Dharchula."],
      ["Dharchula to Kathgodam", "Drive back to Kathgodam."],
    ],
  },
  "niti-valley": {
    duration: "6 days, 5 nights",
    highlights: ["Old Bhotia villages", "Timmersain Mahadev cave", "Dhauliganga river gorge", "Remote valley near the Tibet border"],
    days: [
      ["Rishikesh to Joshimath", "Drive along the Alaknanda to Joshimath."],
      ["Joshimath to Niti", "Drive up the Dhauliganga gorge past Malari to Niti village."],
      ["Niti and Gamshali", "Explore the old stone villages of Niti and Gamshali."],
      ["Timmersain Mahadev", "Walk to the Timmersain cave temple, known for its natural ice formation in season."],
      ["Niti to Joshimath", "Return drive to Joshimath."],
      ["Joshimath to Rishikesh", "Drive back to Rishikesh."],
    ],
  },

  // International destinations
  bali: {
    duration: "6 days, 5 nights",
    highlights: ["Ubud rice terraces", "Sunset at Uluwatu temple", "Nusa Penida island", "Balinese temples and culture"],
    days: [
      ["Arrival in Bali", "Transfer to your hotel in Kuta or Seminyak and relax."],
      ["Ubud", "Visit the Tegallalang rice terraces, the Monkey Forest and Ubud market."],
      ["Kintamani", "Views of Mount Batur and a visit to the Tirta Empul water temple."],
      ["Nusa Penida", "A day trip by boat to the cliffs and beaches of Nusa Penida."],
      ["Uluwatu", "Visit Uluwatu temple at sunset with a traditional Kecak dance."],
      ["Departure", "Transfer to the airport."],
    ],
  },
  vietnam: {
    duration: "7 days, 6 nights",
    highlights: ["Ha Long Bay cruise", "Hoi An ancient town", "Hanoi Old Quarter", "Cu Chi tunnels near Ho Chi Minh City"],
    days: [
      ["Arrival in Hanoi", "Transfer to your hotel and take an evening walk around Hoan Kiem Lake."],
      ["Hanoi", "Explore the Old Quarter, the Temple of Literature and local street food."],
      ["Ha Long Bay", "A day cruise among the limestone islands of Ha Long Bay."],
      ["Hanoi to Hoi An", "Fly to Da Nang and continue to the lantern lit ancient town of Hoi An."],
      ["Hoi An and Da Nang", "A relaxed day in Hoi An with time on the beach at Da Nang."],
      ["Ho Chi Minh City", "Fly south and explore the markets and landmarks of Ho Chi Minh City."],
      ["Cu Chi tunnels and departure", "Visit the Cu Chi tunnels before your onward flight."],
    ],
  },
  malaysia: {
    duration: "5 days, 4 nights",
    highlights: ["Petronas Twin Towers", "Batu Caves", "Genting Highlands", "Malacca old town"],
    days: [
      ["Arrival in Kuala Lumpur", "Transfer to your hotel and an evening view of the Petronas Twin Towers."],
      ["Kuala Lumpur city tour", "Visit Batu Caves, Merdeka Square and the city markets."],
      ["Genting Highlands", "A day trip by cable car to the cool hills of Genting."],
      ["Malacca", "A day trip to the heritage town of Malacca."],
      ["Departure", "Transfer to the airport."],
    ],
  },
  nepal: {
    duration: "6 days, 5 nights",
    highlights: ["Sunrise over the Annapurna range from Sarangkot", "Phewa Lake in Pokhara", "Temples and stupas of Kathmandu", "Durbar Squares"],
    days: [
      ["Arrival in Kathmandu", "Transfer to your hotel and visit Thamel in the evening."],
      ["Kathmandu heritage", "Visit Pashupatinath, Boudhanath, Swayambhunath and Kathmandu Durbar Square."],
      ["Kathmandu to Pokhara", "Drive or fly to the lakeside town of Pokhara."],
      ["Pokhara", "Sunrise from Sarangkot and a boat ride on Phewa Lake."],
      ["Pokhara to Kathmandu", "Return to Kathmandu with a visit to Bhaktapur if time allows."],
      ["Departure", "Transfer to the airport."],
    ],
  },
  maldives: {
    duration: "4 days, 3 nights",
    highlights: ["Overwater villa stay", "Snorkelling over coral reefs", "Sunset cruise", "White sand beaches"],
    days: [
      ["Arrival", "Transfer by speedboat to your island resort."],
      ["Lagoon and reef", "Snorkelling and time to relax in the lagoon."],
      ["Sandbank and sunset cruise", "Visit a sandbank and enjoy a sunset cruise."],
      ["Departure", "Transfer back to Male for your flight."],
    ],
  },

  // Pilgrimage
  "char-dham": {
    duration: "10 days, 9 nights",
    highlights: ["Darshan at Yamunotri, Gangotri, Kedarnath and Badrinath", "Ganga aarti in Haridwar", "Mana village near Badrinath", "Himalayan river valleys"],
    days: [
      ["Haridwar to Barkot", "Drive via Mussoorie to Barkot."],
      ["Yamunotri", "Walk from Janki Chatti to Yamunotri temple and return to Barkot."],
      ["Barkot to Uttarkashi", "Drive to Uttarkashi and visit the Vishwanath temple."],
      ["Gangotri", "Day trip to Gangotri temple on the Bhagirathi river."],
      ["Uttarkashi to Guptkashi", "A long scenic drive to Guptkashi."],
      ["Kedarnath", "Walk from Gaurikund to Kedarnath temple."],
      ["Kedarnath to Guptkashi", "Morning darshan and return to Guptkashi."],
      ["Guptkashi to Badrinath", "Drive via Joshimath to Badrinath."],
      ["Badrinath and Mana to Rudraprayag", "Morning darshan, visit Mana village and drive to Rudraprayag."],
      ["Rudraprayag to Haridwar", "Return drive to Haridwar via Devprayag."],
    ],
  },
  "do-dham": {
    duration: "6 days, 5 nights",
    highlights: ["Darshan at Kedarnath", "Darshan at Badrinath", "Mana village", "Devprayag river confluence"],
    days: [
      ["Haridwar to Guptkashi", "Drive along the Alaknanda and Mandakini rivers to Guptkashi."],
      ["Kedarnath", "Walk from Gaurikund to Kedarnath temple."],
      ["Kedarnath to Guptkashi", "Morning darshan and return to Guptkashi."],
      ["Guptkashi to Badrinath", "Drive via Joshimath to Badrinath."],
      ["Badrinath and Mana to Rudraprayag", "Morning darshan, visit Mana village and drive to Rudraprayag."],
      ["Rudraprayag to Haridwar", "Return drive to Haridwar via Devprayag."],
    ],
  },
  "adi-kailash": {
    duration: "8 days, 7 nights",
    highlights: ["Darshan of Adi Kailash", "Parvati Kund", "View of Om Parvat", "Villages of the Vyas valley"],
    days: [
      ["Kathgodam to Pithoragarh", "Drive through the Kumaon hills to Pithoragarh."],
      ["Pithoragarh to Dharchula", "Drive along the Kali river to Dharchula and complete permit formalities."],
      ["Dharchula to Gunji", "Drive into the Vyas valley to Gunji."],
      ["Om Parvat view", "Day trip towards Nabhidhang for views of Om Parvat."],
      ["Adi Kailash and Parvati Kund", "Day trip to Jolingkong for darshan of Adi Kailash and Parvati Kund."],
      ["Gunji to Dharchula", "Return drive to Dharchula."],
      ["Dharchula to Pithoragarh", "Drive back to Pithoragarh."],
      ["Pithoragarh to Kathgodam", "Return drive to Kathgodam."],
    ],
  },
};

/* Sample inclusions and exclusions by listing type. */
export const SAMPLE_INCLUSIONS = {
  trek: {
    inclusions: ["Guesthouse and tent stays on twin sharing", "Vegetarian meals during the trek", "Trek leader and local support team", "Camping and kitchen equipment", "Forest and entry permits"],
    exclusions: ["Travel to and from the base town", "Personal trekking gear", "Porter for personal bags", "Travel insurance", "Anything not listed as included"],
  },
  Domestic: {
    inclusions: ["Hotel or homestay stays on twin sharing", "Daily breakfast and dinner", "Private vehicle for sightseeing as per the itinerary", "Local trip coordinator support"],
    exclusions: ["Flights or train tickets", "Entry tickets and activity fees", "Lunch and personal expenses", "Travel insurance"],
  },
  International: {
    inclusions: ["Hotel stays on twin sharing", "Daily breakfast", "Airport transfers", "Sightseeing as per the itinerary"],
    exclusions: ["International flights", "Visa fees", "Travel insurance", "Lunch, dinner and personal expenses"],
  },
  Pilgrimage: {
    inclusions: ["Hotel stays on twin sharing", "Daily breakfast and dinner", "Private vehicle for road transfers", "Trip coordinator support"],
    exclusions: ["Helicopter, pony or palki charges", "Temple offerings and special puja fees", "Travel insurance", "Personal expenses"],
  },
};

/* Sample FAQs by listing type; {name} is replaced with the listing name. */
const ITINERARY_FAQ = {
  question: "Is this itinerary final?",
  answer: "No. This is a sample itinerary for illustration. The final plan, dates and price are confirmed by the Tripophile team when you enquire.",
};
const CUSTOM_FAQ = { question: "Can the plan be customised?", answer: "Yes. Days, stays and activities can be adjusted to your dates, group size and budget." };
const SEASON_FAQ = {
  question: "What is the best time to visit {name}?",
  answer: "It depends on the experience you want and on seasonal conditions. Our team will suggest suitable months when you enquire.",
};
export const SAMPLE_FAQS = {
  trek: [
    ITINERARY_FAQ,
    {
      question: "How fit do I need to be for {name}?",
      answer: "You should be comfortable walking for several hours a day on mountain trails. Discuss your experience and fitness with our team before you book.",
    },
    { question: "When can I do {name}?", answer: "Seasons depend on weather and trail conditions. Ask our team for the recommended months and current conditions for this trek." },
  ],
  Domestic: [ITINERARY_FAQ, CUSTOM_FAQ, SEASON_FAQ],
  International: [
    ITINERARY_FAQ,
    CUSTOM_FAQ,
    { question: "Do I need a visa for {name}?", answer: "Visa rules depend on your passport and can change. Check the current requirements with the official authorities before you travel." },
  ],
  Pilgrimage: [
    ITINERARY_FAQ,
    { question: "Are registrations or permits needed?", answer: "Some pilgrimage routes need registration or permits. Our team will share the current requirements when you enquire." },
    SEASON_FAQ,
  ],
};

/** Package overview (introduction rich text), the same for every listing type. */
export const sampleOverview = (name, duration) =>
  `<p>This sample plan for ${name} runs over ${duration} and is a starting point for your trip. Each day is outlined below with the main sights and stays, and the plan can be adjusted to your dates, group size and pace.</p>` +
  "<p>The itinerary, inclusions and indicative price are provisional and will be confirmed by the Tripophile team when you enquire.</p>";
