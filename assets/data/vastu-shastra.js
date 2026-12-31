/* PadmaBodh DishaBodh — structured Vastu guidance.
   Refine this object when the classical digest (Mayamata, Manasara,
   Samarangana Sutradhara, Vishvakarma Prakash, Brihat Samhita) arrives.
   contentStatus stays "provisional" until that digest is applied. */
window.VASTU_SHASTRA = {
  meta: {
    title: { en: "DishaBodh Vastu Tool", hi: "दिशाबोध वास्तु साधन" },
    version: "2.0",
    contentStatus: "provisional",
    pendingDigest: [
      "Mayamata",
      "Manasara",
      "Samarangana Sutradhara",
      "Vishvakarma Prakash",
      "Brihat Samhita"
    ],
    disclaimer: {
      en: "Traditional Vastu guidance for reflection and cultural interest. Schools differ. This is not a promise of any result, and not a substitute for architectural, structural, electrical or safety advice. Follow building codes, ventilation and safety rules.",
      hi: "यह पारंपरिक वास्तु मार्गदर्शन चिंतन और सांस्कृतिक समझ के लिए है। परंपराएँ भिन्न हैं। यह किसी फल का वचन नहीं, और न ही वास्तुशिल्प, संरचना, बिजली या सुरक्षा सलाह का विकल्प है। भवन नियम, हवा और सुरक्षा का पालन करें।"
    }
  },

  directions: [
    {
      code: "N", deg: 0, kind: "cardinal",
      name: { en: "North", hi: "उत्तर" },
      short: { en: "N", hi: "उ" },
      deity: { en: "Kubera", hi: "कुबेर" },
      graha: { en: "Mercury (Budha)", hi: "बुध" },
      element: { en: "Water (Jal)", hi: "जल" },
      colours: { en: "Blue, white, green", hi: "नीला, श्वेत, हरा" },
      essence: {
        en: "Openness, flow and opportunity. Keep this side bright and uncluttered.",
        hi: "खुलापन, प्रवाह और अवसर। इस ओर को उजला और व्यवस्थित रखें।"
      }
    },
    {
      code: "NE", deg: 45, kind: "corner",
      name: { en: "Northeast", hi: "ईशान" },
      short: { en: "NE", hi: "ईशा" },
      deity: { en: "Ishana (Shiva)", hi: "ईशान (शिव)" },
      graha: { en: "Jupiter (Guru)", hi: "गुरु" },
      element: { en: "Water (Jal)", hi: "जल" },
      colours: { en: "White, light yellow, light blue", hi: "श्वेत, हल्का पीला, हल्का नीला" },
      essence: {
        en: "The most sacred corner. Prayer, water and morning light belong here; keep it light and clean.",
        hi: "सबसे पवित्र कोण। पूजा, जल और प्रातः प्रकाश यहाँ उचित हैं; इसे हल्का और स्वच्छ रखें।"
      }
    },
    {
      code: "E", deg: 90, kind: "cardinal",
      name: { en: "East", hi: "पूर्व" },
      short: { en: "E", hi: "पू" },
      deity: { en: "Indra", hi: "इन्द्र" },
      graha: { en: "Sun (Surya)", hi: "सूर्य" },
      element: { en: "Air / rising sun", hi: "वायु / उगता सूर्य" },
      colours: { en: "Yellow, orange, green", hi: "पीला, नारंगी, हरा" },
      essence: {
        en: "Sunrise, health and new beginnings. Favour windows, study and a welcoming entrance.",
        hi: "सूर्योदय, स्वास्थ्य और नई शुरुआत। खिड़कियाँ, अध्ययन और स्वागत योग्य प्रवेश यहाँ अनुकूल हैं।"
      }
    },
    {
      code: "SE", deg: 135, kind: "corner",
      name: { en: "Southeast", hi: "आग्नेय" },
      short: { en: "SE", hi: "आग्ने" },
      deity: { en: "Agni", hi: "अग्नि" },
      graha: { en: "Venus (Shukra)", hi: "शुक्र" },
      element: { en: "Fire (Agni)", hi: "अग्नि" },
      colours: { en: "Yellow, orange, red", hi: "पीला, नारंगी, लाल" },
      essence: {
        en: "The fire corner. Kitchen, hearth and electrical equipment sit naturally here.",
        hi: "अग्नि कोण। रसोई, चूल्हा और विद्युत उपकरण यहाँ स्वाभाविक हैं।"
      }
    },
    {
      code: "S", deg: 180, kind: "cardinal",
      name: { en: "South", hi: "दक्षिण" },
      short: { en: "S", hi: "द" },
      deity: { en: "Yama", hi: "यम" },
      graha: { en: "Mars (Mangal)", hi: "मंगल" },
      element: { en: "Earth (Prithvi)", hi: "पृथ्वी" },
      colours: { en: "Red, coral, earth tones", hi: "लाल, मूँगा, मिट्टी रंग" },
      essence: {
        en: "Stability and rest. Suitable for storage, stairs and quieter rooms when kept well lit.",
        hi: "स्थिरता और विश्राम। भंडार, सीढ़ी और शांत कक्ष यहाँ उपयुक्त हैं, यदि प्रकाश बना रहे।"
      }
    },
    {
      code: "SW", deg: 225, kind: "corner",
      name: { en: "Southwest", hi: "नैऋत्य" },
      short: { en: "SW", hi: "नैऋ" },
      deity: { en: "Nirriti", hi: "निरृति" },
      graha: { en: "Rahu", hi: "राहु" },
      element: { en: "Earth (Prithvi)", hi: "पृथ्वी" },
      colours: { en: "Brown, beige, light green", hi: "भूरा, बेज, हल्का हरा" },
      essence: {
        en: "Weight, authority and grounding. Master rooms and heavy storage belong here; keep it closed and solid.",
        hi: "भार, अधिकार और स्थिरता। मुख्य कक्ष और भारी भंडार यहाँ उचित हैं; इसे ठोस और संयत रखें।"
      }
    },
    {
      code: "W", deg: 270, kind: "cardinal",
      name: { en: "West", hi: "पश्चिम" },
      short: { en: "W", hi: "प" },
      deity: { en: "Varuna", hi: "वरुण" },
      graha: { en: "Saturn (Shani)", hi: "शनि" },
      element: { en: "Air (Vayu)", hi: "वायु" },
      colours: { en: "White, grey, cream", hi: "श्वेत, धूसर, क्रीम" },
      essence: {
        en: "Gains, evening light and useful rooms such as dining, children and overhead water.",
        hi: "लाभ, संध्या प्रकाश और उपयोगी कक्ष जैसे भोजन, बच्चे और ऊपरी जल।"
      }
    },
    {
      code: "NW", deg: 315, kind: "corner",
      name: { en: "Northwest", hi: "वायव्य" },
      short: { en: "NW", hi: "वाय" },
      deity: { en: "Vayu", hi: "वायु" },
      graha: { en: "Moon (Chandra)", hi: "चन्द्र" },
      element: { en: "Air (Vayu)", hi: "वायु" },
      colours: { en: "White, light grey, cream", hi: "श्वेत, हल्का धूसर, क्रीम" },
      essence: {
        en: "Movement, guests and communication. Keep this corner ventilated.",
        hi: "गति, अतिथि और संवाद। इस कोण में हवा का प्रवाह रखें।"
      }
    },
    {
      code: "C", deg: null, kind: "centre",
      name: { en: "Brahmasthan", hi: "ब्रह्मस्थान" },
      short: { en: "Centre", hi: "केंद्र" },
      deity: { en: "Brahma", hi: "ब्रह्मा" },
      graha: { en: "—", hi: "—" },
      element: { en: "Space (Akasha)", hi: "आकाश" },
      colours: { en: "Light, open tones", hi: "हल्के, खुले रंग" },
      essence: {
        en: "The centre of the plan. Keep it open, light and free of toilets, kitchens and heavy loads.",
        hi: "योजना का केंद्र। इसे खुला और हल्का रखें; शौचालय, रसोई और भारी भार यहाँ न रखें।"
      }
    }
  ],

  door: {
    N: {
      tone: "favourable",
      title: { en: "North-facing entrance", hi: "उत्तरमुखी प्रवेश" },
      reading: {
        en: "Traditionally linked with Kubera and a clear flow of work and resources. Keep the threshold bright, clean and unobstructed.",
        hi: "पारंपरिक रूप से कुबेर और कार्य-संसाधन के स्पष्ट प्रवाह से जुड़ा। देहरी उजली, स्वच्छ और खुली रखें।"
      }
    },
    NE: {
      tone: "favourable",
      title: { en: "Northeast-facing entrance", hi: "ईशानमुखी प्रवेश" },
      reading: {
        en: "Ishana’s corner is widely treated as auspicious for a main door. Keep the approach open, with morning light if you can.",
        hi: "ईशान कोण मुख्य द्वार के लिए व्यापक रूप से शुभ माना जाता है। मार्ग खुला रखें, संभव हो तो प्रातः प्रकाश के साथ।"
      }
    },
    E: {
      tone: "favourable",
      title: { en: "East-facing entrance", hi: "पूर्वमुखी प्रवेश" },
      reading: {
        en: "The sunrise door. Favoured for health, study and a fresh start to the day. A well-lit porch helps.",
        hi: "सूर्योदय का द्वार। स्वास्थ्य, अध्ययन और दिन की नई शुरुआत के लिए अनुकूल। उजला बरामदा सहायक है।"
      }
    },
    SE: {
      tone: "mixed",
      title: { en: "Southeast-facing entrance", hi: "आग्नेयमुखी प्रवेश" },
      reading: {
        en: "Agni’s corner is the natural kitchen zone, so a main door here is mixed. Keep the entrance calm, well lit, and avoid clutter or a stove facing the door.",
        hi: "आग्नेय रसोई का स्वाभाविक क्षेत्र है, इसलिए यहाँ मुख्य द्वार मिश्रित माना जाता है। प्रवेश शांत और उजला रखें; द्वार के सामने चूल्हा या अव्यवस्था न हो।"
      }
    },
    S: {
      tone: "mixed",
      title: { en: "South-facing entrance", hi: "दक्षिणमुखी प्रवेश" },
      reading: {
        en: "A south door can work well when the threshold is bright, named clearly and kept in good repair. Avoid a dark or blocked approach.",
        hi: "दक्षिण द्वार तब ठीक रहता है जब देहरी उजली, स्पष्ट और सुव्यवस्थित हो। अँधेरा या अवरुद्ध मार्ग न रखें।"
      }
    },
    SW: {
      tone: "care",
      title: { en: "Southwest-facing entrance", hi: "नैऋत्यमुखी प्रवेश" },
      reading: {
        en: "Southwest is the heavy, private corner, so a main door here is traditionally used with care. Keep the door solid, well lit, and the southwest interior heavier than the northeast.",
        hi: "नैऋत्य भारी और निजी कोण है, इसलिए यहाँ मुख्य द्वार सावधानी से माना जाता है। द्वार ठोस और उजला रखें; नैऋत्य भीतर ईशान से भारी रहे।"
      }
    },
    W: {
      tone: "acceptable",
      title: { en: "West-facing entrance", hi: "पश्चिममुखी प्रवेश" },
      reading: {
        en: "A west door is commonly accepted. Evening light and a tidy, welcoming threshold support this facing.",
        hi: "पश्चिम द्वार सामान्यतः स्वीकार्य है। संध्या प्रकाश और स्वच्छ, स्वागत योग्य देहरी इस मुख के अनुकूल हैं।"
      }
    },
    NW: {
      tone: "acceptable",
      title: { en: "Northwest-facing entrance", hi: "वायव्यमुखी प्रवेश" },
      reading: {
        en: "Vayu’s corner suits movement and visitors. Keep the door easy to open, ventilated and free of stored clutter.",
        hi: "वायव्य गति और अतिथियों के अनुकूल है। द्वार सहज खुले, हवादार और सामान से मुक्त रखें।"
      }
    }
  },

  modes: [
    {
      id: "home",
      name: { en: "Home", hi: "घर" },
      blurb: { en: "Rooms of a dwelling, from entrance to water.", hi: "निवास के कक्ष — प्रवेश से जल तक।" },
      items: [
        { id: "entrance", name: { en: "Main entrance", hi: "मुख्य द्वार" },
          ideal: ["N", "NE", "E"], acceptable: ["W", "NW"], avoid: ["SW"],
          why: { en: "North, northeast and east welcome light and an open approach. Southwest is the heavy corner, so a main door there is used with care.", hi: "उत्तर, ईशान और पूर्व प्रकाश तथा खुले मार्ग के अनुकूल हैं। नैऋत्य भारी कोण है, इसलिए वहाँ मुख्य द्वार सावधानी से माना जाता है।" },
          remedies: { en: "Keep the threshold lit, named and uncluttered. Repair a sticking door. A clean mat and a working lamp are enough.", hi: "देहरी उजली, स्पष्ट और खुली रखें। अटकता द्वार ठीक करें। स्वच्छ पायदान और जलता दीप पर्याप्त हैं।" } },
        { id: "living", name: { en: "Living room", hi: "बैठक" },
          ideal: ["N", "E", "NE"], acceptable: ["NW", "W"], avoid: ["SW"],
          why: { en: "The lighter north and east sides suit gathering. Heavy seating can still sit toward the south or west walls.", hi: "उत्तर और पूर्व के हल्के भाग बैठक के अनुकूल हैं। भारी बैठक दक्षिण या पश्चिम दीवार की ओर रह सकती है।" },
          remedies: { en: "Open curtains in the morning. Place heavier sofas on the south or west wall. Avoid blocking the northeast corner.", hi: "सुबह पर्दे खोलें। भारी सोफे दक्षिण या पश्चिम दीवार पर रखें। ईशान कोण न रोकें।" } },
        { id: "kitchen", name: { en: "Kitchen", hi: "रसोई" },
          ideal: ["SE"], acceptable: ["NW", "W"], avoid: ["NE", "C"],
          why: { en: "Southeast is Agni’s fire corner. Northeast and the centre are kept cool, open and free of the stove.", hi: "आग्नेय अग्नि का कोण है। ईशान और केंद्र शीतल, खुले और चूल्हे से मुक्त रखे जाते हैं।" },
          remedies: { en: "Cook facing east if you can. Keep the sink apart from the stove. If the kitchen is in the northeast, add light, keep it very clean, and avoid storing heavy pans in that corner.", hi: "संभव हो तो पूर्व की ओर मुख कर पकाएँ। सिंक चूल्हे से अलग रखें। यदि रसोई ईशान में हो तो प्रकाश बढ़ाएँ, अत्यंत स्वच्छ रखें, और उस कोण में भारी बर्तन न रखें।" } },
        { id: "master", name: { en: "Master bedroom", hi: "मुख्य शयनकक्ष" },
          ideal: ["SW"], acceptable: ["S", "W"], avoid: ["NE"],
          why: { en: "Southwest gives weight and rest to the heads of the household. Northeast is kept lighter, for prayer and openness.", hi: "नैऋत्य गृहस्वामी को स्थिर विश्राम देता है। ईशान पूजा और खुलेपन के लिए हल्का रखा जाता है।" },
          remedies: { en: "Sleep with the head to the south or east. Keep wardrobes on the south or west wall. Avoid a mirror facing the bed.", hi: "सिर दक्षिण या पूर्व की ओर कर सोएँ। अलमारी दक्षिण या पश्चिम दीवार पर रखें। बिस्तर के सामने दर्पण न रखें।" } },
        { id: "kids", name: { en: "Children’s room", hi: "बच्चों का कमरा" },
          ideal: ["W", "NW"], acceptable: ["E", "N"], avoid: ["SW"],
          why: { en: "West and northwest suit growing children and movement. The master southwest is usually reserved for the heads of the house.", hi: "पश्चिम और वायव्य बच्चों और गति के अनुकूल हैं। मुख्य नैऋत्य प्रायः गृहस्वामी के लिए रखा जाता है।" },
          remedies: { en: "Study table facing east or north. Soft daylight, fewer heavy cupboards, and a calm colour such as green or cream.", hi: "अध्ययन मेज़ पूर्व या उत्तरमुखी। कोमल दिन का प्रकाश, कम भारी अलमारियाँ, हरा या क्रीम जैसा शांत रंग।" } },
        { id: "guest", name: { en: "Guest room", hi: "अतिथि कक्ष" },
          ideal: ["NW"], acceptable: ["E", "W"], avoid: ["SW"],
          why: { en: "Northwest is the traditional guest and movement corner. Southwest stays with the household.", hi: "वायव्य पारंपरिक अतिथि और गति का कोण है। नैऋत्य परिवार के साथ रहता है।" },
          remedies: { en: "Keep the room aired, lightly furnished, and easy to leave tidy.", hi: "कक्ष हवादार, हल्के फर्नीचर वाला और सहज स्वच्छ रखें।" } },
        { id: "puja", name: { en: "Puja room", hi: "पूजा कक्ष" },
          ideal: ["NE"], acceptable: ["E", "N"], avoid: ["S", "SW", "SE", "C"],
          why: { en: "Ishana is the prayer corner. South, southwest and the fire corner are heavier or hotter for a shrine.", hi: "ईशान पूजा का कोण है। दक्षिण, नैऋत्य और अग्नि कोण मंदिर के लिए भारी या उष्ण माने जाते हैं।" },
          remedies: { en: "A clean shelf in the northeast, facing east or west while praying, is enough. Keep the lamp steady and the space uncluttered. Do not place the shrine under a toilet.", hi: "ईशान में स्वच्छ पट, पूजा में पूर्व या पश्चिम मुख पर्याप्त है। दीप स्थिर और स्थान व्यवस्थित रखें। शौचालय के नीचे मंदिर न रखें।" } },
        { id: "study", name: { en: "Study", hi: "अध्ययन" },
          ideal: ["N", "E", "NE"], acceptable: ["W"], avoid: ["SW"],
          why: { en: "North and east support a quiet, bright mind. Face north or east while reading.", hi: "उत्तर और पूर्व शांत, उजली बुद्धि के अनुकूल हैं। पढ़ते समय उत्तर या पूर्व मुख करें।" },
          remedies: { en: "Desk facing north or east, good light, and only study things on the table.", hi: "मेज़ उत्तर या पूर्वमुखी, अच्छा प्रकाश, और मेज़ पर केवल अध्ययन सामग्री।" } },
        { id: "toilet", name: { en: "Toilet / bath", hi: "शौचालय / स्नान" },
          ideal: ["W", "NW"], acceptable: ["S"], avoid: ["NE", "SE", "C"],
          why: { en: "West and northwest keep waste away from the sacred northeast and the fire kitchen. The centre stays open.", hi: "पश्चिम और वायव्य मल को पवित्र ईशान और अग्नि रसोई से दूर रखते हैं। केंद्र खुला रहता है।" },
          remedies: { en: "Keep the door closed, the room dry, and a light on. If a toilet sits in the northeast, keep it spotless, ventilated, and never use it as storage.", hi: "द्वार बंद, कक्ष सूखा और प्रकाश रखें। यदि शौचालय ईशान में हो तो अत्यंत स्वच्छ और हवादार रखें, भंडार न बनाएँ।" } },
        { id: "stairs", name: { en: "Staircase", hi: "सीढ़ी" },
          ideal: ["S", "SW", "W"], acceptable: ["NW"], avoid: ["NE", "C"],
          why: { en: "Stairs add weight, so they sit better in the south or west. Northeast and the centre stay light.", hi: "सीढ़ी भार बढ़ाती है, इसलिए दक्षिण या पश्चिम में बेहतर बैठती है। ईशान और केंद्र हल्के रहते हैं।" },
          remedies: { en: "Use the space under the stairs only for closed storage. Keep treads lit and clear.", hi: "सीढ़ी के नीचे केवल बंद भंडार रखें। सीढ़ियाँ उजली और खुली रखें।" } },
        { id: "water", name: { en: "Water tank / borewell", hi: "जल टंकी / बोरवेल" },
          ideal: ["NE", "N", "E"], acceptable: ["W"], avoid: ["SE", "SW"],
          why: { en: "Underground water is traditionally drawn from the northeast, north or east. Overhead tanks are often placed southwest or west; this tool treats the source as the lighter water side.", hi: "भूमिगत जल पारंपरिक रूप से ईशान, उत्तर या पूर्व से लिया जाता है। ऊपरी टंकी प्रायः नैऋत्य या पश्चिम में रखी जाती है; यह साधन स्रोत को हल्के जल पक्ष पर मानता है।" },
          remedies: { en: "Keep tanks covered and leak-free. A northeast borewell or underground tank is the usual preference; an overhead tank can sit southwest if the structure needs the weight.", hi: "टंकियाँ ढकी और रिसाव-मुक्त रखें। ईशान बोरवेल या भूमिगत टंकी सामान्य पसंद है; संरचना को भार चाहिए तो ऊपरी टंकी नैऋत्य में रह सकती है।" } },
        { id: "garage", name: { en: "Garage / parking", hi: "गैराज / पार्किंग" },
          ideal: ["NW", "W"], acceptable: ["S"], avoid: ["NE"],
          why: { en: "Vehicles and movement sit well in the northwest or west. The northeast stays open.", hi: "वाहन और गति वायव्य या पश्चिम में ठीक बैठते हैं। ईशान खुला रहता है।" },
          remedies: { en: "Keep the bay aired and free of unused clutter. Do not park over a northeast garden if you can avoid it.", hi: "स्थान हवादार और अनुपयोगी सामान से मुक्त रखें। संभव हो तो ईशान उद्यान पर वाहन न खड़ा करें।" } },
        { id: "balcony", name: { en: "Balcony", hi: "बालकनी" },
          ideal: ["N", "E", "NE"], acceptable: ["W"], avoid: ["SW"],
          why: { en: "Open balconies belong on the lighter north and east sides, where morning air enters.", hi: "खुली बालकनी उत्तर और पूर्व के हल्के पक्ष पर उचित है, जहाँ प्रातः वायु आती है।" },
          remedies: { en: "Keep plants light and flowering. Do not turn the balcony into a junk store.", hi: "हल्के, फूल वाले पौधे रखें। बालकनी को कबाड़ घर न बनाएँ।" } }
      ]
    },
    {
      id: "work",
      name: { en: "Work / Office", hi: "कार्य / कार्यालय" },
      blurb: { en: "Cabin, desk, cash, staff and services.", hi: "केबिन, मेज़, रोकड़, कर्मचारी और सेवाएँ।" },
      items: [
        { id: "cabin", name: { en: "Owner’s cabin", hi: "स्वामी का केबिन" },
          ideal: ["SW"], acceptable: ["S", "W"], avoid: ["NE"],
          why: { en: "The person in charge traditionally sits in the southwest, facing north or east, with a solid wall behind.", hi: "उत्तरदायी व्यक्ति पारंपरिक रूप से नैऋत्य में बैठते हैं, उत्तर या पूर्व मुख, पीछे ठोस दीवार।" },
          remedies: { en: "Sit facing north or east. Keep the chair stable, the desk uncluttered, and avoid sitting with the back to the door.", hi: "उत्तर या पूर्व मुख बैठें। कुर्सी स्थिर, मेज़ व्यवस्थित रखें; द्वार की ओर पीठ न करें।" } },
        { id: "desk", name: { en: "Desk facing", hi: "मेज़ का मुख" },
          ideal: ["N", "E"], acceptable: ["NE", "W"], avoid: ["S"],
          why: { en: "Facing north or east is the usual study-and-work counsel. South-facing work is less preferred for long hours.", hi: "उत्तर या पूर्व मुख अध्ययन और कार्य की सामान्य सलाह है। लंबे समय दक्षिण मुख कम अनुकूल माना जाता है।" },
          remedies: { en: "Turn the chair, not the whole office. A lamp on the left and a clear view of the door help.", hi: "पूरा कार्यालय नहीं, कुर्सी घुमाएँ। बाईं ओर दीप और द्वार का स्पष्ट दृश्य सहायक हैं।" } },
        { id: "reception", name: { en: "Reception", hi: "स्वागत कक्ष" },
          ideal: ["NE", "N", "E"], acceptable: ["NW"], avoid: ["SW"],
          why: { en: "Guests arrive into the lighter sides. The southwest stays with leadership, not the waiting lounge.", hi: "अतिथि हल्के पक्ष में प्रवेश करते हैं। नैऋत्य नेतृत्व के साथ रहता है, प्रतीक्षा कक्ष नहीं।" },
          remedies: { en: "Keep the first view bright, with a clear path and a simple welcome desk.", hi: "पहला दृश्य उजला रखें, मार्ग स्पष्ट और स्वागत मेज़ सरल हो।" } },
        { id: "cash", name: { en: "Cash / locker", hi: "रोकड़ / तिजोरी" },
          ideal: ["N"], acceptable: ["SW", "W"], avoid: ["SE", "NE"],
          why: { en: "Kubera’s north is the traditional treasury. A heavy safe may sit southwest; fire and the open northeast are poor places for cash.", hi: "कुबेर का उत्तर पारंपरिक कोष है। भारी तिजोरी नैऋत्य में रह सकती है; अग्नि और खुला ईशान रोकड़ के लिए कम उपयुक्त हैं।" },
          remedies: { en: "Keep the locker closed, clean and against a solid wall. Face north while counting cash if you can.", hi: "तिजोरी बंद, स्वच्छ और ठोस दीवार से सटी रखें। संभव हो तो रोकड़ गिनते समय उत्तर मुख करें।" } },
        { id: "staff", name: { en: "Staff area", hi: "कर्मचारी क्षेत्र" },
          ideal: ["NW", "W"], acceptable: ["S"], avoid: ["SW"],
          why: { en: "Staff and movement sit in the northwest or west. The southwest cabin stays with the owner.", hi: "कर्मचारी और गति वायव्य या पश्चिम में रहते हैं। नैऋत्य केबिन स्वामी के साथ रहता है।" },
          remedies: { en: "Give staff daylight and a clear walkway. Avoid crowding desks into the northeast.", hi: "कर्मचारियों को दिन का प्रकाश और खुला मार्ग दें। ईशान में मेज़ें न ठूँसें।" } },
        { id: "meeting", name: { en: "Meeting room", hi: "बैठक कक्ष" },
          ideal: ["NW", "N"], acceptable: ["W", "E"], avoid: ["SW"],
          why: { en: "Conversation and visitors suit the airy northwest or the open north.", hi: "संवाद और अतिथि हवादार वायव्य या खुले उत्तर के अनुकूल हैं।" },
          remedies: { en: "A round or rectangular table, even light, and no storage piled in corners.", hi: "गोल या आयताकार मेज़, समान प्रकाश, कोनों में भंडार न हो।" } },
        { id: "pantry", name: { en: "Pantry", hi: "पेंट्री" },
          ideal: ["SE"], acceptable: ["NW", "S"], avoid: ["NE"],
          why: { en: "Heat and tea belong with Agni in the southeast, as a small kitchen.", hi: "ऊष्मा और चाय अग्नि के आग्नेय में, छोटी रसोई की भाँति, उचित हैं।" },
          remedies: { en: "Keep the kettle away from the water cooler if possible, and wipe spills at once.", hi: "संभव हो तो केतली जल कूलर से दूर रखें, और गिरावट तुरंत पोंछें।" } },
        { id: "storage", name: { en: "Storage", hi: "भंडार" },
          ideal: ["SW", "S", "W"], acceptable: ["NW"], avoid: ["NE"],
          why: { en: "Heavy files and stock belong on the heavier south and west sides.", hi: "भारी फ़ाइलें और सामान दक्षिण और पश्चिम के भारी पक्ष पर उचित हैं।" },
          remedies: { en: "Closed cupboards, labelled shelves, and nothing piled in the northeast.", hi: "बंद अलमारियाँ, नामित ताक, और ईशान में कुछ न ढेर करें।" } },
        { id: "server", name: { en: "Server / electricals", hi: "सर्वर / विद्युत" },
          ideal: ["SE"], acceptable: ["S", "NW"], avoid: ["NE", "C"],
          why: { en: "Electrical load follows the fire corner. Keep it away from the prayer-like northeast and the open centre.", hi: "विद्युत भार अग्नि कोण का अनुसरण करता है। इसे ईशान और खुले केंद्र से दूर रखें।" },
          remedies: { en: "Ventilate the rack, label circuits, and keep cables tidy. Follow electrical safety first.", hi: "रैक हवादार रखें, सर्किट नामित करें, तार व्यवस्थित रखें। पहले विद्युत सुरक्षा का पालन करें।" } }
      ]
    },
    {
      id: "shop",
      name: { en: "Shop / Business", hi: "दुकान / व्यापार" },
      blurb: { en: "Entrance, counter, owner seat and stock.", hi: "प्रवेश, गल्ला, स्वामी आसन और माल।" },
      items: [
        { id: "shop_entrance", name: { en: "Shop entrance", hi: "दुकान प्रवेश" },
          ideal: ["N", "E", "NE"], acceptable: ["W", "NW"], avoid: ["SW"],
          why: { en: "A bright north or east front is the usual counsel for trade. The southwest front is used with care.", hi: "व्यापार के लिए उजला उत्तर या पूर्व मुख सामान्य सलाह है। नैऋत्य मुख सावधानी से माना जाता है।" },
          remedies: { en: "Keep the shutter clean, the nameboard lit, and the doorway free of goods.", hi: "शटर स्वच्छ, नामपट उजला, और द्वार माल से मुक्त रखें।" } },
        { id: "counter", name: { en: "Cash counter", hi: "गल्ला" },
          ideal: ["N", "NE"], acceptable: ["E", "W"], avoid: ["SE"],
          why: { en: "The cashier traditionally faces east or north, with the counter in the north or northeast of the shop.", hi: "रोकड़िया पारंपरिक रूप से पूर्व या उत्तर मुख बैठते हैं, गल्ला दुकान के उत्तर या ईशान में।" },
          remedies: { en: "Sit facing east or north. Keep the drawer closed and the counter uncluttered.", hi: "पूर्व या उत्तर मुख बैठें। दराज बंद और गल्ला व्यवस्थित रखें।" } },
        { id: "owner_seat", name: { en: "Owner’s seat", hi: "स्वामी आसन" },
          ideal: ["SW"], acceptable: ["S", "W"], avoid: ["NE"],
          why: { en: "The owner sits in the southwest, looking toward the entrance and the north or east.", hi: "स्वामी नैऋत्य में बैठते हैं, प्रवेश तथा उत्तर या पूर्व की ओर देखते हुए।" },
          remedies: { en: "A solid chair, a wall behind, and a clear view of the door.", hi: "ठोस कुर्सी, पीछे दीवार, और द्वार का स्पष्ट दृश्य।" } },
        { id: "stock", name: { en: "Heavy stock", hi: "भारी माल" },
          ideal: ["SW", "S", "W"], acceptable: ["NW"], avoid: ["NE"],
          why: { en: "Heavy goods belong on the heavier sides so the northeast stays light for movement and welcome.", hi: "भारी माल भारी पक्ष पर रहता है ताकि ईशान गति और स्वागत के लिए हल्का रहे।" },
          remedies: { en: "Stack safely, label shelves, and keep the front of the shop lighter than the back.", hi: "सुरक्षित ढेर, नामित ताक, और दुकान का अग्र भाग पिछले भाग से हल्का रखें।" } },
        { id: "display", name: { en: "Display", hi: "प्रदर्शन" },
          ideal: ["N", "E"], acceptable: ["NE", "W"], avoid: ["SW"],
          why: { en: "What you wish to show sits toward the open north and east, in good light.", hi: "जो दिखाना है वह खुले उत्तर और पूर्व की ओर, अच्छे प्रकाश में रहता है।" },
          remedies: { en: "Light the display evenly. Do not block the entrance with stands.", hi: "प्रदर्शन समान रूप से प्रकाशित करें। स्टैंड से प्रवेश न रोकें।" } },
        { id: "shop_staff", name: { en: "Staff", hi: "कर्मचारी" },
          ideal: ["NW", "W"], acceptable: ["S"], avoid: ["SW"],
          why: { en: "Staff movement belongs in the northwest or west, leaving the southwest for the owner.", hi: "कर्मचारी गति वायव्य या पश्चिम में रहती है; नैऋत्य स्वामी के लिए रहता है।" },
          remedies: { en: "A clear aisle and a place to sit that does not block customers.", hi: "खुला मार्ग और बैठने का स्थान जो ग्राहक न रोके।" } },
        { id: "shop_toilet", name: { en: "Toilet", hi: "शौचालय" },
          ideal: ["NW", "W"], acceptable: ["S"], avoid: ["NE", "SE"],
          why: { en: "Keep the toilet off the welcome northeast and the fire kitchen corner.", hi: "शौचालय को स्वागत वाले ईशान और अग्नि कोण से दूर रखें।" },
          remedies: { en: "Door closed, dry floor, working exhaust.", hi: "द्वार बंद, फर्श सूखा, निकास चालू।" } }
      ]
    },
    {
      id: "plot",
      name: { en: "Plot / Land", hi: "भूमि / प्लॉट" },
      blurb: { en: "Shape, slope, road, water and open corners.", hi: "आकार, ढाल, मार्ग, जल और खुले कोण।" },
      items: [
        { id: "shape", name: { en: "Plot shape", hi: "प्लॉट आकार" },
          ideal: ["N", "E"], acceptable: ["W", "S"], avoid: [],
          why: { en: "Square and rectangular plots are preferred in the building treatises. Direction still matters for the road and slope.", hi: "वास्तु ग्रंथों में वर्ग और आयत भूमि श्रेष्ठ मानी जाती है। मार्ग और ढाल के लिए दिशा फिर भी महत्त्व रखती है।" },
          remedies: { en: "If the plot is irregular, keep the northeast open and avoid cutting that corner further.", hi: "यदि भूमि अनियमित हो तो ईशान खुला रखें और उस कोण को और न काटें।" } },
        { id: "road", name: { en: "Road / approach", hi: "मार्ग / पहुँच" },
          ideal: ["N", "E", "NE"], acceptable: ["W", "NW"], avoid: ["SW"],
          why: { en: "A road on the north or east is widely favoured. A southwest approach is used with care.", hi: "उत्तर या पूर्व का मार्ग व्यापक रूप से अनुकूल माना जाता है। नैऋत्य पहुँच सावधानी से मानी जाती है।" },
          remedies: { en: "Keep the approach clear and named. A well-lit gate helps any facing.", hi: "पहुँच खुली और स्पष्ट रखें। उजला द्वार किसी भी मुख में सहायक है।" } },
        { id: "slope", name: { en: "Slope", hi: "ढाल" },
          ideal: ["N", "E", "NE"], acceptable: ["NW"], avoid: ["SW"],
          why: { en: "Land that falls toward the north or east is the classical preference, so water and light move that way.", hi: "उत्तर या पूर्व की ओर ढलती भूमि शास्त्रीय पसंद है, ताकि जल और प्रकाश उसी ओर जाएँ।" },
          remedies: { en: "If the land rises toward the northeast, keep that corner open and drain water without blocking it.", hi: "यदि भूमि ईशान की ओर ऊँची हो तो वह कोण खुला रखें और जल न रोकें।" } },
        { id: "ne_open", name: { en: "Northeast openness", hi: "ईशान खुलापन" },
          ideal: ["NE"], acceptable: ["N", "E"], avoid: ["SW"],
          why: { en: "The northeast of a plot is kept lighter and more open than the southwest.", hi: "भूमि का ईशान नैऋत्य से हल्का और अधिक खुला रखा जाता है।" },
          remedies: { en: "Avoid a heavy shed or toilet in the northeast. A lawn, water or a small shrine is the usual counsel.", hi: "ईशान में भारी शेड या शौचालय न रखें। लॉन, जल या छोटा मंदिर सामान्य सलाह है।" } },
        { id: "sw_weight", name: { en: "Southwest weight", hi: "नैऋत्य भार" },
          ideal: ["SW"], acceptable: ["S", "W"], avoid: ["NE"],
          why: { en: "The southwest may carry more height, trees or built mass than the northeast.", hi: "नैऋत्य में ईशान से अधिक ऊँचाई, वृक्ष या निर्माण भार रह सकता है।" },
          remedies: { en: "Place heavier construction toward the southwest. Do not leave a deep pit there.", hi: "भारी निर्माण नैऋत्य की ओर रखें। वहाँ गहरा गड्ढा न छोड़ें।" } },
        { id: "bore", name: { en: "Borewell / well", hi: "बोरवेल / कुआँ" },
          ideal: ["NE", "N", "E"], acceptable: ["NW"], avoid: ["SW", "SE"],
          why: { en: "Water sources are traditionally drawn from the northeast, north or east.", hi: "जल स्रोत पारंपरिक रूप से ईशान, उत्तर या पूर्व से लिए जाते हैं।" },
          remedies: { en: "Cover the well. If the bore already exists in another corner, keep it clean and do not abandon it.", hi: "कुआँ ढकें। यदि बोरवेल पहले से अन्य कोण में हो तो स्वच्छ रखें और त्यागें नहीं।" } },
        { id: "septic", name: { en: "Septic / waste", hi: "सेप्टिक / मल" },
          ideal: ["NW", "W"], acceptable: ["S"], avoid: ["NE", "C"],
          why: { en: "Waste sits away from the water-sacred northeast and the centre of the plot.", hi: "मल जल-पवित्र ईशान और भूमि के केंद्र से दूर रहता है।" },
          remedies: { en: "Keep lids sealed and follow municipal drainage rules first.", hi: "ढक्कन बंद रखें और पहले नगर निकासी नियमों का पालन करें।" } },
        { id: "trees", name: { en: "Trees and garden", hi: "वृक्ष और उद्यान" },
          ideal: ["NE", "N", "E"], acceptable: ["NW"], avoid: ["SW"],
          why: { en: "Light flowering plants suit the northeast. Heavy trees are better toward the south or west, not crowding the northeast.", hi: "हल्के फूल वाले पौधे ईशान के अनुकूल हैं। भारी वृक्ष दक्षिण या पश्चिम में बेहतर हैं, ईशान को न घेरें।" },
          remedies: { en: "Tulsi or a light garden in the northeast; taller trees toward the southwest if the plot allows.", hi: "ईशान में तुलसी या हल्का उद्यान; भूमि दे तो ऊँचे वृक्ष नैऋत्य की ओर।" } }
      ]
    },
    {
      id: "room",
      name: { en: "Room planner", hi: "कक्ष योजना" },
      blurb: { en: "Place one room at a time on the nine-grid.", hi: "नौ-खाने पर एक-एक कक्ष रखें।" },
      items: [
        { id: "plan_puja", name: { en: "Puja", hi: "पूजा" },
          ideal: ["NE"], acceptable: ["E", "N"], avoid: ["S", "SW", "SE", "C"],
          why: { en: "Start the plan with the shrine in Ishana.", hi: "योजना पूजा से, ईशान में, आरंभ करें।" },
          remedies: { en: "Even a clean northeast shelf counts. Keep it higher than clutter.", hi: "ईशान की स्वच्छ पट भी पर्याप्त है। उसे अव्यवस्था से ऊँचा रखें।" } },
        { id: "plan_kitchen", name: { en: "Kitchen", hi: "रसोई" },
          ideal: ["SE"], acceptable: ["NW"], avoid: ["NE", "C"],
          why: { en: "Fire stays in the southeast of the room or home.", hi: "अग्नि कक्ष या घर के आग्नेय में रहती है।" },
          remedies: { en: "If this is a single room, keep the hot plate in the southeast corner of that room.", hi: "यदि यह एक ही कक्ष है तो गर्म प्लेट उस कक्ष के आग्नेय कोण में रखें।" } },
        { id: "plan_bed", name: { en: "Bed", hi: "शय्या" },
          ideal: ["SW"], acceptable: ["S", "W"], avoid: ["NE"],
          why: { en: "The bed head prefers south or east; the bed itself prefers the southwest of the room.", hi: "सिरहाना दक्षिण या पूर्व चाहता है; शय्या स्वयं कक्ष के नैऋत्य में बेहतर रहती है।" },
          remedies: { en: "Move the bed, not the walls. Head south or east; no mirror facing the sleeper.", hi: "दीवारें नहीं, शय्या खिसकाएँ। सिर दक्षिण या पूर्व; सोने वाले के सामने दर्पण नहीं।" } },
        { id: "plan_study", name: { en: "Study table", hi: "अध्ययन मेज़" },
          ideal: ["NE", "E", "N"], acceptable: ["W"], avoid: ["SW"],
          why: { en: "A student faces north or east, with the table in a bright corner.", hi: "विद्यार्थी उत्तर या पूर्व मुख करे, मेज़ उजले कोण में हो।" },
          remedies: { en: "Turn the table. Clear the surface. Add a lamp if the corner is dim.", hi: "मेज़ घुमाएँ। सतह खाली रखें। कोण मंद हो तो दीप जोड़ें।" } },
        { id: "plan_storage", name: { en: "Heavy storage", hi: "भारी भंडार" },
          ideal: ["SW", "S", "W"], acceptable: ["NW"], avoid: ["NE", "C"],
          why: { en: "Almirahs and boxes sit on the heavier walls.", hi: "अलमारी और संदूक भारी दीवारों पर रहते हैं।" },
          remedies: { en: "Shift heavy furniture off the northeast wall.", hi: "भारी फर्नीचर ईशान दीवार से हटाएँ।" } },
        { id: "plan_entry", name: { en: "Room door", hi: "कक्ष द्वार" },
          ideal: ["N", "E", "NE"], acceptable: ["W", "NW"], avoid: ["SW"],
          why: { en: "A room door on the north or east of that room is the gentler counsel.", hi: "कक्ष का द्वार उस कक्ष के उत्तर या पूर्व में हो, यह कोमल सलाह है।" },
          remedies: { en: "If the door cannot move, keep it swinging freely and the entrance lit.", hi: "यदि द्वार न खिसके तो उसे सहज खुलने दें और प्रवेश उजला रखें।" } }
      ]
    }
  ],

  ui: {
    en: {
      skip: "Skip to the tool",
      back: "PadmaBodh",
      toolName: "DishaBodh",
      toolSub: "Vastu tool",
      langAria: "Toggle language between English and Hindi",
      guideTitle: "A quiet three-step reading",
      guideLead: "Pick a mode, set the direction, then read what each side of the plan asks for. No demolition — only placement, light and care.",
      step1: "Mode",
      step2: "Direction",
      step3: "Reading",
      step1Title: "What are you arranging?",
      step1Lead: "Choose the kind of place. You can change this later.",
      step2Title: "Find the direction",
      step2Lead: "Turn with the phone, drag the dial, or tap a direction. Lock the main door when it faces the pointer.",
      step3Title: "Your reading",
      step3Lead: "See the facing, the score, and a direction-by-direction guide for this mode.",
      next: "Continue",
      backStep: "Back",
      skipGuide: "Skip the guide",
      startGuide: "Start the guide",
      enableCompass: "Enable compass",
      compassOn: "Compass on",
      manualMode: "Use manual mode",
      lockDoor: "Lock my main door",
      unlockDoor: "Unlock door",
      locked: "Main door locked",
      facing: "Facing",
      manual: "Manual",
      live: "Live compass",
      dragHint: "Drag the dial, or use the arrows",
      rotateLeft: "Turn left",
      rotateRight: "Turn right",
      slider: "Manual direction",
      chooseDir: "Choose a direction",
      centre: "Centre",
      calibrate: "Calibrate by moving the phone in a figure-8, away from metal and magnets.",
      secure: "Live compass needs a secure page (HTTPS) and, on iPhone, a permission tap. Manual mode always works.",
      waiting: "Waiting for the compass sensor…",
      noSensor: "No compass sensor on this device. Drag the dial or tap a direction.",
      denied: "Compass permission was declined. Manual mode is still available.",
      insecure: "This page is not on HTTPS, so the browser may block the sensor. Manual mode works.",
      relative: "Live, but this device reports a relative heading, so North may be offset.",
      liveHint: "Hold the phone flat and turn.",
      doorReading: "Main door reading",
      score: "Vastu score",
      scoreHint: "Mark where each item sits. Ideal scores full, acceptable scores most, avoid scores little.",
      scoreEmpty: "Assign directions below to see a score.",
      ideal: "Ideal",
      acceptable: "Acceptable",
      avoid: "Avoid",
      unknown: "Not set",
      why: "Why",
      remedy: "Simple remedy",
      deity: "Deity",
      graha: "Graha",
      element: "Element",
      colours: "Colours",
      checklist: "Placement checklist",
      assign: "Where is it?",
      readingFor: "Reading for",
      modes: "Modes",
      plannerHint: "Tap a cell, then tap an item to place it. Tap a placed item to clear.",
      placed: "Placed",
      clearPlan: "Clear plan",
      favourable: "Traditionally favourable",
      mixed: "Mixed — keep it well cared for",
      care: "Use with care",
      disclaimerTitle: "A note on traditions",
      provisional: "Guidance is structured so it can be refined against classical sources. Schools differ on some elements and rooms.",
      openGuide: "Open the Vastu guide",
      teaserLaunch: "Open the Vastu tool"
    },
    hi: {
      skip: "साधन पर जाएँ",
      back: "पद्मबोध",
      toolName: "दिशाबोध",
      toolSub: "वास्तु साधन",
      langAria: "अंग्रेज़ी और हिन्दी भाषा बदलें",
      guideTitle: "तीन सरल चरणों में पाठ",
      guideLead: "मोड चुनें, दिशा स्थिर करें, फिर देखें कि योजना का प्रत्येक पक्ष क्या चाहता है। तोड़-फोड़ नहीं — केवल स्थान, प्रकाश और देखभाल।",
      step1: "मोड",
      step2: "दिशा",
      step3: "पाठ",
      step1Title: "आप क्या व्यवस्थित कर रहे हैं?",
      step1Lead: "स्थान का प्रकार चुनें। बाद में बदल सकते हैं।",
      step2Title: "दिशा पहचानें",
      step2Lead: "फ़ोन घुमाएँ, चक्र खींचें, या दिशा चुनें। मुख्य द्वार सूचक की ओर हो तो उसे स्थिर करें।",
      step3Title: "आपका पाठ",
      step3Lead: "मुख, अंक और इस मोड का दिशा-वार मार्ग देखें।",
      next: "आगे",
      backStep: "पीछे",
      skipGuide: "मार्ग छोड़ें",
      startGuide: "मार्ग आरंभ करें",
      enableCompass: "कम्पास चालू करें",
      compassOn: "कम्पास चालू",
      manualMode: "हस्तचालित मोड",
      lockDoor: "मुख्य द्वार स्थिर करें",
      unlockDoor: "द्वार खोलें",
      locked: "मुख्य द्वार स्थिर",
      facing: "मुख",
      manual: "हस्तचालित",
      live: "सजीव कम्पास",
      dragHint: "चक्र खींचें, या बाण का उपयोग करें",
      rotateLeft: "बाएँ घुमाएँ",
      rotateRight: "दाएँ घुमाएँ",
      slider: "हस्तचालित दिशा",
      chooseDir: "दिशा चुनें",
      centre: "केंद्र",
      calibrate: "फ़ोन को आठ के आकार में घुमाकर अंशांकित करें; धातु और चुम्बक से दूर रखें।",
      secure: "सजीव कम्पास के लिए सुरक्षित पृष्ठ (HTTPS) चाहिए, और आईफ़ोन पर अनुमति। हस्तचालित मोड सदा चलता है।",
      waiting: "कम्पास संवेदक की प्रतीक्षा…",
      noSensor: "इस यंत्र पर कम्पास नहीं है। चक्र खींचें या दिशा चुनें।",
      denied: "कम्पास अनुमति नहीं मिली। हस्तचालित मोड उपलब्ध है।",
      insecure: "यह पृष्ठ HTTPS पर नहीं है, इसलिए संवेदक रुक सकता है। हस्तचालित मोड चलता है।",
      relative: "सजीव है, पर यह यंत्र सापेक्ष दिशा देता है, इसलिए उत्तर खिसक सकता है।",
      liveHint: "फ़ोन समतल रखें और घूमें।",
      doorReading: "मुख्य द्वार पाठ",
      score: "वास्तु अंक",
      scoreHint: "प्रत्येक वस्तु कहाँ है, चिह्नित करें। आदर्श पूरा, स्वीकार्य अधिकांश, वर्जित थोड़ा अंक देता है।",
      scoreEmpty: "अंक देखने के लिए नीचे दिशाएँ चुनें।",
      ideal: "आदर्श",
      acceptable: "स्वीकार्य",
      avoid: "वर्जित",
      unknown: "अनिर्धारित",
      why: "क्यों",
      remedy: "सरल उपाय",
      deity: "देवता",
      graha: "ग्रह",
      element: "तत्व",
      colours: "रंग",
      checklist: "स्थान सूची",
      assign: "यह कहाँ है?",
      readingFor: "पाठ",
      modes: "मोड",
      plannerHint: "खाना चुनें, फिर वस्तु रखकर रखें। रखी वस्तु हटाने के लिए फिर छुएँ।",
      placed: "रखा गया",
      clearPlan: "योजना साफ़ करें",
      favourable: "पारंपरिक रूप से अनुकूल",
      mixed: "मिश्रित — देखभाल रखें",
      care: "सावधानी से उपयोग करें",
      disclaimerTitle: "परंपराओं पर टिप्पणी",
      provisional: "मार्गदर्शन इस प्रकार रखा गया है कि शास्त्रीय स्रोतों से इसे सुधारा जा सके। कुछ तत्वों और कक्षों पर मत भिन्न हैं।",
      openGuide: "वास्तु मार्गदर्शिका खोलें",
      teaserLaunch: "वास्तु साधन खोलें"
    }
  }
};
