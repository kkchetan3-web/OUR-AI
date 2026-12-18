// The garden's flower database — 60 species with English and Konkani names, botany and
// where each one is found. Every clickable flower in the scene resolves to an entry here
// (3D species, photo sprites and pond lotuses alike), so the detail card always speaks
// both languages.
//
// Konkani names follow Goan usage as recorded by Konkani teaching and flora sites
// (konkanilearn.com, flowersnames.info, konkani.net, whatiscalled.com); where sources
// vary, the form most common in Goa is given.
//
//   name   – English name shown on the card
//   kn     – Konkani name in Devanagari
//   knLat  – Konkani name, latin transliteration
//   latin  – botanical name (italic on the card)
//   regions– where the flower is found — Goa first, then the wider range
//   note   – one line of culture or botany
export const FLOWER_DB = {
  /* ---------------------------------------------------------------- meadow staples */
  poppy: {
    name: 'Corn poppy', kn: 'अफूचो फुल', knLat: 'Aphūcho phul', latin: 'Papaver rhoeas',
    regions: 'Laterite hills and field edges of Goa through the monsoon; wild across India and Europe.',
    note: 'The Goan name means "flower of opium" — its scarlet petals last barely a day.',
  },
  rose: {
    name: 'Garden rose', kn: 'गुलाब', knLat: 'Gulāb', latin: 'Rosa × centifolia',
    regions: 'Houseyards and flower markets from Panjim to Margao; cultivated on every continent.',
    note: 'Sunday markets sell loose roses by the handful — a Goan altar and wedding staple.',
  },
  lavender: {
    name: 'Lavender', kn: 'लॅवेंडर', knLat: 'Lævendar', latin: 'Lavandula angustifolia',
    regions: 'Cool garden beds on Goa\'s plateau margins; grown across Europe and India\'s hill country.',
    note: 'Its calming scent carries in soaps, oils and sachets.',
  },
  daisy: {
    name: 'Oxeye daisy', kn: 'डेसी', knLat: 'Dēsī', latin: 'Leucanthemum vulgare',
    regions: 'Meadow edges of Goa\'s plateau country; native to Europe, naturalised across the tropics.',
    note: 'A white ray of petals around a golden eye — the classic daisy.',
  },
  cosmos: {
    name: 'Cosmos', kn: 'कॉस्मोस', knLat: 'Kosmos', latin: 'Cosmos bipinnatus',
    regions: 'Roadsides and garden borders across Goa; native to Mexico, at home in every Indian garden.',
    note: 'Pink and white sprays that dance on the slightest breeze.',
  },
  cornflower: {
    name: 'Cornflower', kn: 'कॉर्नफ्लॉवर', knLat: 'Kōrnflāvar', latin: 'Centaurea cyanus',
    regions: 'Rare on field edges; a European cornfield weed now naturalised in Indian gardens.',
    note: 'One of nature\'s truest blues.',
  },
  tulip: {
    name: 'Tulip', kn: 'ट्यूलिप', knLat: 'Ṭyūlip', latin: 'Tulipa gesneriana',
    regions: 'Cool-season beds in Goa\'s hill gardens; native to Central Asia.',
    note: 'A storybook splash of red, yellow and pink — the classic symbol of spring.',
  },
  marigold: {
    name: 'Marigold', kn: 'रोझाम', knLat: 'Rozam', latin: 'Tagetes erecta',
    regions: 'Every Goan houseyard, temple and church step; grown across India.',
    note: 'Strung into garlands for weddings, feasts and the December fiestas — rozam of Goa.',
  },
  sunflower: {
    name: 'Sunflower', kn: 'सूर्यकांती', knLat: 'Sūryakānti', latin: 'Helianthus annuus',
    regions: 'Field edges in Bardez and Bicholim; native to the Americas, grown worldwide.',
    note: 'Heads track the sun by day — the name means "sun-face".',
  },
  iris: {
    name: 'Bearded iris', kn: 'आयरिस', knLat: 'Āyiris', latin: 'Iris germanica',
    regions: 'Rocky garden plots in Goa\'s cooler uplands; Mediterranean in origin.',
    note: 'Three drooping falls and three upright standards mark the iris.',
  },
  meadow: {
    name: 'Meadow wildflowers', kn: 'जंगली फुल', knLat: 'Jangli phul', latin: 'Mixed wildflowers',
    regions: 'Every monsoon verge from Canacona to Pernem; wild across Goa\'s fields and hills.',
    note: 'The meadow\'s confetti — a drift of little blooms too many to name.',
  },

  /* ------------------------------------------------------- the flowers you asked for */
  jasmine: {
    name: 'Royal jasmine', kn: 'जायो', knLat: 'Zāyo', latin: 'Jasminum grandiflorum',
    regions: 'North Goa villages and the Western Ghats foothills; grown across India, Arabia and the Mediterranean.',
    note: 'Locally zayio — sprays are gathered at dawn and strung into garlands.',
  },
  mogra: {
    name: 'Mogra (Arabian jasmine)', kn: 'मोगर', knLat: 'Mogar', latin: 'Jasminum sambac',
    regions: 'Houseyards all over Goa; native to the Indian subcontinent, loved across Asia.',
    note: 'Tight white buds that open after dark — the scent of every Goan courtyard.',
  },
  hibiscus: {
    name: 'Hibiscus (Shoe flower)', kn: 'दोशणी फूल', knLat: 'Doshni phul', latin: 'Hibiscus rosa-sinensis',
    regions: 'Garden hedges from Vasco to Vagator; pantropical and thoroughly at home in Goa.',
    note: 'Goans call it dosni phul — petals are rubbed into hair oil and offered at puja.',
  },
  dahlia: {
    name: 'Dahlia', kn: 'डालो', knLat: 'Dālo', latin: 'Dahlia pinnata',
    regions: 'Cool-season beds in Ponda and Sattari gardens; native to Mexico.',
    note: 'The December flower of Goa — dahlia shows light up village fronts during the fiesta.',
  },
  lotus: {
    name: 'Lotus', kn: 'कमल', knLat: 'Kamal', latin: 'Nelumbo nucifera',
    regions: 'Temple tanks and village ponds across Goa; sacred across the Indian subcontinent.',
    note: 'Kamal — the flower of purity; its leaves shrug off water and mud alike.',
  },
  waterlily: {
    name: 'Blue water lily', kn: 'नीलकमल', knLat: 'Nīlkamal', latin: 'Nymphaea nouchali',
    regions: 'Still water of Goa\'s ponds and paddy bunds; native to Asia.',
    note: 'Neelkamal opens with the dawn and folds itself away by the afternoon.',
  },

  /* ------------------------------------------------------------ fragrant favourites */
  tuberose: {
    name: 'Tuberose', kn: 'रातराणी', knLat: 'Rātrāṇī', latin: 'Polianthes tuberosa',
    regions: 'Cut-flower fields around Ponda and Benaulim; native to Mexico, grown across India.',
    note: 'Ratarani — the "night queen" — its heavy scent fills the whole house.',
  },
  frangipani: {
    name: 'Frangipani (Champa)', kn: 'चाफो', knLat: 'Chāfo', latin: 'Plumeria rubra',
    regions: 'Temple courtyards and old cemeteries across Goa; native to Central America.',
    note: 'Chafo blossoms are tucked behind the ear and floated in festival bowls.',
  },
  crapeJasmine: {
    name: 'Crape jasmine (Tagar)', kn: 'तगर', knLat: 'Tagar', latin: 'Tabernaemontana divaricata',
    regions: 'Hedges and shrine walls across Goa; native to the Indian subcontinent.',
    note: 'Pure-white pinwheel flowers that glow brightest at dusk.',
  },
  parijat: {
    name: 'Parijat (Night jasmine)', kn: 'पारिजात', knLat: 'Pārijāt', latin: 'Nyctanthes arbor-tristis',
    regions: 'Temple groves and old houseyards in North Goa; native to the Himalayan foothills.',
    note: 'Flowers fall at dawn and are gathered for the morning puja — the "tree of sorrow".',
  },
  starJasmine: {
    name: 'Star jasmine', kn: 'कुटज', knLat: 'Kuṭaj', latin: 'Trachelospermum jasminoides',
    regions: 'Walls and trellises across Goa; native to eastern and southern Asia.',
    note: 'Kutaj — pinwheels of white stars, honey-sweet as the evening comes on.',
  },
  gingerLily: {
    name: 'White ginger lily', kn: 'सुगंधी', knLat: 'Sugandhī', latin: 'Hedychium coronarium',
    regions: 'Shady streamsides of the Western Ghats; native to the Himalaya.',
    note: 'Sugandhi — the most fragrant monsoon flower of the Ghats.',
  },
  ketaki: {
    name: 'Screw pine', kn: 'केतकी', knLat: 'Kētakī', latin: 'Pandanus fascicularis',
    regions: 'Coastal groves and backwaters of Goa; native to the Indo-Pacific.',
    note: 'Ketki — fragrant cream spikes woven into Ganeshotsav garlands.',
  },
  bakul: {
    name: 'Bakul', kn: 'आउलम', knLat: 'Āulam', latin: 'Mimusops elengi',
    regions: 'Old temple precincts in Goa; native to the Indian subcontinent.',
    note: 'Tiny cream flowers that keep their fragrance even after drying.',
  },
  sweetViolet: {
    name: 'Sweet violet', kn: 'निलजी', knLat: 'Nilajī', latin: 'Viola odorata',
    regions: 'Shady beds in Goa\'s cooler hills; native to Europe and western Asia.',
    note: 'Nilaji — tiny purple faces with an unforgettable scent.',
  },

  /* ------------------------------------------------------------- colour in the hedge */
  oleander: {
    name: 'Oleander', kn: 'कन्हेर', knLat: 'Kānher', latin: 'Nerium oleander',
    regions: 'Road medians and field boundaries throughout Goa; Mediterranean in origin.',
    note: 'Pink and white sprays along every highway — beautiful, and poisonous.',
  },
  ixora: {
    name: 'Ixora (Pitkuli)', kn: 'पित्कुळी', knLat: 'Pītkuḷī', latin: 'Ixora coccinea',
    regions: 'Hedges in every Goan yard; native to southern India and Sri Lanka.',
    note: 'Round heads of tiny tubular flowers — the classic Goan hedge plant.',
  },
  crossandra: {
    name: 'Crossandra', kn: 'आबोळी', knLat: 'Ābolī', latin: 'Crossandra infundibuliformis',
    regions: 'Houseyard beds from Mapusa to Margao; native to southern India and Sri Lanka.',
    note: 'Aaboli — fans of apricot-orange petals, the flower of the Konkan coast.',
  },
  periwinkle: {
    name: 'Periwinkle', kn: 'सदाफुली', knLat: 'Sadāphulī', latin: 'Catharanthus roseus',
    regions: 'Every wall and wasteland in Goa; native to Madagascar, naturalised across the tropics.',
    note: 'Sadaphuli — "always flowering", white or pink, the whole year round.',
  },
  chrysanthemum: {
    name: 'Chrysanthemum', kn: 'शेवंती', knLat: 'Shevtī', latin: 'Chrysanthemum morifolium',
    regions: 'Winter beds in Goa\'s hill villages; cultivated in China for 2,500 years.',
    note: 'Shevanti blooms exactly when the Goa fiesta season arrives.',
  },
  globeAmaranth: {
    name: 'Globe amaranth', kn: 'गोंडो', knLat: 'Gondo', latin: 'Gomphrena globosa',
    regions: 'Village beds and roadside plots across Goa; native to Central and South America.',
    note: 'Gondo — papery little balls that hold their colour forever.',
  },
  balsam: {
    name: 'Balsam', kn: 'गुलफतिमा', knLat: 'Gulfatimā', latin: 'Impatiens balsamina',
    regions: 'Shady monsoon gardens across Goa; native to India and south-east Asia.',
    note: 'Touch a ripe seed pod and it springs open — hence the name Impatiens.',
  },
  hollyhock: {
    name: 'Hollyhock', kn: 'गुलखेर', knLat: 'Gulkhēr', latin: 'Alcea rosea',
    regions: 'Cool garden corners of Goa\'s uplands; native to western and central Asia.',
    note: 'Gulukher — tall spires of saucer flowers against a compound wall.',
  },
  poinsettia: {
    name: 'Poinsettia', kn: 'रक्तपूर्ण', knLat: 'Rakta pūrṇ', latin: 'Euphorbia pulcherrima',
    regions: 'Christmas fronts across Goa; native to Mexico.',
    note: 'Raktpurn — Goa\'s December star; the red "petals" are actually leaves.',
  },
  crownFlower: {
    name: 'Crown flower', kn: 'रुई', knLat: 'Ruī', latin: 'Calotropis gigantea',
    regions: 'Wastelands and coastal dunes across Goa; native to tropical Asia.',
    note: 'Ruichim phul — pale crowns whose silky fluff was once stuffed into pillows.',
  },

  /* ----------------------------------------------------------- shrubs and small trees */
  gulmohar: {
    name: 'Gulmohar', kn: 'गुलमोहर', knLat: 'Gulmohar', latin: 'Delonix regia',
    regions: 'Flaming along roadsides from Panjim to Margao; native to Madagascar.',
    note: 'The royal poinciana — June turns every road into a river of red.',
  },
  canna: {
    name: 'Canna lily', kn: 'देवखेलमो', knLat: 'Devkhelmo', latin: 'Canna indica',
    regions: 'Pond edges and garden corners across Goa; native to the tropical Americas.',
    note: 'Devkhelmo — the "divine play" — red and yellow plumes beside the water.',
  },
  coralTree: {
    name: 'Coral tree', kn: 'मंदार', knLat: 'Mandār', latin: 'Erythrina indica',
    regions: 'Old walls and field edges through Goa; native to India and south-east Asia.',
    note: 'Mandar — leafless red crowns in February, loved by the sunbirds.',
  },
  pangara: {
    name: 'Pangara', kn: 'पंगरा', knLat: 'Pangarā', latin: 'Erythrina variegata',
    regions: 'Coastal groves and riverbanks of Goa; native to tropical Asia.',
    note: 'The Goan coral tree — fire-red spikes that open before the new leaves.',
  },
  kadamba: {
    name: 'Kadamba', kn: 'कदंब', knLat: 'Kadamb', latin: 'Neolamarckia cadamba',
    regions: 'Rainforest edges of the Western Ghats; native to India and south-east Asia.',
    note: 'The monsoon flower of legend — Krishna\'s favourite grove.',
  },
  ashoka: {
    name: 'Ashoka tree', kn: 'अशोक', knLat: 'Aśok', latin: 'Saraca asoca',
    regions: 'Temple gardens and old estates in Goa; native to the Indian subcontinent.',
    note: 'Bunches of tangerine-and-yellow flowers that age to red on the same tree.',
  },
  bauhinia: {
    name: 'Bauhinia (Aapto)', kn: 'आप्तो', knLat: 'Āpto', latin: 'Bauhinia racemosa',
    regions: 'Dry deciduous forests of Goa\'s interior; native to the Indian subcontinent.',
    note: 'Aapto — white butterfly flowers that close into little boats by afternoon.',
  },
  nirgundi: {
    name: 'Nirgundi', kn: 'निर्गुंडी', knLat: 'Nirguṇḍī', latin: 'Vitex negundo',
    regions: 'Forest edges and riverbeds across Goa; native to India and the Mediterranean.',
    note: 'A medicinal shrub with whorls of small violet flowers.',
  },
  redHotCatTail: {
    name: 'Red-hot cat\'s tail', kn: 'मजराचो शेंपटीो', knLat: 'Mazrāchō Shēmptio', latin: 'Acalypha hispida',
    regions: 'Garden corners across Goa; native to Malaysia, naturalised in the tropics.',
    note: 'Drooping crimson tassels — a favourite in old Goan gardens.',
  },
  barleria: {
    name: 'Barleria (Gotala)', kn: 'गोटला', knLat: 'Goṭalā', latin: 'Barleria courtallica',
    regions: 'Seasonal nallahs of the Western Ghats — a wildflower of Goa\'s own hills.',
    note: 'A rare blue-violet that appears only when the monsoon streams run.',
  },

  /* ------------------------------------------------------- creepers, vines and ground */
  bougainvillea: {
    name: 'Bougainvillea', kn: 'पेत्रोळ', knLat: 'Petrol', latin: 'Bougainvillea spectabilis',
    regions: 'Walls, gates and fencing across Goa; native to South America.',
    note: 'Petrol — the paper bracts that hold Goa\'s colours on every compound wall.',
  },
  passionflower: {
    name: 'Passion flower', kn: 'कृष्णकमल', knLat: 'Kṛṣṇakamal', latin: 'Passiflora incarnata',
    regions: 'Climbs the fences of Goa\'s villages; native to the Americas.',
    note: 'Krishna\'s lotus — a corona of filaments like a tiny firework.',
  },
  gloriosa: {
    name: 'Gloriosa lily', kn: 'वागेचे बाचके', knLat: 'Vāgēche Bāchake', latin: 'Gloriosa superba',
    regions: 'Climbs hedges in North Goa; native to tropical Africa and Asia.',
    note: 'Flame-red petals with golden edges, leaping from the vine.',
  },
  cypressVine: {
    name: 'Cypress vine', kn: 'कमलाता', knLat: 'Kamalātā', latin: 'Ipomoea quamoclit',
    regions: 'Over walls and trees across Goa; native to the tropical Americas.',
    note: 'Kamalata — scarlet stars on thread-fine leaves.',
  },
  morningGlory: {
    name: 'Morning glory', kn: 'चित्रांगी', knLat: 'Chitrāṅgī', latin: 'Ipomoea nil',
    regions: 'Hedges and fallow fields across Goa; native to tropical Asia.',
    note: 'Chitrangi — blue trumpets that bloom with the first light.',
  },
  spiderLily: {
    name: 'Spider lily', kn: 'फुदचाफो', knLat: 'Fudchāfo', latin: 'Hymenocallis littoralis',
    regions: 'Coastal sands from Candolim to Colva; a pantropical shoreliner.',
    note: 'Fudchāfo — white spiders of petals near the sea.',
  },
  crinumLily: {
    name: 'Crinum lily', kn: 'नागदमणी', knLat: 'Nāgadamaṇī', latin: 'Crinum asiaticum',
    regions: 'Village ponds and temple tanks across Goa; native to tropical Asia.',
    note: 'Nagadamani — snow-white umbels rising from a bulb beside the water.',
  },
  pricklyPear: {
    name: 'Prickly pear', kn: 'नागफणी', knLat: 'Nāgphaṇī', latin: 'Opuntia ficus-indica',
    regions: 'Laterite hills and old walls of coastal Goa; native to the Americas.',
    note: 'Nagphani — the snake-coiled cactus; golden cups on flattened pads.',
  },
  touchMeNot: {
    name: 'Touch-me-not', kn: 'लोजेचें फूल', knLat: 'Lojēchē Phūl', latin: 'Mimosa pudica',
    regions: 'Wastelands and footpaths across Goa; native to South America.',
    note: 'Lojechem phul — the shy flower: its leaves fold the moment you touch them.',
  },
  fourOclock: {
    name: 'Four o\'clock', kn: 'आकाशबुमरी', knLat: 'Ākāśbumarī', latin: 'Mirabilis jalapa',
    regions: 'Old houseyards across Goa; native to the tropical Americas.',
    note: 'Aakashbumari opens late in the day — yellow, pink and striped on one plant.',
  },
  sunRose: {
    name: 'Sun rose', kn: 'रामुळो', knLat: 'Rāmulo', latin: 'Portulaca grandiflora',
    regions: 'Sunny walls and rockeries across Goa; native to South America.',
    note: 'Ramulo — low cushions of silk petals that open only in full sun.',
  },
  lantana: {
    name: 'Lantana', kn: 'कोंकणी फूल', knLat: 'Kōṅkṇī phūl', latin: 'Lantana camara',
    regions: 'Every wasteland and forest edge in Goa; native to the Americas, invasive here.',
    note: 'Named the Konkani flower — it carpets Goa\'s hills in orange and yellow.',
  },
  datura: {
    name: 'Datura', kn: 'दोतरो', knLat: 'Dotoro', latin: 'Datura metel',
    regions: 'Wastelands and roadside shrines across Goa; native to the Americas.',
    note: 'Dotoro — moon-white trumpets that open at night; every part is poisonous.',
  },
  tulsi: {
    name: 'Holy basil (Tulsi)', kn: 'तुळसी', knLat: 'Tūḷasī', latin: 'Ocimum tenuiflorum',
    regions: 'Every Goan home keeps a tulsi pot in the courtyard; native to the Indian subcontinent.',
    note: 'The sacred plant — its tiny violet spikes are offered fresh each morning.',
  },
}
