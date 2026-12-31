function buildCommonWordQuestions(words) {
  return words.map((entry, index) => {
    const distractors = [
      words[(index + 1) % words.length].word,
      words[(index + 2) % words.length].word,
    ];
    const answerPosition = index % 3;
    const choices = Array.from({ length: 3 }, (_, position) => (
      position === answerPosition ? entry.word : distractors.shift()
    ));
    return {
      prompt: `Which Malayalam word means “${entry.meaning}”?`,
      choices,
      answer: entry.word,
      script: true,
      audioChoices: false,
    };
  });
}

const mayaConversationContent = {
  opening: {
    line: "നമസ്കാരം! സുഖമാണോ?",
    roman: "namaskaaram! sukhamaano?",
    meaning: "Hello! How are you?",
  },
  intents: [
    {
      keywords: ["പിന്നെ കാണാം", "വിട", "വിടപറയാം", "goodbye", "bye"],
      replies: [
        { line: "ശരി, പിന്നെ കാണാം!", roman: "shari, pinne kaanaam!", meaning: "Okay, see you later!" },
        { line: "സംസാരിച്ചതിൽ സന്തോഷം. പിന്നെ കാണാം!", roman: "samsaarichathil santhosham. pinne kaanaam!", meaning: "It was nice talking. See you later!" },
      ],
    },
    {
      keywords: ["നന്ദി", "thanks", "thank you"],
      replies: [
        { line: "സന്തോഷം! ഇനിയും സംസാരിക്കാം.", roman: "santhosham! iniyum samsaarikkaam.", meaning: "My pleasure! Let's keep talking." },
        { line: "സ്വാഗതം! ഇന്ന് സംസാരിച്ചത് നന്നായി.", roman: "swaagatham! innu samsaarichathu nannaayi.", meaning: "You're welcome! It was nice talking today." },
      ],
    },
    {
      keywords: ["എന്റെ പേര്", "എൻ്റെ പേര്", "my name is", "i am called"],
      replies: [
        { line: "പരിചയപ്പെട്ടതിൽ സന്തോഷം! നിങ്ങളുടെ ദിവസം എങ്ങനെയുണ്ട്?", roman: "parichayappettathil santhosham! ningalude divasam enganeyundu?", meaning: "Nice to meet you! How is your day?" },
        { line: "നല്ല പേര്! ഇന്ന് എന്താണ് ചെയ്യുന്നത്?", roman: "nalla peru! innu enthaanu cheyyunnathu?", meaning: "That's a nice name! What are you doing today?" },
      ],
    },
    {
      keywords: ["നിങ്ങളുടെ പേര്", "പേര് എന്താണ്", "what is your name", "what's your name"],
      replies: [
        { line: "എന്റെ പേര് മായയാണ്. നിങ്ങളുടെ പേര് എന്താണ്?", roman: "ente peru maayaayaanu. ningalude peru enthaanu?", meaning: "My name is Maya. What's yours?" },
      ],
    },
    {
      keywords: ["സുഖമാണോ", "സുഖമാണ്", "സുഖം", "എങ്ങനെയുണ്ട്", "how are you", "i am fine", "i'm fine"],
      replies: [
        { line: "സുഖമാണ്, നന്ദി! ഇന്ന് എന്താണ് ചെയ്യുന്നത്?", roman: "sukhamaanu, nandi! innu enthaanu cheyyunnathu?", meaning: "I'm well, thank you! What are you doing today?" },
        { line: "നന്നായിരിക്കുന്നു! നിങ്ങളുടെ ദിവസം എങ്ങനെയുണ്ട്?", roman: "nannaayirikkunnu! ningalude divasam enganeyundu?", meaning: "I'm doing well! How is your day?" },
      ],
    },
    {
      keywords: ["വാരാന്ത്യം", "വാരാന്ത്യത്തിൽ", "അവധി", "weekend"],
      replies: [
        { line: "ഈ വാരാന്ത്യത്തിൽ വിശ്രമിക്കാനാണ്. നിങ്ങൾ എന്താണ് ചെയ്യാൻ പോകുന്നത്?", roman: "ee vaaranthyatthil vishramikkaanaanu. ningal enthaanu cheyyaan pokunnathu?", meaning: "I'm planning to relax this weekend. What are you going to do?" },
        { line: "സിനിമ കാണാൻ പോകാമെന്ന് കരുതുന്നു. നിങ്ങൾക്ക് സിനിമകൾ ഇഷ്ടമാണോ?", roman: "cinema kaanaan pokaamennu karuthunnu. ningalkku cinemakal ishtamaano?", meaning: "I might go see a movie. Do you like movies?" },
      ],
    },
    {
      keywords: ["സിനിമ", "ചിത്രം", "movie", "film"],
      negativeKeywords: ["ഇഷ്ടമില്ല", "ഇഷ്ടമല്ല", "not", "don't", "do not"],
      replies: [
        { line: "എനിക്കും സിനിമകൾ ഇഷ്ടമാണ്. നിങ്ങൾക്ക് ഏത് തരം സിനിമകളാണ് ഇഷ്ടം?", roman: "enikkum cinemakal ishtamaanu. ningalkku ethu tharam cinemakalaanu ishtam?", meaning: "I like movies too. What kind do you like?" },
        { line: "ഞാൻ അടുത്തിടെ ഒരു നല്ല സിനിമ കണ്ടു. നിങ്ങൾ എന്താണ് കണ്ടത്?", roman: "njaan adutthide oru nalla cinema kandu. ningal enthaanu kandathu?", meaning: "I saw a good movie recently. What have you seen?" },
      ],
      negativeReplies: [
        { line: "ശരി! നിങ്ങൾക്ക് വേറെ എന്താണ് ഇഷ്ടം?", roman: "shari! ningalkku vere enthaanu ishtam?", meaning: "Okay! What else do you like?" },
      ],
    },
    {
      keywords: ["ചായ", "കാപ്പി", "വെള്ളം", "tea", "coffee", "water"],
      replies: [
        { line: "ഒരു ചായ നല്ലതായിരിക്കും. നിങ്ങൾക്ക് ചായയാണോ കാപ്പിയാണോ ഇഷ്ടം?", roman: "oru chaaya nallathaayirikkum. ningalkku chaayaano kaappiyaano ishtam?", meaning: "Tea sounds nice. Do you prefer tea or coffee?" },
        { line: "എനിക്ക് ചായ ഇഷ്ടമാണ്. നിങ്ങൾക്ക് ചൂടുള്ള ചായ വേണോ?", roman: "enikku chaaya ishtamaanu. ningalkku choodulla chaaya veno?", meaning: "I like tea. Would you like some hot tea?" },
      ],
    },
    {
      keywords: ["ഭക്ഷണം", "കഴിക്ക", "ദോശ", "സദ്യ", "വിശപ്പ്", "food", "eat", "dosa", "dinner", "lunch"],
      negativeKeywords: ["വിശപ്പില്ല", "വേണ്ട", "not", "don't", "do not"],
      replies: [
        { line: "എനിക്ക് ദോശ ഇഷ്ടമാണ്. നിങ്ങൾക്ക് എന്താണ് കഴിക്കാൻ ഇഷ്ടം?", roman: "enikku dosha ishtamaanu. ningalkku enthaanu kazhikkaan ishtam?", meaning: "I like dosa. What do you like to eat?" },
        { line: "നമുക്ക് എന്തെങ്കിലും രുചിയുള്ളത് കഴിക്കാം. നിങ്ങൾക്ക് ദോശ ഇഷ്ടമാണോ?", roman: "namukku enthenkilum ruchiyullathu kazhikkaam. ningalkku dosha ishtamaano?", meaning: "Let's have something tasty. Do you like dosa?" },
      ],
      negativeReplies: [
        { line: "ശരി, പ്രശ്നമില്ല. ഒരു ചായയോ വെള്ളമോ വേണോ?", roman: "shari, prashnamilla. oru chaayayoo vellamoo veno?", meaning: "Okay, no problem. Would you like tea or water?" },
      ],
    },
    {
      keywords: ["എവിടെ", "എവിടെയാണ്", "where"],
      replies: [
        { line: "ഞാൻ കേരളത്തിലാണ്. നിങ്ങൾ എവിടെ നിന്നാണ്?", roman: "njaan keralatthilaanu. ningal evide ninnaanu?", meaning: "I'm in Kerala. Where are you from?" },
      ],
    },
    {
      keywords: ["അതെ", "ശരി", "yes", "okay", "ok"],
      replies: [
        { line: "നല്ലത്! നമുക്ക് ഭക്ഷണം, സിനിമ, അല്ലെങ്കിൽ യാത്രയെക്കുറിച്ച് സംസാരിക്കാം.", roman: "nallathu! namukku bhakshanam, cinema, allenkil yaathrayekkurichu samsaarikkaam.", meaning: "Great! We can talk about food, movies, or travel." },
      ],
    },
    {
      keywords: ["ഇല്ല", "വേണ്ട", "no"],
      replies: [
        { line: "ശരി, പ്രശ്നമില്ല. മറ്റെന്തിനെക്കുറിച്ചാണ് സംസാരിക്കേണ്ടത്?", roman: "shari, prashnamilla. mattenthinekkurichaanu samsaarikkendathu?", meaning: "Okay, no problem. What else would you like to talk about?" },
      ],
    },
    {
      keywords: ["നമസ്കാരം", "ഹലോ", "ഹായ്", "hello", "hi"],
      replies: [
        { line: "നമസ്കാരം! നിങ്ങളുടെ ദിവസം എങ്ങനെയുണ്ട്?", roman: "namaskaaram! ningalude divasam enganeyundu?", meaning: "Hello! How is your day?" },
        { line: "ഹായ്! ഇന്ന് എന്താണ് ചെയ്യുന്നത്?", roman: "haai! innu enthaanu cheyyunnathu?", meaning: "Hi! What are you doing today?" },
      ],
    },
    {
      keywords: ["എന്ത്", "എങ്ങനെ", "ആരാണ്", "എപ്പോൾ", "what", "how", "who", "when"],
      replies: [
        { line: "നല്ല ചോദ്യം! അത് കുറച്ച് ലളിതമായി ചോദിക്കാമോ?", roman: "nalla chodyam! athu kurachu lalithamaayi chodhikkaamo?", meaning: "Good question! Could you ask that a little more simply?" },
      ],
    },
  ],
  fallback: [
    { line: "അത് എനിക്ക് മനസ്സിലായില്ല. ഭക്ഷണം, സിനിമ, യാത്ര, അല്ലെങ്കിൽ നിങ്ങളുടെ ദിവസത്തെക്കുറിച്ച് പറയാമോ?", roman: "athu enikku manassilaayilla. bhakshanam, cinema, yaathra, allenkil ningalude divasattek kurichu parayaamo?", meaning: "I didn't catch that. Could you tell me about food, movies, travel, or your day?" },
    { line: "ക്ഷമിക്കണം, അത് പിടികിട്ടിയില്ല. ഒന്ന് കൂടി പറയാമോ?", roman: "kshamikkanam, athu pidikittiyilla. onnu koodi parayaamo?", meaning: "Sorry, I didn't catch that. Could you say it again?" },
  ],
};

const coreWordUnits = [
  {
    title: "Everyday essentials",
    description: "Start with a few words used in greetings and simple replies.",
    icon: "🌱",
    words: [
      { word: "ഒരു", roman: "oru", meaning: "one / a" },
      { word: "നമസ്കാരം", roman: "namaskaaram", meaning: "hello / greetings" },
      { word: "നന്ദി", roman: "nandi", meaning: "thank you" },
      { word: "അതെ", roman: "athe", meaning: "yes" },
      { word: "ഇല്ല", roman: "illa", meaning: "no / not" },
      { word: "ശരി", roman: "shari", meaning: "okay / right" },
    ],
  },
  {
    title: "People and pronouns",
    description: "Talk about yourself, other people, and groups.",
    icon: "👥",
    words: [
      { word: "ഞാൻ", roman: "njaan", meaning: "I" },
      { word: "നീ", roman: "nee", meaning: "you (informal)" },
      { word: "നിങ്ങൾ", roman: "ningal", meaning: "you (polite or plural)" },
      { word: "അവൻ", roman: "avan", meaning: "he" },
      { word: "അവൾ", roman: "aval", meaning: "she" },
      { word: "അവർ", roman: "avar", meaning: "they / he or she (respectful)" },
      { word: "നമ്മൾ", roman: "nammal", meaning: "we (including you)" },
    ],
  },
  {
    title: "This, that, and whose",
    description: "Point to things and say who they belong to.",
    icon: "👉",
    words: [
      { word: "ഇത്", roman: "ithu", meaning: "this (thing)" },
      { word: "അത്", roman: "athu", meaning: "that (thing)" },
      { word: "ഈ", roman: "ee", meaning: "this (before a noun)" },
      { word: "ആ", roman: "aa", meaning: "that (before a noun)" },
      { word: "എന്റെ", roman: "ente", meaning: "my" },
      { word: "നിന്റെ", roman: "ninte", meaning: "your (informal)" },
      { word: "നിങ്ങളുടെ", roman: "ningalude", meaning: "your (polite or plural)" },
    ],
  },
  {
    title: "Me, you, and us",
    description: "Use common pronoun forms in everyday sentences.",
    icon: "💬",
    words: [
      { word: "എനിക്ക്", roman: "enikku", meaning: "to me / I (in expressions)" },
      { word: "നിനക്ക്", roman: "ninakku", meaning: "to you (informal)" },
      { word: "എന്നെ", roman: "enne", meaning: "me (as an object)" },
      { word: "അവനെ", roman: "avane", meaning: "him" },
      { word: "അവരെ", roman: "avare", meaning: "them" },
      { word: "നമുക്ക്", roman: "namukku", meaning: "we / let's" },
      { word: "നമ്മുടെ", roman: "nammude", meaning: "our" },
    ],
  },
  {
    title: "Ask questions",
    description: "Learn the everyday words for what, where, when, and how.",
    icon: "❓",
    words: [
      { word: "എന്ത്", roman: "enthu", meaning: "what" },
      { word: "എന്താണ്", roman: "enthaanu", meaning: "what is it?" },
      { word: "എന്താ", roman: "enthaa", meaning: "what? (colloquial)" },
      { word: "എങ്ങനെ", roman: "engane", meaning: "how" },
      { word: "എവിടെ", roman: "evide", meaning: "where" },
      { word: "എപ്പോൾ", roman: "eppol", meaning: "when" },
    ],
  },
  {
    title: "Connect ideas",
    description: "Link words and thoughts with common connectors.",
    icon: "🔗",
    words: [
      { word: "പക്ഷേ", roman: "pakse", meaning: "but" },
      { word: "അതുകൊണ്ട്", roman: "athukondu", meaning: "so / because of that" },
      { word: "കാരണം", roman: "kaaranam", meaning: "reason / because" },
      { word: "പോലെ", roman: "pole", meaning: "like / as" },
      { word: "കൊണ്ട്", roman: "kondu", meaning: "with / by" },
      { word: "എന്ന്", roman: "ennu", meaning: "that / as (in reported speech)" },
    ],
  },
  {
    title: "Time and sequence",
    description: "Talk about today, tomorrow, now, and what happens next.",
    icon: "🕒",
    words: [
      { word: "ഇന്ന്", roman: "innu", meaning: "today" },
      { word: "നാളെ", roman: "naale", meaning: "tomorrow" },
      { word: "ഇപ്പോൾ", roman: "ippol", meaning: "now" },
      { word: "പിന്നെ", roman: "pinne", meaning: "then / later" },
      { word: "ഇനി", roman: "ini", meaning: "from now on / next" },
      { word: "വീണ്ടും", roman: "veendum", meaning: "again" },
    ],
  },
  {
    title: "Places and directions",
    description: "Talk about where things are and how to get there.",
    icon: "📍",
    words: [
      { word: "ഇവിടെ", roman: "ivide", meaning: "here" },
      { word: "അവിടെ", roman: "avide", meaning: "there" },
      { word: "വീട്", roman: "veedu", meaning: "house / home" },
      { word: "വീട്ടിൽ", roman: "veettil", meaning: "at home" },
      { word: "വഴി", roman: "vazhi", meaning: "way / road" },
      { word: "അടുത്ത്", roman: "adutthu", meaning: "near / next to" },
    ],
  },
  {
    title: "Coming and going",
    description: "Recognize common ways to talk about movement.",
    icon: "🚶",
    words: [
      { word: "വാ", roman: "vaa", meaning: "come (informal)" },
      { word: "വരൂ", roman: "varoo", meaning: "come (polite)" },
      { word: "വന്നു", roman: "vannu", meaning: "came" },
      { word: "വരും", roman: "varum", meaning: "will come" },
      { word: "പോ", roman: "po", meaning: "go (informal)" },
      { word: "പോകാം", roman: "pokaam", meaning: "let's go" },
    ],
  },
  {
    title: "Speaking and seeing",
    description: "Use common words for saying, telling, looking, and seeing.",
    icon: "🗣️",
    words: [
      { word: "പറയൂ", roman: "parayoo", meaning: "say / tell (polite)" },
      { word: "പറഞ്ഞു", roman: "paranju", meaning: "said" },
      { word: "പറയാം", roman: "parayaam", meaning: "can say / let's say" },
      { word: "നോക്ക്", roman: "nokku", meaning: "look (informal)" },
      { word: "കാണാൻ", roman: "kaanaan", meaning: "to see / watch" },
      { word: "കണ്ടു", roman: "kandu", meaning: "saw" },
    ],
  },
  {
    title: "Needs and states",
    description: "Say what is, what is not, and what you need.",
    icon: "🧩",
    words: [
      { word: "ആണ്", roman: "aanu", meaning: "is" },
      { word: "അല്ല", roman: "alla", meaning: "is not / no" },
      { word: "ഉണ്ട്", roman: "undu", meaning: "there is / have" },
      { word: "വേണം", roman: "venam", meaning: "want / need" },
      { word: "വേണ്ട", roman: "venda", meaning: "don't want / no need" },
      { word: "കഴിയും", roman: "kazhiyum", meaning: "can / be able to" },
    ],
  },
  {
    title: "Amounts and quantity",
    description: "Talk about all, one, some, more, and enough.",
    icon: "🔢",
    words: [
      { word: "എല്ലാം", roman: "ellaam", meaning: "all / everything" },
      { word: "ഒന്നും", roman: "onnum", meaning: "anything / nothing (with a negative)" },
      { word: "ഒന്ന്", roman: "onnu", meaning: "one / a little" },
      { word: "കുറച്ച്", roman: "kurachu", meaning: "a little / some" },
      { word: "കൂടുതൽ", roman: "kooduthal", meaning: "more" },
      { word: "മാത്രം", roman: "maathram", meaning: "only" },
    ],
  },
  {
    title: "Descriptions",
    description: "Describe something as good, big, small, or new.",
    icon: "✨",
    words: [
      { word: "നല്ല", roman: "nalla", meaning: "good (before a noun)" },
      { word: "നല്ലത്", roman: "nallathu", meaning: "good / a good thing" },
      { word: "വളരെ", roman: "valare", meaning: "very" },
      { word: "വലിയ", roman: "valiya", meaning: "big" },
      { word: "ചെറിയ", roman: "cheriya", meaning: "small" },
      { word: "പുതിയ", roman: "puthiya", meaning: "new" },
    ],
  },
  {
    title: "Everyday nouns",
    description: "Learn frequent words for time, food, and drink.",
    icon: "🍽️",
    words: [
      { word: "ദിവസം", roman: "divasam", meaning: "day" },
      { word: "സമയം", roman: "samayam", meaning: "time" },
      { word: "രാത്രി", roman: "raathri", meaning: "night" },
      { word: "രാവിലെ", roman: "raavile", meaning: "morning" },
      { word: "വെള്ളം", roman: "vellam", meaning: "water" },
      { word: "ചായ", roman: "chaaya", meaning: "tea" },
      { word: "ഭക്ഷണം", roman: "bhakshanam", meaning: "food" },
    ],
  },
  {
    title: "Doing and going",
    description: "Recognize common verb forms for doing and going.",
    icon: "⚡",
    words: [
      { word: "ചെയ്തു", roman: "cheythu", meaning: "did / made" },
      { word: "ചെയ്യും", roman: "cheyyum", meaning: "will do" },
      { word: "ചെയ്യാം", roman: "cheyyaam", meaning: "can do / let's do" },
      { word: "പോയി", roman: "poyi", meaning: "went" },
      { word: "പോകുന്നു", roman: "pokunnu", meaning: "is going / goes" },
      { word: "പോകും", roman: "pokum", meaning: "will go" },
    ],
  },
  {
    title: "Together and often",
    description: "Learn useful words for company, emphasis, and frequency.",
    icon: "🤝",
    words: [
      { word: "കൂടെ", roman: "koode", meaning: "with / together" },
      { word: "കൂടി", roman: "koodi", meaning: "also / too" },
      { word: "പോലും", roman: "polum", meaning: "even" },
      { word: "എല്ലാവരും", roman: "ellavarum", meaning: "everyone" },
      { word: "ഒരുപാട്", roman: "orupaadu", meaning: "a lot" },
      { word: "എപ്പോഴും", roman: "eppozhum", meaning: "always" },
    ],
  },
];

const lessons = [
  ...coreWordUnits.map((unit, index) => ({
    id: `common-words-${String(index + 1).padStart(2, "0")}`,
    level: index + 1,
    title: unit.title,
    description: unit.description,
    icon: unit.icon,
    cards: unit.words,
    questions: buildCommonWordQuestions(unit.words),
  })),
  {
    id: "small-talk-call",
    level: 17,
    title: "Talk with Maya",
    description: "Have a flexible voice chat about everyday topics.",
    icon: "📹",
    callSimulation: true,
    freeConversation: true,
    cards: [],
    questions: [],
  },
];

const matchingChallenges = [
  {
    id: "common-word-match-1",
    type: "matching",
    afterLessonLevel: 5,
    title: "Word match: first 30",
    description: "Review greetings, pronouns, and question words.",
    icon: "🔗",
    matchingPairs: [
      { malayalam: "നമസ്കാരം", meaning: "Hello / greetings" },
      { malayalam: "നിങ്ങൾ", meaning: "You (polite or plural)" },
      { malayalam: "എന്റെ", meaning: "My" },
      { malayalam: "എനിക്ക്", meaning: "To me / I (in expressions)" },
      { malayalam: "എന്ത്", meaning: "What" },
      { malayalam: "പക്ഷേ", meaning: "But" },
    ],
  },
  {
    id: "common-word-match-2",
    type: "matching",
    afterLessonLevel: 10,
    title: "Word match: words in action",
    description: "Review time, places, movement, and speech.",
    icon: "🔗",
    matchingPairs: [
      { malayalam: "ഇന്ന്", meaning: "Today" },
      { malayalam: "വീട്ടിൽ", meaning: "At home" },
      { malayalam: "വരൂ", meaning: "Come (polite)" },
      { malayalam: "പറഞ്ഞു", meaning: "Said" },
      { malayalam: "കാണാൻ", meaning: "To see / watch" },
      { malayalam: "വേണം", meaning: "Want / need" },
    ],
  },
  {
    id: "common-word-match-3",
    type: "matching",
    afterLessonLevel: 15,
    title: "Word match: final review",
    description: "Review needs, descriptions, everyday nouns, and verbs.",
    icon: "🔗",
    matchingPairs: [
      { malayalam: "എല്ലാം", meaning: "All / everything" },
      { malayalam: "കൂടുതൽ", meaning: "More" },
      { malayalam: "വളരെ", meaning: "Very" },
      { malayalam: "വെള്ളം", meaning: "Water" },
      { malayalam: "ചെയ്തു", meaning: "Did / made" },
      { malayalam: "കൂടെ", meaning: "With / together" },
    ],
  },
];

const malayalamVowels = [
  { letter: "അ", roman: "a" },
  { letter: "ആ", roman: "aa" },
  { letter: "ഇ", roman: "i" },
  { letter: "ഈ", roman: "ii" },
  { letter: "ഉ", roman: "u" },
  { letter: "ഊ", roman: "uu" },
  { letter: "ഋ", roman: "r̥" },
  { letter: "എ", roman: "e" },
  { letter: "ഏ", roman: "ee" },
  { letter: "ഐ", roman: "ai" },
  { letter: "ഒ", roman: "o" },
  { letter: "ഓ", roman: "oo" },
  { letter: "ഔ", roman: "au" },
];

const malayalamConsonants = [
  { letter: "ക", roman: "ka" }, { letter: "ഖ", roman: "kha" },
  { letter: "ഗ", roman: "ga" }, { letter: "ഘ", roman: "gha" },
  { letter: "ങ", roman: "nga" }, { letter: "ച", roman: "cha" },
  { letter: "ഛ", roman: "chha" }, { letter: "ജ", roman: "ja" },
  { letter: "ഝ", roman: "jha" }, { letter: "ഞ", roman: "nya" },
  { letter: "ട", roman: "ṭa" }, { letter: "ഠ", roman: "ṭha" },
  { letter: "ഡ", roman: "ḍa" }, { letter: "ഢ", roman: "ḍha" },
  { letter: "ണ", roman: "ṇa" }, { letter: "ത", roman: "ta" },
  { letter: "ഥ", roman: "tha" }, { letter: "ദ", roman: "da" },
  { letter: "ധ", roman: "dha" }, { letter: "ന", roman: "na" },
  { letter: "പ", roman: "pa" }, { letter: "ഫ", roman: "pha" },
  { letter: "ബ", roman: "ba" }, { letter: "ഭ", roman: "bha" },
  { letter: "മ", roman: "ma" }, { letter: "യ", roman: "ya" },
  { letter: "ര", roman: "ra" }, { letter: "ല", roman: "la" },
  { letter: "വ", roman: "va" }, { letter: "ശ", roman: "śa" },
  { letter: "ഷ", roman: "ṣa" }, { letter: "സ", roman: "sa" },
  { letter: "ഹ", roman: "ha" }, { letter: "ള", roman: "ḷa" },
  { letter: "ഴ", roman: "ḻa" }, { letter: "റ", roman: "ṟa" },
];

const consonantRows = [
  { name: "Ka group", place: "Back of mouth", letters: ["ക", "ഖ", "ഗ", "ഘ", "ങ"] },
  { name: "Cha group", place: "Palate", letters: ["ച", "ഛ", "ജ", "ഝ", "ഞ"] },
  { name: "Retroflex Ta group", place: "Tongue curled back", letters: ["ട", "ഠ", "ഡ", "ഢ", "ണ"] },
  { name: "Dental Ta group", place: "Teeth", letters: ["ത", "ഥ", "ദ", "ധ", "ന"] },
  { name: "Pa group", place: "Lips", letters: ["പ", "ഫ", "ബ", "ഭ", "മ"] },
  { name: "Other consonants", letters: ["യ", "ര", "ല", "വ", "ശ", "ഷ", "സ", "ഹ", "ള", "ഴ", "റ"] },
];

const firstConsonantRow = consonantRows[0].letters;
const firstIndependentVowels = malayalamVowels.slice(0, 5).map((vowel) => vowel.letter);
const vowelModifierPracticeForms = ["കാ", "കി", "കീ", "കു", "കൂ"];
const doubleConsonantWords = ["അമ്മ", "കുട്ടി", "കല്ല്"];
const doubleConsonantExamples = [
  { word: doubleConsonantWords[0], doubled: "മ്മ", roman: "amma", meaning: "mother" },
  { word: doubleConsonantWords[1], doubled: "ട്ട", roman: "kutti", meaning: "child" },
  { word: doubleConsonantWords[2], doubled: "ല്ല", roman: "kallu", meaning: "stone" },
];

const scriptPracticeLessons = [
  {
    id: "consonant-grid-intro",
    type: "consonant-grid-practice",
    title: "How the consonant grid works",
    description: "Explore the pattern behind 25 Malayalam consonants.",
    icon: "🔠",
    practiceUnit: "letter",
    writeTargets: firstConsonantRow,
    activityCount: firstConsonantRow.length,
    activityLabel: "letters typed correctly",
    meta: "Alphabet concept · 5 letters · about 3 min",
  },
  {
    id: "independent-vowels",
    type: "independent-vowel-practice",
    title: "Stand-alone vowels",
    description: "Learn vowels that can be written on their own.",
    icon: "🔤",
    practiceUnit: "vowel",
    writeTargets: firstIndependentVowels,
    activityCount: firstIndependentVowels.length,
    activityLabel: "vowels typed correctly",
    meta: "Alphabet concept · 5 vowels · about 3 min",
  },
  {
    id: "vowel-modifiers",
    type: "vowel-modifier-practice",
    title: "Vowel modifiers on consonants",
    description: "See how a vowel sign changes a consonant's sound.",
    icon: "🔡",
    practiceUnit: "consonant form",
    writeTargets: vowelModifierPracticeForms,
    activityCount: vowelModifierPracticeForms.length,
    activityLabel: "consonant forms typed correctly",
    meta: "Alphabet concept · 5 forms · about 3 min",
  },
  {
    id: "double-consonants",
    type: "double-consonant-practice",
    title: "Double consonants",
    description: "Recognize and type common doubled consonants.",
    icon: "✍️",
    practiceUnit: "word",
    writeTargets: doubleConsonantExamples.map((example) => example.word),
    audioWords: doubleConsonantExamples.map((example) => example.word),
    activityCount: doubleConsonantExamples.length,
    activityLabel: "words typed correctly",
    meta: "Alphabet concept · 3 examples · about 2 min",
  },
];

const consonantGridColumns = [
  "Plain",
  "Breathy",
  "Voiced",
  "Voiced + breath",
  "Nasal",
];
const vowelModifiers = [
  { sign: "", label: "a · inherent", roman: "a" },
  { sign: "ാ", label: "aa", roman: "aa" },
  { sign: "ി", label: "i", roman: "i" },
  { sign: "ീ", label: "ii", roman: "ii" },
  { sign: "ു", label: "u", roman: "u" },
  { sign: "ൂ", label: "uu", roman: "uu" },
  { sign: "ൃ", label: "r̥", roman: "r̥" },
  { sign: "െ", label: "e", roman: "e" },
  { sign: "േ", label: "ee", roman: "ee" },
  { sign: "ൈ", label: "ai", roman: "ai" },
  { sign: "ൊ", label: "o", roman: "o" },
  { sign: "ോ", label: "oo", roman: "oo" },
  { sign: "ൗ", label: "au", roman: "au" },
  { sign: "്", label: "no vowel", roman: " (no vowel)" },
];
const keyboardExtras = ["ം", "ഃ", "ൺ", "ൻ", "ർ", "ൽ", "ൾ"];

const STORAGE_KEY = "nila-learning-progress-v1";
const app = document.querySelector("#app");
let progress = loadProgress();
let activeLesson = null;
let cardIndex = 0;
let questionIndex = 0;
let questionOrder = [];
let missedQuestionIndexes = new Set();
let retryRound = false;
let letterPracticeIndex = 0;
let scriptKeyboardOpen = false;
let correctAnswers = 0;
let matchedPairIndexes = new Set();
let matchingMeaningOrder = [];
let selectedMalayalamMatch = null;
let mayaConversationTurns = [];
let mayaCurrentReply = null;
let answerLocked = false;
let activeRecognition = null;
let activeRecognitionButton = null;
let activeRecognitionButtonLabel = "";
let activeUtterance = null;
let activeVoiceWait = null;
let activeAudio = null;
let strokeGuideDataPromise = null;
let activeStrokeGuideController = null;

function loadProgress() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { xp: 0, streak: 0, lastStudyDate: null, completedLessons: [] };
  const parsed = JSON.parse(saved);
  return {
    xp: Number.isFinite(parsed.xp) ? parsed.xp : 0,
    streak: Number.isFinite(parsed.streak) ? parsed.streak : 0,
    lastStudyDate: typeof parsed.lastStudyDate === "string" ? parsed.lastStudyDate : null,
    completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
  };
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  updateStats();
}

function updateStats() {
  document.querySelector("#streak-count").textContent = progress.streak;
  document.querySelector("#xp-count").textContent = `${progress.xp} XP`;
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

const REPORT_ISSUE_URL = "https://github.com/kerrylbubb/nila-malayalam-learning/issues/new";

function reportProblemMarkup(details) {
  const text = ["Course: Malayalam", `Lesson: ${activeLesson.title}`, ...details, "", "What is wrong:"].join("\n");
  const url = `${REPORT_ISSUE_URL}?title=${encodeURIComponent(`Malayalam question problem: ${activeLesson.title}`)}&body=${encodeURIComponent(text)}`;
  return `
    <details class="bug-report">
      <summary><span class="bug-report-ant" aria-hidden="true">🐜</span> Problem with this question? Tap the ant</summary>
      <div class="bug-report-options">
        <a class="button secondary" href="${escapeHtml(url)}" target="_blank" rel="noopener">Report on GitHub</a>
        <button class="button secondary" type="button" data-copy-report="${escapeHtml(text)}">Copy details</button>
      </div>
      <p class="privacy-note">GitHub reports need a free account and are public. Without one, copy the details and send them to whoever shared Nila with you.</p>
      <p class="pronunciation-feedback" data-copy-status aria-live="polite"></p>
    </details>`;
}

async function copyProblemReport(button) {
  const report = button.closest(".bug-report");
  const status = report.querySelector("[data-copy-status]");
  try {
    await navigator.clipboard.writeText(button.dataset.copyReport);
    status.textContent = "Copied. Paste it into a message and add what is wrong.";
  } catch {
    let fallback = report.querySelector("textarea");
    if (!fallback) {
      fallback = document.createElement("textarea");
      fallback.readOnly = true;
      fallback.rows = 6;
      fallback.value = button.dataset.copyReport;
      report.append(fallback);
    }
    fallback.select();
    status.textContent = "Copying is blocked here. Select the text below and copy it.";
  }
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-copy-report]");
  if (button) copyProblemReport(button);
});

function scriptKeyboardMarkup() {
  const keys = (characters, prefix = "") => characters.map((character) => `
    <button class="keyboard-key" type="button" data-key="${character}" lang="ml">${prefix}${character}</button>`).join("");
  const group = (title, buttons) => `
    <p class="keyboard-label">${title}</p>
    <div class="keyboard-keys" role="group" aria-label="${title}">${buttons}</div>`;
  return `
    <button class="button secondary" id="toggle-keyboard" type="button" aria-controls="script-keyboard"></button>
    <div class="script-keyboard" id="script-keyboard">
      <button class="keyboard-key keyboard-backspace" type="button" data-backspace>⌫ Delete</button>
      <div class="keyboard-scroll">
        ${group("Consonants", keys(malayalamConsonants.map((item) => item.letter)))}
        ${group("Vowel signs", keys(vowelModifiers.map((item) => item.sign).filter(Boolean), "◌"))}
        ${group("Vowels", keys(malayalamVowels.map((item) => item.letter)))}
        ${group("Other", keys(keyboardExtras))}
      </div>
    </div>
    <details class="keyboard-help">
      <summary>Add a Malayalam keyboard to your phone</summary>
      <p>A website can't install a keyboard for you, but it only takes a minute:</p>
      <p><strong>Android (Gboard):</strong> open Gboard settings → Languages → Add keyboard → Malayalam.</p>
      <p><strong>iPhone or iPad:</strong> Settings → General → Keyboard → Keyboards → Add New Keyboard → Malayalam.</p>
      <p>Then come back and tap the globe key (or hold the space bar) to switch. Hide Nila's keyboard above to use your own.</p>
    </details>`;
}

function wireScriptKeyboard(input) {
  const toggle = document.querySelector("#toggle-keyboard");
  const keyboard = document.querySelector("#script-keyboard");
  const update = () => {
    keyboard.hidden = !scriptKeyboardOpen;
    // Keeps the phone's keyboard from covering the in-app one.
    input.inputMode = scriptKeyboardOpen ? "none" : "text";
    toggle.textContent = scriptKeyboardOpen ? "⌨️ Hide Malayalam keyboard" : "⌨️ Show Malayalam keyboard";
    toggle.setAttribute("aria-expanded", String(scriptKeyboardOpen));
  };
  toggle.addEventListener("click", () => {
    scriptKeyboardOpen = !scriptKeyboardOpen;
    update();
  });
  keyboard.addEventListener("click", (event) => {
    const key = event.target.closest(".keyboard-key");
    if (!key || input.disabled) return;
    let { selectionStart: start, selectionEnd: end } = input;
    if ("backspace" in key.dataset && start === end) start = Math.max(0, start - 1);
    input.setRangeText(key.dataset.key || "", start, end, "end");
  });
  update();
}

function renderQuestionPrompt(prompt) {
  return escapeHtml(prompt).replace(/“([^”]+)”/g, (quotedText, phrase) => {
    if (!/[\u0D00-\u0D7F]/.test(phrase)) return quotedText;
    return `“<button class="prompt-malayalam-audio" type="button" lang="ml" data-prompt-audio="${escapeHtml(phrase)}" aria-label="Play Malayalam: ${escapeHtml(phrase)}">${phrase}</button>”`;
  });
}

function renderHome() {
  stopPronunciation();
  cancelStrokeGuideAnimation();
  activeLesson = null;
  const pathLessons = lessons.filter((lesson) => !lesson.callSimulation);
  const completedPathLessons = pathLessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
  const completedMatchingChallenges = matchingChallenges.filter((challenge) => progress.completedLessons.includes(challenge.id)).length;
  const completedScriptPractices = scriptPracticeLessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
  const totalCommonWords = pathLessons.reduce((total, lesson) => total + lesson.cards.length, 0);
  const learnedCommonWords = pathLessons
    .filter((lesson) => progress.completedLessons.includes(lesson.id))
    .reduce((total, lesson) => total + lesson.cards.length, 0);
  const callCompleted = progress.completedLessons.includes("small-talk-call");
  const pathItems = [
    ...scriptPracticeLessons,
    ...pathLessons.flatMap((lesson) => {
    const checkpoint = matchingChallenges.find((challenge) => challenge.afterLessonLevel === lesson.level);
    return checkpoint ? [lesson, checkpoint] : [lesson];
    }),
  ];
  app.innerHTML = `
    <section class="welcome">
      <p class="eyebrow">A little Malayalam, every day</p>
      <h1>നമസ്കാരം! Hello!</h1>
      <p>Meet the Malayalam script from your very first lesson.<br>Read each word first; use transliteration as a pronunciation guide.</p>
    </section>
    <article class="script-callout">
      <div>
        <h3>Explore Malayalam letters</h3>
        <p>Tap consonants, vowels, and vowel signs to hear each sound.</p>
      </div>
      <button class="button secondary" id="open-script-explorer" type="button">Explore script</button>
    </article>
    <section aria-labelledby="path-title">
      <div class="path-heading">
        <h2 id="path-title">Your learning path</h2>
        <span>${learnedCommonWords}/${totalCommonWords} common words · ${completedScriptPractices}/${scriptPracticeLessons.length} script lessons · ${completedPathLessons} of ${pathLessons.length} lessons · ${completedMatchingChallenges}/3 match checks</span>
      </div>
      <div class="lesson-list">
        ${pathItems.map((lesson) => {
          const completed = progress.completedLessons.includes(lesson.id);
          if (lesson.writeTargets) {
            return `
              <article class="lesson-tile">
                <span class="lesson-icon" aria-hidden="true">${lesson.icon}</span>
                <div>
                  <h3 class="lesson-title">${escapeHtml(lesson.title)}</h3>
                  <p class="lesson-meta">${escapeHtml(lesson.meta)}</p>
                </div>
                <button class="button lesson-start" data-lesson="${lesson.id}" aria-label="${completed ? "Review" : "Start"} ${escapeHtml(lesson.title)}">${completed ? "Review" : "Start"}</button>
              </article>
            `;
          }
          if (lesson.type === "matching") {
            return `
              <article class="lesson-tile matching-tile">
                <span class="lesson-icon" aria-hidden="true">${lesson.icon}</span>
                <div>
                  <h3 class="lesson-title">${escapeHtml(lesson.title)}</h3>
                  <p class="lesson-meta">Checkpoint after Level ${lesson.afterLessonLevel} · 6 word pairs · about 2 min</p>
                </div>
                <button class="button lesson-start" data-lesson="${lesson.id}" aria-label="${completed ? "Review" : "Start"} ${escapeHtml(lesson.title)}">${completed ? "Review" : "Start"}</button>
              </article>
            `;
          }
          return `
            <article class="lesson-tile">
              <span class="lesson-icon" aria-hidden="true">${lesson.icon}</span>
              <div>
                <h3 class="lesson-title">${escapeHtml(lesson.title)}</h3>
                <p class="lesson-meta">Level ${lesson.level} · ${lesson.cards.length} words · about 3 min</p>
              </div>
              <button class="button lesson-start" data-lesson="${lesson.id}" aria-label="${completed ? "Review" : "Start"} ${escapeHtml(lesson.title)}">${completed ? "Review" : "Start"}</button>
            </article>
          `;
        }).join("")}
      </div>
      <article class="script-callout call-callout">
        <div>
          <h3>Talk with Maya</h3>
          <p>Have a flexible voice chat about everyday topics. Maya responds to common intents in your speech.</p>
        </div>
        <button class="button secondary" id="open-small-talk-call" type="button">${callCompleted ? "Chat again" : "Start chat"}</button>
      </article>
    </section>`;

  app.querySelectorAll(".lesson-start").forEach((button) => {
    button.addEventListener("click", () => startLesson(button.dataset.lesson));
  });
  document.querySelector("#open-small-talk-call").addEventListener("click", () => startLesson("small-talk-call"));
  document.querySelector("#open-script-explorer").addEventListener("click", () => renderScriptExplorer());
}

function startLesson(lessonId) {
  activeLesson = lessons.find((lesson) => lesson.id === lessonId)
    || matchingChallenges.find((challenge) => challenge.id === lessonId)
    || scriptPracticeLessons.find((lesson) => lesson.id === lessonId);
  if (!activeLesson) return;
  cardIndex = 0;
  questionIndex = 0;
  questionOrder = activeLesson.questions?.map((_, index) => index) || [];
  missedQuestionIndexes = new Set();
  retryRound = false;
  correctAnswers = 0;
  letterPracticeIndex = 0;
  matchedPairIndexes = new Set();
  selectedMalayalamMatch = null;
  matchingMeaningOrder = activeLesson.matchingPairs
    ? shuffledIndexes(activeLesson.matchingPairs.length)
    : [];
  if (activeLesson.matchingPairs) renderMatchingChallenge();
  else if (activeLesson.type === "consonant-grid-practice") renderConsonantGridPractice();
  else if (activeLesson.type === "independent-vowel-practice") renderIndependentVowelPractice();
  else if (activeLesson.type === "vowel-modifier-practice") renderVowelModifierPractice();
  else if (activeLesson.type === "double-consonant-practice") renderDoubleConsonantPractice();
  else if (activeLesson.freeConversation) {
    mayaConversationTurns = [];
    mayaCurrentReply = mayaConversationContent.opening;
    renderMayaConversation();
  } else if (activeLesson.callSimulation) renderQuestion();
  else renderCard();
}

function shuffledIndexes(length) {
  const indexes = Array.from({ length }, (_, index) => index);
  for (let index = indexes.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [indexes[index], indexes[swapIndex]] = [indexes[swapIndex], indexes[index]];
  }
  return indexes;
}

function lessonProgressMarkup(step, total) {
  return `
    <div class="lesson-topline">
      <button class="back-button" id="exit-lesson" aria-label="Exit lesson">←</button>
      <div class="progress-track" role="progressbar" aria-label="Lesson progress" aria-valuenow="${step}" aria-valuemin="0" aria-valuemax="${total}">
        <div class="progress-fill" style="width:${Math.round(step / total * 100)}%"></div>
      </div>
      <span>${step}/${total}</span>
    </div>`;
}

function wireExit() {
  document.querySelector("#exit-lesson").addEventListener("click", renderHome);
}

function stopPronunciation() {
  if (activeAudio) {
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (activeVoiceWait) {
    const cancelVoiceWait = activeVoiceWait;
    activeVoiceWait = null;
    cancelVoiceWait();
  }
  if (activeRecognition) {
    const recognition = activeRecognition;
    activeRecognition = null;
    recognition.onresult = null;
    recognition.onerror = null;
    recognition.onend = null;
    recognition.abort();
  }
  restoreRecognitionButton();
  if (activeUtterance) {
    activeUtterance.onend = null;
    activeUtterance.onerror = null;
    activeUtterance = null;
  }
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function restoreRecognitionButton(button = activeRecognitionButton, buttonLabel = activeRecognitionButtonLabel) {
  if (!button) return;
  button.disabled = false;
  if (buttonLabel) button.textContent = buttonLabel;
  if (activeRecognitionButton === button) {
    activeRecognitionButton = null;
    activeRecognitionButtonLabel = "";
  }
}

function setPronunciationFeedback(message, state = "") {
  const feedback = document.querySelector("#pronunciation-feedback");
  if (!feedback) return;
  feedback.textContent = message;
  feedback.className = `pronunciation-feedback${state ? ` ${state}` : ""}`;
}

function findMalayalamVoice(synthesis) {
  return synthesis.getVoices().find((voice) => /^ml(?:[-_]|$)/i.test(voice.lang)) || null;
}

function waitForMalayalamVoice(synthesis) {
  const availableVoice = findMalayalamVoice(synthesis);
  if (availableVoice) return Promise.resolve(availableVoice);

  return new Promise((resolve) => {
    let timeoutId;
    const finish = (voice) => {
      synthesis.removeEventListener("voiceschanged", onVoicesChanged);
      window.clearTimeout(timeoutId);
      if (activeVoiceWait === cancelWait) activeVoiceWait = null;
      resolve(voice);
    };
    const onVoicesChanged = () => {
      const voice = findMalayalamVoice(synthesis);
      if (voice) finish(voice);
    };
    const cancelWait = () => finish(null);

    activeVoiceWait = cancelWait;
    synthesis.addEventListener("voiceschanged", onVoicesChanged);
    timeoutId = window.setTimeout(() => finish(findMalayalamVoice(synthesis)), 5000);
    onVoicesChanged();
  });
}

function speakMalayalam(text, setFeedback) {
  stopPronunciation();
  const generatedAudioPath = window.NILA_AUDIO?.[text];
  if (generatedAudioPath) {
    const audio = new Audio(generatedAudioPath);
    activeAudio = audio;
    audio.onended = () => {
      if (activeAudio !== audio) return;
      activeAudio = null;
      setFeedback("Generated Malayalam pronunciation played.");
    };
    audio.onerror = () => {
      if (activeAudio !== audio) return;
      activeAudio = null;
      setFeedback("Couldn't load the generated Malayalam audio. Check the audio file and manifest.", "error");
    };
    setFeedback("Playing generated Malayalam pronunciation…");
    audio.play().catch((error) => {
      if (activeAudio !== audio) return;
      activeAudio = null;
      setFeedback(`Couldn't play the generated audio (${error.name}).`, "error");
    });
    return;
  }

  const SpeechUtterance = window.SpeechSynthesisUtterance;
  if (!window.speechSynthesis || !SpeechUtterance) {
    setFeedback("No generated audio or browser speech is available. Run python3 generate_audio.py.", "error");
    return;
  }

  const utterance = new SpeechUtterance(text);
  activeUtterance = utterance;
  utterance.rate = 0.82;
  setFeedback("Looking for a Malayalam voice…");
  waitForMalayalamVoice(window.speechSynthesis).then((malayalamVoice) => {
    if (activeUtterance !== utterance) return;
    if (!malayalamVoice) {
      activeUtterance = null;
      setFeedback("Chrome doesn't expose a Malayalam voice here. Run python3 generate_audio.py to use eSpeak NG audio.", "error");
      return;
    }

    utterance.voice = malayalamVoice;
    utterance.lang = malayalamVoice.lang;
    utterance.onend = () => {
      if (activeUtterance !== utterance) return;
      activeUtterance = null;
      setFeedback("Pronunciation played.");
    };
    utterance.onerror = () => {
      if (activeUtterance !== utterance) return;
      activeUtterance = null;
      setFeedback("Couldn't play the Malayalam voice. Check your device's speech settings.", "error");
    };
    setFeedback(`Using ${malayalamVoice.name} (${malayalamVoice.lang})…`);
    try {
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      activeUtterance = null;
      setFeedback(`Couldn't start audio playback (${error.name}).`, "error");
    }
  }).catch((error) => {
    if (activeUtterance !== utterance) return;
    activeUtterance = null;
    setFeedback(`Couldn't load Malayalam voices (${error.name}).`, "error");
  });
}

function playPronunciation(card) {
  speakMalayalam(card.word, setPronunciationFeedback);
}

function setScriptFeedback(message, state = "") {
  const feedback = document.querySelector("#script-feedback");
  if (!feedback) return;
  feedback.textContent = message;
  feedback.className = `script-feedback${state ? ` ${state}` : ""}`;
}

function renderScriptExplorer(selectedConsonant = malayalamConsonants[0], playSelection = false) {
  stopPronunciation();
  activeLesson = null;
  const modifierForms = vowelModifiers.map((modifier) => {
    const form = selectedConsonant.letter + modifier.sign;
    const roman = selectedConsonant.roman.slice(0, -1) + modifier.roman;
    return `
      <button class="syllable-choice" type="button" data-form="${escapeHtml(form)}" aria-label="Play ${escapeHtml(form)} ${escapeHtml(roman)}">
        <span class="syllable-letter" lang="ml">${escapeHtml(form)}</span>
        <span class="syllable-roman">${escapeHtml(roman)}</span>
      </button>`;
  }).join("");

  app.innerHTML = `
    <section class="script-explorer">
      <div class="script-heading">
        <button class="back-button" id="script-back" aria-label="Back to learning path">←</button>
        <div>
          <p class="eyebrow">Listen and explore</p>
          <h1>Malayalam letters</h1>
        </div>
      </div>
      <p class="script-intro">Tap a consonant to hear its basic sound, then tap a form below to hear it with a vowel sign. The base consonant has an inherent “a” sound; <span lang="ml">്</span> removes that vowel.</p>
      <section class="script-section" aria-labelledby="vowels-title">
        <h2 id="vowels-title">Independent vowels</h2>
        <div class="letter-grid">
          ${malayalamVowels.map((vowel) => `
            <button class="letter-choice" type="button" data-vowel="${escapeHtml(vowel.letter)}" aria-label="Play ${escapeHtml(vowel.letter)} ${escapeHtml(vowel.roman)}">
              <span class="letter-glyph" lang="ml">${escapeHtml(vowel.letter)}</span>
              <span class="letter-roman">${escapeHtml(vowel.roman)}</span>
            </button>`).join("")}
        </div>
      </section>
      <section class="script-section" aria-labelledby="consonants-title">
        <h2 id="consonants-title">Consonants</h2>
        <div class="consonant-grid">
          ${consonantRows.map((row) => `
            <div class="consonant-row" role="group" aria-label="${escapeHtml(row.name)}">
              ${row.letters.map((letter) => {
                const consonant = malayalamConsonants.find((item) => item.letter === letter);
                if (!consonant) return "";
                return `
                  <button class="letter-choice${consonant === selectedConsonant ? " selected" : ""}" type="button" data-consonant="${escapeHtml(consonant.letter)}" aria-pressed="${consonant === selectedConsonant}">
                    <span class="letter-glyph" lang="ml">${escapeHtml(consonant.letter)}</span>
                    <span class="letter-roman">${escapeHtml(consonant.roman)}</span>
                  </button>`;
              }).join("")}
            </div>`).join("")}
        </div>
      </section>
      <section class="script-section" aria-labelledby="forms-title">
        <h2 id="forms-title">Forms of <span lang="ml">${escapeHtml(selectedConsonant.letter)}</span></h2>
        <div class="letter-grid syllable-grid">${modifierForms}</div>
      </section>
      <p class="script-feedback" id="script-feedback" aria-live="polite"></p>
      <p class="script-note">Generated eSpeak NG audio is used when available; otherwise playback requires a Malayalam voice exposed by your browser.</p>
    </section>`;

  document.querySelector("#script-back").addEventListener("click", renderHome);
  app.querySelectorAll("[data-vowel]").forEach((button) => {
    button.addEventListener("click", () => speakMalayalam(button.dataset.vowel, setScriptFeedback));
  });
  app.querySelectorAll("[data-consonant]").forEach((button) => {
    button.addEventListener("click", () => {
      const consonant = malayalamConsonants.find((item) => item.letter === button.dataset.consonant);
      if (!consonant) return;
      renderScriptExplorer(consonant, true);
    });
  });
  app.querySelectorAll("[data-form]").forEach((button) => {
    button.addEventListener("click", () => speakMalayalam(button.dataset.form, setScriptFeedback));
  });
  if (playSelection) {
    app.querySelector(`[data-consonant="${selectedConsonant.letter}"]`).focus();
    speakMalayalam(selectedConsonant.letter, setScriptFeedback);
  }
}

function renderConsonantGridPractice() {
  stopPronunciation();
  app.innerHTML = `
    <section class="script-explorer script-lesson">
      ${lessonProgressMarkup(1, activeLesson.activityCount)}
      <p class="eyebrow">Beginning script lesson</p>
      <h1>The Malayalam consonant grid</h1>
      <p class="script-intro">The first 25 consonants form a five-by-five grid. Each row uses a different part of the mouth: back, palate, curled tongue, teeth, then lips. Across a row, the sound changes in a pattern.</p>
      <p class="script-intro">Across a row, the first two sounds are unvoiced (without or with a puff of air); the next two are voiced (without or with a puff); the last is nasal. Tap any letter to hear it.</p>
      <div class="consonant-learning-grid">
        <table>
          <thead>
            <tr>
              <th scope="col">Mouth position</th>
              ${consonantGridColumns.map((column) => `<th scope="col">${escapeHtml(column)}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${consonantRows.slice(0, 5).map((row) => `
              <tr>
                <th scope="row">${escapeHtml(row.place)}</th>
                ${row.letters.map((letter) => `
                  <td><button class="grid-letter-button" type="button" data-grid-letter="${escapeHtml(letter)}" lang="ml" aria-label="Hear ${escapeHtml(letter)}">${escapeHtml(letter)}</button></td>
                `).join("")}
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <p class="script-feedback" id="grid-feedback" aria-live="polite"></p>
      <p class="script-note">The remaining consonants do not fit this five-by-five pattern and are grouped separately.</p>
      <div class="script-lesson-actions">
        <button class="button" id="start-grid-writing" type="button">Practice these letters</button>
      </div>
    </section>`;
  wireExit();
  app.querySelectorAll("[data-grid-letter]").forEach((button) => button.addEventListener("click", () => {
    speakMalayalam(button.dataset.gridLetter, (message, state = "") => {
      const feedback = document.querySelector("#grid-feedback");
      if (!feedback) return;
      feedback.textContent = message;
      feedback.className = `script-feedback${state === "error" ? " error" : ""}`;
    });
  }));
  document.querySelector("#start-grid-writing").addEventListener("click", startScriptWritingPractice);
}

function wireScriptPracticeAudio(feedbackId) {
  app.querySelectorAll("[data-practice-audio]").forEach((button) => {
    button.addEventListener("click", () => {
      speakMalayalam(button.dataset.practiceAudio, (message, state = "") => {
        const feedback = document.querySelector(`#${feedbackId}`);
        if (!feedback) return;
        feedback.textContent = message;
        feedback.className = `script-feedback${state === "error" ? " error" : ""}`;
      });
    });
  });
}

function renderIndependentVowelPractice() {
  stopPronunciation();
  app.innerHTML = `
    <section class="script-explorer script-lesson">
      ${lessonProgressMarkup(1, activeLesson.activityCount)}
      <p class="eyebrow">Beginning script lesson</p>
      <h1>Stand-alone vowels</h1>
      <p class="script-intro">These are full vowel letters. Use a stand-alone vowel when the vowel begins a syllable, rather than attaching a sign to a consonant. Tap a vowel to hear it.</p>
      <div class="letter-grid independent-vowel-grid">
        ${malayalamVowels.map((vowel) => `
          <button class="letter-choice" type="button" data-practice-audio="${escapeHtml(vowel.letter)}" lang="ml" aria-label="Hear ${escapeHtml(vowel.letter)}">
            <span class="letter-glyph">${escapeHtml(vowel.letter)}</span>
          </button>
        `).join("")}
      </div>
      <p class="script-feedback" id="vowel-feedback" aria-live="polite"></p>
      <p class="script-note">The chart shows the full vowel set. Practice starts with five familiar vowels.</p>
      <div class="script-lesson-actions">
        <button class="button" id="start-vowel-writing" type="button">Practice these vowels</button>
      </div>
    </section>`;
  wireExit();
  wireScriptPracticeAudio("vowel-feedback");
  document.querySelector("#start-vowel-writing").addEventListener("click", startScriptWritingPractice);
}

function renderVowelModifierPractice() {
  stopPronunciation();
  const forms = [
    { form: "ക", sign: "No added sign", sound: "a" },
    ...vowelModifiers.slice(1, -1).map((modifier) => ({
      form: `ക${modifier.sign}`,
      sign: modifier.sign,
      sound: modifier.roman,
    })),
  ];
  app.innerHTML = `
    <section class="script-explorer script-lesson">
      ${lessonProgressMarkup(1, activeLesson.activityCount)}
      <p class="eyebrow">Beginning script lesson</p>
      <h1>Vowel signs change a consonant</h1>
      <p class="script-intro">A consonant such as <span lang="ml">ക</span> has an inherent “a” vowel. Add a vowel sign to change that sound: the consonant and sign combine into one written form. Some signs appear to the left or around the consonant when rendered.</p>
      <div class="letter-grid modifier-form-grid">
        ${forms.map((item) => `
          <button class="syllable-choice" type="button" data-practice-audio="${escapeHtml(item.form)}" lang="ml" aria-label="Hear ${escapeHtml(item.form)}">
            <span class="syllable-letter">${escapeHtml(item.form)}</span>
            <span class="letter-roman">${escapeHtml(item.sound)} · ${escapeHtml(item.sign)}</span>
          </button>
        `).join("")}
      </div>
      <p class="script-feedback" id="modifier-feedback" aria-live="polite"></p>
      <div class="script-lesson-actions">
        <button class="button" id="start-modifier-writing" type="button">Practice these forms</button>
      </div>
    </section>`;
  wireExit();
  wireScriptPracticeAudio("modifier-feedback");
  document.querySelector("#start-modifier-writing").addEventListener("click", startScriptWritingPractice);
}

function renderDoubleConsonantPractice() {
  stopPronunciation();
  app.innerHTML = `
    <section class="script-explorer script-lesson">
      ${lessonProgressMarkup(1, activeLesson.activityCount)}
      <p class="eyebrow">Beginning script lesson</p>
      <h1>Double consonants</h1>
      <p class="script-intro">Malayalam can hold a consonant sound longer by doubling it. In writing, the first consonant is joined to the next with a virama. Tap each example to hear the word.</p>
      <div class="double-consonant-list">
        ${doubleConsonantExamples.map((example) => `
          <button class="double-consonant-example" type="button" data-practice-audio="${escapeHtml(example.word)}" lang="ml" aria-label="Hear ${escapeHtml(example.word)}, meaning ${escapeHtml(example.meaning)}">
            <span class="double-consonant-word">${escapeHtml(example.word.slice(0, example.word.indexOf(example.doubled)))}<strong>${escapeHtml(example.doubled)}</strong>${escapeHtml(example.word.slice(example.word.indexOf(example.doubled) + example.doubled.length))}</span>
            <span class="double-consonant-meaning">${escapeHtml(example.meaning)}</span>
          </button>
        `).join("")}
      </div>
      <p class="script-feedback" id="double-feedback" aria-live="polite"></p>
      <p class="script-note">Type each whole example word in the practice step; the check confirms the characters, not handwriting.</p>
      <div class="script-lesson-actions">
        <button class="button" id="start-double-writing" type="button">Practice these words</button>
      </div>
    </section>`;
  wireExit();
  wireScriptPracticeAudio("double-feedback");
  document.querySelector("#start-double-writing").addEventListener("click", startScriptWritingPractice);
}

function startScriptWritingPractice() {
  letterPracticeIndex = 0;
  renderLetterWritingPractice();
}

function renderLetterWritingPractice() {
  stopPronunciation();
  cancelStrokeGuideAnimation();
  const targets = activeLesson.writeTargets;
  const target = targets[letterPracticeIndex];
  const unit = activeLesson.practiceUnit;
  const isLastLetter = letterPracticeIndex === targets.length - 1;
  const showStrokeGuide = activeLesson.supportsStrokeGuides !== false;
  const strokeTarget = unit === "word"
    ? doubleConsonantExamples.find((example) => example.word === target)?.doubled || target
    : target;
  const writingInstructions = unit === "word"
    ? showStrokeGuide
      ? "Type the full word. Show strokes traces the doubled consonant; use Say it to check pronunciation."
      : "Type the full word. Use Say it to check pronunciation."
    : "Typing is optional. Enter it to practice, or tap Next to continue without typing.";
  const strokeGuideMarkup = `
        <div class="letter-writing-controls">
          ${showStrokeGuide ? '<button class="button secondary" id="show-writing-stroke" type="button">✍️ Show strokes</button>' : ""}
          <button class="button secondary" id="hear-writing-target" type="button">🔊 Hear it</button>
          <button class="button secondary" id="say-writing-target" type="button">🎙️ Say it</button>
        </div>
        ${showStrokeGuide ? `
        <div class="letter-stroke-stage" id="letter-stroke-stage" hidden></div>
        <p class="script-feedback letter-stroke-feedback" id="letter-stroke-feedback" aria-live="polite"></p>
        <p class="letter-stroke-attribution"><a href="./THIRD-PARTY-NOTICES.txt">Stroke guide data attribution and license</a></p>` : ""}`;
  app.innerHTML = `
    <section class="script-explorer script-lesson">
      ${lessonProgressMarkup(letterPracticeIndex + 1, targets.length)}
      <p class="eyebrow">Practice · ${letterPracticeIndex + 1} of ${targets.length} ${escapeHtml(unit)}s</p>
      <h1>Type this Malayalam ${escapeHtml(unit)}</h1>
      <p class="script-intro">${writingInstructions}</p>
      <div class="letter-writing-card">
        <span class="letter-writing-target" lang="ml">${escapeHtml(target)}</span>
        ${strokeGuideMarkup || '<button class="button secondary" id="hear-writing-target" type="button">🔊 Hear it</button>'}
      </div>
      <form class="letter-writing-form" id="letter-writing-form">
        <label for="letter-input">Type the text exactly</label>
        <input id="letter-input" name="letter" type="text" lang="ml" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="മലയാളം" aria-describedby="letter-writing-feedback">
        <button class="button" id="check-letter" type="submit">Check</button>
      </form>
      <p class="script-feedback" id="letter-writing-feedback" aria-live="polite"></p>
      ${scriptKeyboardMarkup()}
      <p class="pronunciation-feedback" id="letter-pronunciation-feedback" aria-live="polite"></p>
      <p class="privacy-note letter-pronunciation-note">This is an approximate speech-recognition check, not a score. Your browser may process microphone audio; Nila doesn't store recordings.</p>
      <p class="script-note">This checks that you entered the correct text; it cannot judge handwriting or stroke shape.</p>
      <div class="script-lesson-actions">
        <button class="button" id="next-writing-letter" type="button" ${unit === "word" ? "disabled" : ""}>${isLastLetter ? "Finish lesson" : "Next"}</button>
      </div>
      ${reportProblemMarkup([`Typing practice: ${target}`])}
    </section>`;
  wireExit();

  const input = document.querySelector("#letter-input");
  wireScriptKeyboard(input);
  const checkButton = document.querySelector("#check-letter");
  const feedback = document.querySelector("#letter-writing-feedback");
  const strokeButton = document.querySelector("#show-writing-stroke");
  if (strokeButton) {
    strokeButton.addEventListener("click", () => {
      showWritingStrokeOrder(
        strokeTarget,
        document.querySelector("#letter-stroke-stage"),
        document.querySelector("#letter-stroke-feedback"),
        strokeButton,
      );
    });
  }
  const sayButton = document.querySelector("#say-writing-target");
  if (sayButton) {
    const speechFeedback = document.querySelector("#letter-pronunciation-feedback");
    const roman = scriptPracticeRoman(target, unit);
    sayButton.addEventListener("click", () => {
      listenForPronunciation(
        { word: target, roman },
        {
          button: sayButton,
          buttonLabel: "🎙️ Say it",
          instruction: "Say this Malayalam sound now…",
          setFeedback: (message, state = "") => {
            speechFeedback.textContent = message;
            speechFeedback.className = `pronunciation-feedback${state ? ` ${state}` : ""}`;
          },
        },
      );
    });
  }
  document.querySelector("#hear-writing-target").addEventListener("click", () => {
    speakMalayalam(target, (message) => {
      feedback.textContent = message;
      feedback.className = "script-feedback";
    });
  });
  document.querySelector("#letter-writing-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (input.value.trim().normalize("NFC") === target) {
      correctAnswers += 1;
      input.disabled = true;
      checkButton.disabled = true;
      feedback.textContent = `Correct! You typed ${target}.`;
      feedback.className = "script-feedback success";
      document.querySelector("#next-writing-letter").disabled = false;
    } else {
      feedback.textContent = `Not quite. Enter ${target} exactly, then try again.`;
      feedback.className = "script-feedback error";
      input.focus();
    }
  });
  document.querySelector("#next-writing-letter").addEventListener("click", () => {
    if (isLastLetter) {
      finishLesson();
      return;
    }
    letterPracticeIndex += 1;
    renderLetterWritingPractice();
  });
}

function cancelStrokeGuideAnimation() {
  activeStrokeGuideController?.abort();
  activeStrokeGuideController = null;
}

function scriptPracticeRoman(target, unit) {
  if (unit === "letter") {
    return malayalamConsonants.find((consonant) => consonant.letter === target)?.roman || "";
  }
  if (unit === "vowel") {
    return malayalamVowels.find((vowel) => vowel.letter === target)?.roman || "";
  }
  if (unit === "consonant form") {
    const consonant = malayalamConsonants.find((item) => target.startsWith(item.letter));
    const modifier = vowelModifiers.find((item) => item.sign && target.endsWith(item.sign));
    if (consonant && modifier) return `${consonant.roman.slice(0, -1)}${modifier.roman}`;
  }
  if (unit === "word") {
    return doubleConsonantExamples.find((example) => example.word === target)?.roman || "";
  }
  return "";
}

function loadStrokeGuideData() {
  if (!strokeGuideDataPromise) {
    strokeGuideDataPromise = fetch("./stroke-guide-data.json")
      .then((response) => {
        if (!response.ok) throw new Error(`Failed to load stroke guide data (${response.status}).`);
        return response.json();
      })
      .then((data) => {
        if (!data || typeof data !== "object" || Array.isArray(data)) {
          throw new Error("Stroke guide data has an invalid format.");
        }
        return data;
      })
      .catch((error) => {
        strokeGuideDataPromise = null;
        throw error;
      });
  }
  return strokeGuideDataPromise;
}

async function showWritingStrokeOrder(target, stage, feedback, button) {
  stopPronunciation();
  cancelStrokeGuideAnimation();
  const controller = new AbortController();
  activeStrokeGuideController = controller;
  const { signal } = controller;
  button.disabled = true;
  stage.hidden = false;
  stage.replaceChildren();
  feedback.className = "script-feedback letter-stroke-feedback";
  feedback.textContent = "Preparing the stroke guide...";

  try {
    const strokeData = await loadStrokeGuideData();
    if (signal.aborted) return;
    const entry = strokeData[target];
    if (!entry || !Array.isArray(entry.strokes) || entry.strokes.length === 0) {
      throw new Error(`No stroke-order data is available for ${target}.`);
    }

    const svgNamespace = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNamespace, "svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `Stroke-by-stroke writing guide for ${target}`);
    svg.setAttribute("viewBox", "0 0 2048 2048");
    const group = document.createElementNS(svgNamespace, "g");
    const paths = entry.strokes.map((stroke) => {
      if (typeof stroke.d !== "string" || !stroke.d) {
        throw new Error(`Stroke data for ${target} contains an invalid path.`);
      }
      const path = document.createElementNS(svgNamespace, "path");
      path.setAttribute("d", stroke.d);
      path.setAttribute("class", "letter-stroke-path");
      group.appendChild(path);
      return path;
    });
    svg.appendChild(group);
    stage.replaceChildren(svg);

    const bounds = group.getBBox();
    if (!Number.isFinite(bounds.x) || bounds.width <= 0 || bounds.height <= 0) {
      throw new Error(`Stroke data for ${target} could not be measured.`);
    }
    const padding = 150;
    svg.setAttribute(
      "viewBox",
      `${bounds.x - padding} ${bounds.y - padding} ${bounds.width + padding * 2} ${bounds.height + padding * 2}`,
    );

    const stylus = document.createElementNS(svgNamespace, "circle");
    stylus.setAttribute("class", "letter-stroke-tip");
    stylus.setAttribute("r", "34");
    stylus.setAttribute("opacity", "0");
    svg.appendChild(stylus);

    const strokeLengths = paths.map((path) => {
      const length = path.getTotalLength();
      if (length > 0) {
        path.setAttribute("stroke-dasharray", `${length}`);
        path.setAttribute("stroke-dashoffset", `${length}`);
      }
      return length;
    });
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    feedback.textContent = `Drawing ${target} in stroke order...`;
    for (const [index, path] of paths.entries()) {
      if (signal.aborted) return;
      const length = strokeLengths[index];
      if (length <= 0) continue;
      const duration = reducedMotion ? 0 : Math.max(180, Math.min(900, length / 6));
      await animateStrokePath(path, stylus, length, duration, signal);
    }
    if (signal.aborted) return;
    stylus.setAttribute("opacity", "0");
    feedback.className = "script-feedback letter-stroke-feedback success";
    feedback.textContent = "Stroke order complete. Tap the button again to replay.";
  } catch (error) {
    if (!signal.aborted) {
      console.error("Could not show the Malayalam stroke guide.", error);
      feedback.className = "script-feedback letter-stroke-feedback error";
      feedback.textContent = "The stroke guide could not be loaded. Please try again.";
    }
  } finally {
    if (activeStrokeGuideController === controller) activeStrokeGuideController = null;
    if (!signal.aborted) button.disabled = false;
  }
}

function animateStrokePath(path, stylus, length, duration, signal) {
  const startPoint = path.getPointAtLength(0);
  stylus.setAttribute("cx", `${startPoint.x}`);
  stylus.setAttribute("cy", `${startPoint.y}`);
  stylus.setAttribute("opacity", "1");
  if (duration === 0) {
    path.setAttribute("stroke-dashoffset", "0");
    const endPoint = path.getPointAtLength(length);
    stylus.setAttribute("cx", `${endPoint.x}`);
    stylus.setAttribute("cy", `${endPoint.y}`);
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    let frameId = 0;
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      signal.removeEventListener("abort", onAbort);
      resolve();
    };
    const onAbort = () => {
      cancelAnimationFrame(frameId);
      finish();
    };
    signal.addEventListener("abort", onAbort, { once: true });
    const startTime = performance.now();
    const drawFrame = (now) => {
      if (signal.aborted) {
        onAbort();
        return;
      }
      const progress = Math.min(1, (now - startTime) / duration);
      path.setAttribute("stroke-dashoffset", `${length * (1 - progress)}`);
      const point = path.getPointAtLength(length * progress);
      stylus.setAttribute("cx", `${point.x}`);
      stylus.setAttribute("cy", `${point.y}`);
      if (progress < 1) frameId = requestAnimationFrame(drawFrame);
      else finish();
    };
    frameId = requestAnimationFrame(drawFrame);
  });
}

function normalizeSpeechText(text) {
  return text.normalize("NFC").toLocaleLowerCase().replace(/[\s.,!?;:।]/g, "");
}

function listenForPronunciation(card, options = {}) {
  const button = options.button || document.querySelector("#practice-pronunciation");
  const setFeedback = options.setFeedback || setPronunciationFeedback;
  const buttonLabel = options.buttonLabel || "🎙️ Try saying it";
  const instruction = options.instruction || "Say the Malayalam word now…";
  const onMatch = options.onMatch || (() => {});
  const onTranscript = options.onTranscript;
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    setFeedback("Speech recognition isn't supported in this browser. Try another browser or device with Malayalam speech recognition.", "error");
    return;
  }
  if (!window.isSecureContext) {
    setFeedback("Microphone practice requires HTTPS or localhost.", "error");
    return;
  }

  stopPronunciation();
  const recognition = new Recognition();
  recognition.lang = "ml-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;
  activeRecognition = recognition;

  button.disabled = true;
  button.textContent = "Listening…";
  activeRecognitionButton = button;
  activeRecognitionButtonLabel = buttonLabel;
  setFeedback(instruction);

  recognition.onresult = (event) => {
    if (activeRecognition !== recognition) return;
    const alternatives = Array.from(event.results[0], (result) => result.transcript);
    const heard = alternatives[0] || "";
    if (onTranscript) {
      activeRecognition = null;
      restoreRecognitionButton(button, buttonLabel);
      if (!heard) {
        setFeedback("No clear speech was recognized. Try again.", "error");
        return;
      }
      onTranscript(heard);
      return;
    }
    const expected = [card.word, card.roman]
      .filter(Boolean)
      .map(normalizeSpeechText);
    const matches = alternatives.some((alternative) => expected.includes(normalizeSpeechText(alternative)));
    activeRecognition = null;
    restoreRecognitionButton(button, buttonLabel);
    if (matches) onMatch();
    setFeedback(
      matches
        ? `The browser recognized “${heard}”. Nice!`
        : heard
          ? `The browser heard “${heard}”. It didn't match exactly—try again.`
          : "No clear word was recognized. Try again.",
      matches ? "success" : "error",
    );
  };
  recognition.onerror = (event) => {
    if (activeRecognition !== recognition) return;
    activeRecognition = null;
    restoreRecognitionButton(button, buttonLabel);
    const messages = {
      "not-allowed": "Microphone permission was denied. Allow microphone access in your browser settings.",
      "service-not-allowed": "The browser's speech recognition service isn't available.",
      "no-speech": "No speech was detected. Try again and speak clearly.",
      "audio-capture": "No microphone could be accessed.",
      network: "Speech recognition needs a network connection in this browser.",
      "language-not-supported": "Malayalam speech recognition isn't supported by this browser.",
    };
    setFeedback(messages[event.error] || "Speech recognition failed. Please try again.", "error");
  };
  recognition.onend = () => {
    if (activeRecognition !== recognition) return;
    activeRecognition = null;
    restoreRecognitionButton(button, buttonLabel);
    setFeedback("No clear word was recognized. Try again.", "error");
  };

  try {
    recognition.start();
  } catch (error) {
    activeRecognition = null;
    restoreRecognitionButton(button, buttonLabel);
    setFeedback(`Couldn't start microphone practice (${error.name}).`, "error");
  }
}

function renderCard() {
  stopPronunciation();
  const card = activeLesson.cards[cardIndex];
  const totalSteps = activeLesson.cards.length + activeLesson.questions.length;
  app.innerHTML = `
    <section class="lesson-screen">
      ${lessonProgressMarkup(cardIndex + 1, totalSteps)}
      <p class="eyebrow">${escapeHtml(activeLesson.title)} · New word</p>
      <h1 class="lesson-prompt">Read this in Malayalam</h1>
      <article class="word-card">
        <p class="word-malayalam" lang="ml">${escapeHtml(card.word)}</p>
        <p class="word-roman">${escapeHtml(card.roman)}</p>
        <p class="word-meaning">${escapeHtml(card.meaning)}</p>
        <div class="pronunciation-controls">
          <button class="button secondary" id="play-pronunciation" type="button">🔊 Hear it</button>
          <button class="button secondary" id="practice-pronunciation" type="button">🎙️ Try saying it</button>
        </div>
        <p class="pronunciation-feedback" id="pronunciation-feedback" aria-live="polite"></p>
        <p class="privacy-note">This is an approximate browser speech-recognition check, not a pronunciation score. Your browser may process microphone audio with its speech service; Nila doesn't store recordings.</p>
      </article>
      <div class="lesson-footer"><button class="button" id="next-card">${cardIndex === activeLesson.cards.length - 1 ? "Practice these words" : "Got it"}</button></div>
    </section>`;
  wireExit();
  document.querySelector("#play-pronunciation").addEventListener("click", () => playPronunciation(card));
  document.querySelector("#practice-pronunciation").addEventListener("click", () => listenForPronunciation(card));
  document.querySelector("#next-card").addEventListener("click", () => {
    if (cardIndex < activeLesson.cards.length - 1) {
      cardIndex += 1;
      renderCard();
    } else {
      renderQuestion();
    }
  });
}

function renderMatchingChallenge() {
  stopPronunciation();
  const pairs = activeLesson.matchingPairs;
  const total = pairs.length;
  const matched = matchedPairIndexes.size;
  const leftChoices = pairs.map((pair, index) => `
    <button class="match-option malayalam${matchedPairIndexes.has(index) ? " matched" : ""}${selectedMalayalamMatch === index ? " selected" : ""}"
      type="button" data-malayalam-match="${index}" lang="ml" ${matchedPairIndexes.has(index) ? "disabled" : ""}>
      ${escapeHtml(pair.malayalam)}
    </button>
  `).join("");
  const rightChoices = matchingMeaningOrder.map((index) => `
    <button class="match-option${matchedPairIndexes.has(index) ? " matched" : ""}"
      type="button" data-meaning-match="${index}" ${matchedPairIndexes.has(index) ? "disabled" : ""}>
      ${escapeHtml(pairs[index].meaning)}
    </button>
  `).join("");

  app.innerHTML = `
    <section class="lesson-screen matching-screen">
      ${lessonProgressMarkup(matched + 1, total)}
      <p class="eyebrow">Review checkpoint · ${escapeHtml(activeLesson.title)}</p>
      <h1 class="quiz-question">Match each Malayalam word with its meaning</h1>
      <p class="matching-count" id="matching-count">${matched} of ${total} pairs matched</p>
      <div class="matching-board">
        <section class="matching-column" aria-labelledby="malayalam-matches-title">
          <h2 id="malayalam-matches-title">Malayalam</h2>
          <div class="matching-options" role="group" aria-label="Malayalam words">${leftChoices}</div>
        </section>
        <section class="matching-column" aria-labelledby="meaning-matches-title">
          <h2 id="meaning-matches-title">Meaning</h2>
          <div class="matching-options" role="group" aria-label="English meanings">${rightChoices}</div>
        </section>
      </div>
      <p class="feedback" id="match-feedback" aria-live="polite">Select a Malayalam word, then choose its meaning.</p>
      ${reportProblemMarkup(["Matching pairs:", ...pairs.map((pair) => `${pair.malayalam} = ${pair.meaning}`)])}
    </section>`;
  wireExit();

  app.querySelectorAll("[data-malayalam-match]").forEach((button) => {
    button.addEventListener("click", () => {
      app.querySelectorAll(".match-option.incorrect").forEach((incorrect) => {
        incorrect.classList.remove("incorrect");
      });
      app.querySelectorAll("[data-malayalam-match].selected").forEach((selected) => {
        selected.classList.remove("selected");
      });
      selectedMalayalamMatch = Number(button.dataset.malayalamMatch);
      button.classList.add("selected");
      const feedback = document.querySelector("#match-feedback");
      feedback.className = "feedback";
      feedback.textContent = "Now choose its English meaning.";
      speakMalayalam(pairs[selectedMalayalamMatch].malayalam, (message, state = "") => {
        feedback.textContent = message;
        feedback.className = `feedback${state === "error" ? " try-again" : ""}`;
      });
    });
  });

  app.querySelectorAll("[data-meaning-match]").forEach((button) => {
    button.addEventListener("click", () => {
      const feedback = document.querySelector("#match-feedback");
      if (selectedMalayalamMatch === null) {
        feedback.className = "feedback try-again";
        feedback.textContent = "Choose a Malayalam word first.";
        return;
      }

      const meaningIndex = Number(button.dataset.meaningMatch);
      if (selectedMalayalamMatch !== meaningIndex) {
        app.querySelectorAll(".match-option.incorrect").forEach((incorrect) => {
          incorrect.classList.remove("incorrect");
        });
        app.querySelector(`[data-malayalam-match="${selectedMalayalamMatch}"]`).classList.add("incorrect");
        button.classList.add("incorrect");
        feedback.className = "feedback try-again";
        feedback.textContent = "Not that pair. Try another meaning.";
        return;
      }

      const matchedIndex = selectedMalayalamMatch;
      app.querySelectorAll(".match-option.incorrect").forEach((incorrect) => {
        incorrect.classList.remove("incorrect");
      });
      matchedPairIndexes.add(matchedIndex);
      correctAnswers += 1;
      selectedMalayalamMatch = null;
      button.disabled = true;
      button.classList.remove("selected", "incorrect");
      button.classList.add("matched");
      const wordButton = app.querySelector(`[data-malayalam-match="${matchedIndex}"]`);
      wordButton.disabled = true;
      wordButton.classList.remove("selected", "incorrect");
      wordButton.classList.add("matched");

      feedback.className = "feedback good";
      feedback.textContent = `Good match! ${pairs[matchedIndex].malayalam} means “${pairs[matchedIndex].meaning}”.`;
      document.querySelector("#matching-count").textContent = `${matchedPairIndexes.size} of ${total} pairs matched`;
      const progress = document.querySelector('[role="progressbar"]');
      progress.setAttribute("aria-valuenow", String(Math.min(matchedPairIndexes.size + 1, total)));
      progress.querySelector(".progress-fill").style.width = `${Math.round(matchedPairIndexes.size / total * 100)}%`;
      document.querySelector(".lesson-topline > span").textContent = `${matchedPairIndexes.size}/${total}`;

      if (matchedPairIndexes.size === total) {
        finishLesson();
      } else {
        const nextUnmatchedIndex = pairs.findIndex((_, index) => !matchedPairIndexes.has(index));
        app.querySelector(`[data-malayalam-match="${nextUnmatchedIndex}"]`).focus();
      }
    });
  });
}

function renderMayaReply(reply) {
  return `
    <article class="maya-message maya-message-maya">
      <span class="maya-speaker">Maya</span>
      <p class="call-line-malayalam" lang="ml">${escapeHtml(reply.line)}</p>
      <p class="call-line-roman">${escapeHtml(reply.roman)}</p>
      <p class="call-line-meaning">${escapeHtml(reply.meaning)}</p>
    </article>`;
}

function getMayaReply(transcript) {
  const normalized = transcript.normalize("NFC").toLocaleLowerCase();
  const intent = mayaConversationContent.intents.find((item) => (
    item.keywords.some((keyword) => normalized.includes(keyword.normalize("NFC").toLocaleLowerCase()))
  ));
  if (!intent) {
    const reply = mayaConversationContent.fallback;
    return reply[Math.floor(Math.random() * reply.length)];
  }

  const isNegative = intent.negativeKeywords?.some((keyword) => (
    normalized.includes(keyword.normalize("NFC").toLocaleLowerCase())
  ));
  const replies = isNegative && intent.negativeReplies?.length
    ? intent.negativeReplies
    : intent.replies;
  return replies[Math.floor(Math.random() * replies.length)];
}

function setMayaConversationFeedback(message, state = "") {
  const feedback = document.querySelector("#maya-feedback");
  if (!feedback) return;
  feedback.textContent = message;
  feedback.className = `call-feedback${state ? ` ${state}` : ""}`;
}

function handleMayaTranscript(transcript) {
  const reply = getMayaReply(transcript);
  mayaConversationTurns.push({ heard: transcript, reply });
  mayaCurrentReply = reply;

  const history = document.querySelector("#maya-chat-history");
  if (!history) return;
  history.insertAdjacentHTML(
    "beforeend",
    `<article class="maya-message maya-message-user">
      <span class="maya-speaker">You</span>
      <p class="call-line-malayalam" lang="ml">${escapeHtml(transcript)}</p>
    </article>${renderMayaReply(reply)}`,
  );
  document.querySelector("#maya-turn-count").textContent = `${mayaConversationTurns.length} turns`;
  history.scrollTop = history.scrollHeight;
  setMayaConversationFeedback("Maya is replying…");
  speakMalayalam(reply.line, setMayaConversationFeedback);
}

function renderMayaConversation() {
  stopPronunciation();
  const opening = mayaConversationContent.opening;
  app.innerHTML = `
    <section class="lesson-screen">
      <div class="lesson-topline">
        <button class="back-button" id="exit-lesson" aria-label="Exit conversation">←</button>
        <span class="maya-turn-count" id="maya-turn-count">0 turns</span>
      </div>
      <section class="call-simulation" aria-label="Voice conversation with Maya">
        <div class="call-header">
          <span class="call-status"><span aria-hidden="true"></span> VOICE PRACTICE</span>
          <span class="call-turn">Maya</span>
        </div>
        <div class="call-stage">
          <div class="call-avatar" aria-hidden="true">👩🏿</div>
          <p class="call-person">Maya</p>
          <p class="call-person-role">Malayalam practice partner</p>
        </div>
        <div class="maya-chat-history" id="maya-chat-history" role="log" aria-live="polite" aria-relevant="additions">
          ${renderMayaReply(opening)}
        </div>
        <div class="call-transcript">
          <div class="call-actions">
            <button class="button secondary" id="talk-to-maya" type="button">🎙️ Talk to Maya</button>
            <button class="button secondary" id="hear-maya" type="button">🔊 Hear Maya</button>
            <button class="call-end-button" id="end-maya-chat" type="button">End chat</button>
          </div>
          <p class="call-feedback" id="maya-feedback" aria-live="polite"></p>
        </div>
        <p class="maya-privacy-note">Maya reacts on this device to common topics like greetings, plans, food, and movies; unfamiliar speech may need rephrasing. The browser may process microphone audio with its speech service. Nila doesn't send chat text to an AI or save this conversation.</p>
      </section>
    </section>`;
  wireExit();
  document.querySelector("#talk-to-maya").addEventListener("click", (event) => {
    listenForPronunciation(
      { word: "", roman: "" },
      {
        button: event.currentTarget,
        buttonLabel: "🎙️ Talk to Maya",
        instruction: "Listening… speak freely in Malayalam.",
        onTranscript: handleMayaTranscript,
        setFeedback: setMayaConversationFeedback,
      },
    );
  });
  document.querySelector("#hear-maya").addEventListener("click", () => {
    speakMalayalam(mayaCurrentReply.line, setMayaConversationFeedback);
  });
  document.querySelector("#end-maya-chat").addEventListener("click", endMayaConversation);
  speakMalayalam(opening.line, setMayaConversationFeedback);
}

function endMayaConversation() {
  stopPronunciation();
  if (mayaConversationTurns.length === 0) {
    renderHome();
    return;
  }
  correctAnswers = mayaConversationTurns.length;
  finishLesson();
}

function renderQuestion() {
  stopPronunciation();
  answerLocked = false;
  const currentQuestionIndex = questionOrder[questionIndex];
  const question = activeLesson.questions[currentQuestionIndex];
  const step = activeLesson.cards.length + questionIndex + 1;
  const isLastQuestionInRound = questionIndex === questionOrder.length - 1;
  const continueLabel = isLastQuestionInRound
    ? missedQuestionIndexes.size > 0 ? "Redo missed answers" : "Finish lesson"
    : "Continue";
  const callMarkup = activeLesson.callSimulation
    ? `
      <section class="call-simulation" aria-label="Scripted video call">
        <div class="call-header">
          <span class="call-status"><span aria-hidden="true"></span> SIMULATED CALL</span>
          <span class="call-turn">Turn ${questionIndex + 1} of ${questionOrder.length}</span>
        </div>
        <div class="call-stage">
          <div class="call-avatar" aria-hidden="true">👩🏿</div>
          <p class="call-person">Maya</p>
          <p class="call-person-role">Malayalam practice partner</p>
          <div class="call-waveform" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
        </div>
        <div class="call-transcript">
          <p class="call-line-malayalam" lang="ml">${escapeHtml(question.partnerLine)}</p>
          <p class="call-line-roman">${escapeHtml(question.partnerRoman)}</p>
          <p class="call-line-meaning">${escapeHtml(question.partnerMeaning)}</p>
          <div class="call-actions">
            <button class="button secondary" id="hear-partner-line" type="button">🔊 Hear the line</button>
            <button class="call-end-button" id="end-call" type="button">End call</button>
          </div>
          <p class="call-feedback" id="call-feedback" aria-live="polite"></p>
        </div>
        <p class="call-disclaimer">Scripted role-play with an illustrated avatar; no live person or video stream.</p>
      </section>`
    : "";
  const practicePrompt = question.listening
    ? "Listening practice · choose the English meaning"
    : activeLesson.callSimulation
    ? question.spoken ? "Your turn · say it aloud" : "Your turn · choose a reply"
    : question.spoken ? "Speak your answer" : "Choose the best answer";
  const listeningMarkup = question.listening
    ? `
      <div class="listening-controls">
        <button class="button secondary" id="play-listening-audio" type="button">🔊 Play audio</button>
        <p class="call-feedback" id="listening-feedback" aria-live="polite"></p>
      </div>`
    : "";
  const audioChoices = question.script && question.audioChoices !== false && activeLesson.level > 10;
  const answerMarkup = question.spoken
    ? `
      <div class="oral-controls">
        <button class="button secondary" id="speak-answer" type="button">🎙️ Say your answer</button>
        <button class="button secondary" id="reveal-answer" type="button">Show answer and continue</button>
      </div>
      <p class="privacy-note">Speech recognition compares a transcript, not pronunciation quality. Your browser may process microphone audio with its speech service; Nila doesn't save recordings.</p>`
    : `
      ${listeningMarkup}
      <div class="quiz-answers" role="group" aria-label="Answer choices">
        ${question.choices.map((choice, index) => `
          <button class="answer${audioChoices ? " audio-answer" : question.script ? " malayalam" : ""}" data-choice="${index}" ${audioChoices ? `aria-label="Play Malayalam answer ${index + 1}"` : question.script ? 'lang="ml"' : ""}>${audioChoices ? "🔊 …" : escapeHtml(choice)}${!audioChoices && question.choiceRoman?.[index] ? `<span class="answer-roman" lang="en">${escapeHtml(question.choiceRoman[index])}</span>` : ""}</button>
        `).join("")}
      </div>
      ${question.script ? `
        <p class="pronunciation-feedback" id="answer-pronunciation-feedback" aria-live="polite"></p>
        <div class="quiz-select">
          <button class="button" id="select-answer" type="button" disabled>Select</button>
          <button class="button secondary" id="play-correct-answer" type="button" aria-label="Play the correct Malayalam answer" hidden>🔊 Hear correct answer</button>
        </div>
      ` : ""}`;
  app.innerHTML = `
    <section class="lesson-screen">
      ${lessonProgressMarkup(step, activeLesson.cards.length + activeLesson.questions.length)}
      <p class="eyebrow">${escapeHtml(activeLesson.title)} · Quick practice</p>
      ${callMarkup}
      <p class="quiz-prompt">${retryRound ? "Review missed answers · " : ""}${practicePrompt}</p>
      <h1 class="quiz-question">${renderQuestionPrompt(question.prompt)}</h1>
      ${/“[^”]*[\u0D00-\u0D7F][^”]*”/.test(question.prompt) ? '<p class="pronunciation-feedback" id="prompt-audio-feedback" aria-live="polite"></p>' : ""}
      ${answerMarkup}
      <p class="feedback" id="feedback" aria-live="polite"></p>
      <div class="quiz-footer"><button class="button" id="continue" disabled>${continueLabel}</button></div>
      ${reportProblemMarkup([
        `Question: ${question.prompt}`,
        ...(question.audioText ? [`Audio: ${question.audioText}`] : []),
        ...(question.choices ? [`Choices: ${question.choices.join(" | ")}`] : []),
        `Expected answer: ${question.answer}`,
      ])}
    </section>`;
  wireExit();

  app.querySelectorAll("[data-prompt-audio]").forEach((button) => {
    button.addEventListener("click", () => {
      const feedback = document.querySelector("#prompt-audio-feedback");
      speakMalayalam(button.dataset.promptAudio, (message, state = "") => {
        if (!feedback) return;
        feedback.textContent = message;
        feedback.className = `pronunciation-feedback${state === "error" ? " error" : ""}`;
      });
    });
  });

  if (activeLesson.callSimulation) {
    const callFeedback = document.querySelector("#call-feedback");
    const setCallFeedback = (message, state = "") => {
      callFeedback.textContent = message;
      callFeedback.className = `call-feedback${state ? ` ${state}` : ""}`;
    };
    document.querySelector("#hear-partner-line").addEventListener("click", () => {
      speakMalayalam(question.partnerLine, setCallFeedback);
    });
    document.querySelector("#end-call").addEventListener("click", renderHome);
  }

  if (question.listening) {
    const listeningFeedback = document.querySelector("#listening-feedback");
    const setListeningFeedback = (message, state = "") => {
      if (!listeningFeedback.isConnected) return;
      listeningFeedback.textContent = message;
      listeningFeedback.className = `call-feedback${state ? ` ${state}` : ""}`;
    };
    document.querySelector("#play-listening-audio").addEventListener("click", () => {
      speakMalayalam(question.audioText, setListeningFeedback);
    });
  }

  if (question.spoken) {
    const microphoneButton = document.querySelector("#speak-answer");
    const revealButton = document.querySelector("#reveal-answer");
    const feedback = document.querySelector("#feedback");
    const continueButton = document.querySelector("#continue");
    const setQuizFeedback = (message, state = "") => {
      feedback.className = `feedback${state === "success" ? " good" : state === "error" ? " try-again" : ""}`;
      feedback.textContent = message;
    };
    microphoneButton.addEventListener("click", () => {
      listenForPronunciation(
        { word: question.answer, roman: question.roman },
        {
          button: microphoneButton,
          buttonLabel: "🎙️ Try again",
          instruction: "Say your Malayalam answer now…",
          onMatch: () => {
            if (answerLocked) return;
            answerLocked = true;
            correctAnswers += 1;
            revealButton.disabled = true;
            continueButton.disabled = false;
          },
          setFeedback: setQuizFeedback,
        },
      );
    });
    revealButton.addEventListener("click", () => {
      if (answerLocked) return;
      stopPronunciation();
      answerLocked = true;
      microphoneButton.disabled = true;
      revealButton.disabled = true;
      setQuizFeedback(`Answer: ${question.answer}. This self-check doesn't add to your correct-answer points.`);
      continueButton.disabled = false;
    });
  } else {
    const buttons = [...app.querySelectorAll(".answer")];
    const selectButton = question.script ? document.querySelector("#select-answer") : null;
    const correctAnswerAudioButton = question.script
      ? document.querySelector("#play-correct-answer")
      : null;
    const setAnswerPronunciationFeedback = (message, state = "") => {
      const feedback = document.querySelector("#answer-pronunciation-feedback");
      if (!feedback) return;
      feedback.textContent = message;
      feedback.className = `pronunciation-feedback${state === "error" ? " error" : ""}`;
    };
    let selectedChoiceIndex = null;
    const submitAnswer = (button) => {
      if (answerLocked) return;
      answerLocked = true;
      const selected = question.choices[Number(button.dataset.choice)];
      const isCorrect = selected === question.answer;
      if (isCorrect) correctAnswers += 1;
      else missedQuestionIndexes.add(currentQuestionIndex);
      if (selectButton) selectButton.disabled = true;
      buttons.forEach((option) => {
        option.disabled = true;
        option.classList.remove("selected");
        if (Number(option.dataset.choice) === question.choices.indexOf(question.answer)) {
          option.classList.add("correct");
        }
      });
      if (!isCorrect) button.classList.add("incorrect");
      const feedback = document.querySelector("#feedback");
      feedback.className = `feedback ${isCorrect ? "good" : "try-again"}`;
      feedback.textContent = isCorrect ? "Correct! Nice work." : `Not quite. The answer is ${question.answer}.`;
      if (!isCorrect && question.script && correctAnswerAudioButton) {
        correctAnswerAudioButton.hidden = false;
      }
      document.querySelector("#continue").disabled = false;
    };
    correctAnswerAudioButton?.addEventListener("click", () => {
      speakMalayalam(question.answer, setAnswerPronunciationFeedback);
    });
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        if (answerLocked) return;
        if (!question.script) {
          submitAnswer(button);
          return;
        }
        selectedChoiceIndex = Number(button.dataset.choice);
        buttons.forEach((option) => option.classList.remove("selected"));
        button.classList.add("selected");
        selectButton.disabled = false;
        speakMalayalam(question.choices[selectedChoiceIndex], setAnswerPronunciationFeedback);
      });
    });
    selectButton?.addEventListener("click", () => {
      if (selectedChoiceIndex === null) return;
      submitAnswer(buttons[selectedChoiceIndex]);
    });
  }
  document.querySelector("#continue").addEventListener("click", () => {
    if (questionIndex < questionOrder.length - 1) {
      questionIndex += 1;
      renderQuestion();
    } else if (missedQuestionIndexes.size > 0) {
      questionOrder = [...missedQuestionIndexes].sort((left, right) => left - right);
      missedQuestionIndexes = new Set();
      questionIndex = 0;
      retryRound = true;
      renderQuestion();
    } else {
      finishLesson();
    }
  });
}

function finishLesson() {
  cancelStrokeGuideAnimation();
  const isNewCompletion = !progress.completedLessons.includes(activeLesson.id);
  const earnedXp = correctAnswers * 10 + (isNewCompletion ? 20 : 0);
  progress.xp += earnedXp;
  if (isNewCompletion) progress.completedLessons.push(activeLesson.id);

  const today = localDateKey(new Date());
  if (progress.lastStudyDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = localDateKey(yesterday);
    progress.streak = progress.lastStudyDate === yesterdayKey ? progress.streak + 1 : 1;
    progress.lastStudyDate = today;
  }
  saveProgress();
  renderComplete(earnedXp);
}

function renderComplete(earnedXp) {
  const activityCount = activeLesson.freeConversation
    ? mayaConversationTurns.length
    : activeLesson.matchingPairs?.length
    ?? activeLesson.activityCount
    ?? activeLesson.questions.length;
  const activityLabel = activeLesson.freeConversation
    ? "conversation turns"
    : activeLesson.activityLabel
      || (activeLesson.matchingPairs ? "pairs matched" : "answers correct");
  const completionSummary = activeLesson.freeConversation
    ? "You practiced a flexible conversation with Maya."
    : "Every new word is a step closer to a real conversation.";
  app.innerHTML = `
    <section class="complete-screen">
      <div class="complete-emoji" aria-hidden="true">🎉</div>
      <p class="eyebrow">Lesson complete</p>
      <h1>നന്നായി! Well done!</h1>
      <p class="complete-summary">You finished <strong>${escapeHtml(activeLesson.title)}</strong>. ${completionSummary}</p>
      <div class="score-card">
        <div><strong>+${earnedXp} ✨</strong><span>XP earned</span></div>
        <div><strong>${correctAnswers}/${activityCount}</strong><span>${escapeHtml(activityLabel)}</span></div>
        <div><strong>${progress.streak} 🔥</strong><span>day streak</span></div>
      </div>
      <div class="complete-actions">
        <button class="button secondary" id="review-lesson">Review lesson</button>
        <button class="button" id="back-home">Back to path</button>
      </div>
    </section>`;
  document.querySelector("#review-lesson").addEventListener("click", () => startLesson(activeLesson.id));
  document.querySelector("#back-home").addEventListener("click", renderHome);
}

updateStats();
renderHome();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.addEventListener("controllerchange", () => window.location.reload());
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" })
      .then((registration) => registration.update())
      .catch((error) => console.error("Couldn't update the Nila service worker.", error));
  });
}
