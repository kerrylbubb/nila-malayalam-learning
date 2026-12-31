const lessons = [
  {
    id: "first-words",
    level: 1,
    title: "Your first words",
    description: "Start a conversation with a few friendly essentials.",
    icon: "🌱",
    cards: [
      { word: "നമസ്കാരം", roman: "namaskaaram", meaning: "Hello" },
      { word: "നന്ദി", roman: "nandi", meaning: "Thank you" },
      { word: "അതെ", roman: "athe", meaning: "Yes" },
      { word: "ഇല്ല", roman: "illa", meaning: "No" },
    ],
    questions: [
      { prompt: "What does “നമസ്കാരം” mean?", choices: ["Hello", "Thank you", "No"], answer: "Hello" },
      { prompt: "What does “നന്ദി” mean?", choices: ["Yes", "Thank you", "Hello"], answer: "Thank you" },
      { prompt: "Which English word means “അതെ”?", choices: ["No", "Yes", "Thank you"], answer: "Yes" },
      { prompt: "What does “ഇല്ല” mean?", choices: ["No", "Hello", "Thank you"], answer: "No" },
      { prompt: "Which English word matches “നന്ദി”?", choices: ["Yes", "Thank you", "No"], answer: "Thank you" },
      { prompt: "How do you say “Yes, no” in Malayalam?", choices: ["അതെ, ഇല്ല", "ഇല്ല, അതെ", "അതെ, നന്ദി"], answer: "അതെ, ഇല്ല", script: true },
      { prompt: "Translate “അതെ, നന്ദി” in order.", choices: ["Yes, thank you", "No, thank you", "Thank you, yes"], answer: "Yes, thank you" },
      { prompt: "Which English phrase means “ഇല്ല, നന്ദി”?", choices: ["No, thank you", "Yes, thank you", "Hello, thank you"], answer: "No, thank you" },
      { prompt: "What does “ഇല്ല, നന്ദി” mean?", choices: ["No, thank you", "Yes, hello", "Thank you, no"], answer: "No, thank you" },
      { prompt: "Which English phrase matches “നമസ്കാരം, നന്ദി”?", choices: ["Hello, thank you", "Thank you, no", "Yes, hello"], answer: "Hello, thank you" },
      { prompt: "Which answer correctly matches both words in “അതെ, ഇല്ല”?", choices: ["Yes, no", "No, yes", "Yes, thank you"], answer: "Yes, no" },
    ],
  },
  {
    id: "how-are-you",
    level: 2,
    title: "How are you?",
    description: "Ask how someone is and share how you are doing.",
    icon: "💬",
    cards: [
      { word: "സുഖമാണോ?", roman: "sukhamaano?", meaning: "How are you? / Are you well?" },
      { word: "സുഖമാണ്", roman: "sukhamaanu", meaning: "I'm well" },
      { word: "നല്ലത്", roman: "nallathu", meaning: "Good" },
      { word: "വളരെ", roman: "valare", meaning: "Very" },
    ],
    questions: [
      { prompt: "What does “സുഖമാണോ?” mean?", choices: ["How are you?", "Good", "Very"], answer: "How are you?" },
      { prompt: "What does “സുഖമാണ്” mean?", choices: ["I'm well", "Very", "Good"], answer: "I'm well" },
      { prompt: "Which English word matches “നല്ലത്”?", choices: ["Very", "Good", "I'm well"], answer: "Good" },
      { prompt: "What does “വളരെ” mean?", choices: ["How are you?", "Very", "I'm well"], answer: "Very" },
      { prompt: "Which English word matches “നല്ലത്”?", choices: ["I'm well", "Very", "Good"], answer: "Good" },
      { prompt: "Someone asks “സുഖമാണോ?” Which English reply means “I'm well”?", choices: ["Good", "I'm well", "Very"], answer: "I'm well" },
      { prompt: "What does “വളരെ നല്ലത്” mean when the words are combined?", choices: ["Very good", "I'm very well", "How are you?"], answer: "Very good" },
      { prompt: "In “സുഖമാണോ? — സുഖമാണ്”, what does the first speaker ask?", choices: ["How are you?", "Do you want tea?", "Are you saying no?"], answer: "How are you?" },
      { prompt: "Someone answers “സുഖമാണ്”. Which translation fits?", choices: ["I'm well", "Very good", "How are you?"], answer: "I'm well" },
      { prompt: "Which English phrase matches “വളരെ നല്ലത്”?", choices: ["Very good", "Good, very", "How are you?"], answer: "Very good" },
      { prompt: "Which English word makes “നല്ലത്” mean “very good”?", choices: ["I'm well", "Very", "How are you?"], answer: "Very" },
      { prompt: "Choose the best translation of “സുഖമാണോ? — സുഖമാണ്”.", choices: ["How are you? — I'm well.", "I'm well — How are you?", "Very good — Good."], answer: "How are you? — I'm well." },
      { prompt: "Someone says “വളരെ നല്ലത്”. Which meaning fits?", choices: ["Very good", "How are you?", "I'm well"], answer: "Very good" },
    ],
  },
  {
    id: "at-the-cafe",
    level: 3,
    title: "At the cafe",
    description: "Order a drink using a few useful words.",
    icon: "☕",
    cards: [
      { word: "ചായ", roman: "chaaya", meaning: "Tea" },
      { word: "വെള്ളം", roman: "vellam", meaning: "Water" },
      { word: "ഒരു", roman: "oru", meaning: "One / a" },
      { word: "വേണം", roman: "venam", meaning: "Want / need" },
    ],
    questions: [
      { prompt: "What does “ചായ” mean?", choices: ["Water", "Tea", "One"], answer: "Tea" },
      { prompt: "Which English word matches “വെള്ളം”?", choices: ["Tea", "One / a", "Water"], answer: "Water" },
      { prompt: "What does “ഒരു” mean?", choices: ["Want / need", "One / a", "Tea"], answer: "One / a" },
      { prompt: "Which English phrase means “വേണം”?", choices: ["Want / need", "Water", "Tea"], answer: "Want / need" },
      { prompt: "What does “ഒരു ചായ” mean?", choices: ["One tea", "Tea and water", "Need one"], answer: "One tea" },
      { prompt: "What does “വെള്ളം വേണം” mean?", choices: ["I want tea", "I want water", "One water"], answer: "I want water" },
      { prompt: "What does “ഒരു ചായ വേണം” mean?", choices: ["I want one tea", "I want water and tea", "I need tea and water"], answer: "I want one tea" },
      { prompt: "At a cafe, how do you say you want one tea?", choices: ["ഒരു ചായ വേണം", "ഒരു വെള്ളം വേണം", "ചായ വേണം"], answer: "ഒരു ചായ വേണം", script: true },
      { prompt: "How do you ask for water rather than tea in Malayalam?", choices: ["വെള്ളം വേണം", "ചായ വേണം", "ഒരു ചായ വേണം"], answer: "വെള്ളം വേണം", script: true },
      { prompt: "What does “ഒരു വെള്ളം വേണം” mean?", choices: ["I want one water", "I want tea", "How are you?"], answer: "I want one water" },
      { prompt: "Which word means “one” in “ഒരു ചായ വേണം”?", choices: ["Tea", "One / a", "Want / need"], answer: "One / a" },
      { prompt: "What does “വെള്ളം വേണം” communicate?", choices: ["I want water", "One tea", "I want tea"], answer: "I want water" },
      { prompt: "Which English phrase means “ഒരു വെള്ളം വേണം”?", choices: ["I want one water", "One tea, please", "I want water and tea"], answer: "I want one water" },
      { prompt: "What does the speaker want?", audioText: "ഒരു ചായ വേണം.", listening: true, choices: ["One tea", "Some water", "A greeting"], answer: "One tea" },
    ],
  },
  {
    id: "greetings-review",
    level: 4,
    title: "Remember the basics",
    description: "Bring your first Malayalam words together from memory.",
    icon: "🧠",
    cards: [
      { word: "നമസ്കാരം", roman: "namaskaaram", meaning: "Hello" },
      { word: "നന്ദി", roman: "nandi", meaning: "Thank you" },
      { word: "അതെ", roman: "athe", meaning: "Yes" },
      { word: "ഇല്ല", roman: "illa", meaning: "No" },
    ],
    questions: [
      { prompt: "Someone says “നന്ദി”. What did they say?", choices: ["Hello", "Thank you", "No"], answer: "Thank you" },
      { prompt: "Which Malayalam word would you use to greet someone?", choices: ["ഇല്ല", "നമസ്കാരം", "അതെ"], answer: "നമസ്കാരം", script: true },
      { prompt: "Choose the correct translation of “അതെ, നന്ദി”.", choices: ["Yes, thank you", "No, thank you", "Hello, yes"], answer: "Yes, thank you" },
      { prompt: "How do you say “No, yes” in Malayalam?", choices: ["അതെ, ഇല്ല", "ഇല്ല, അതെ", "നന്ദി, അതെ"], answer: "ഇല്ല, അതെ", script: true },
      { prompt: "How do you say “No” in Malayalam?", choices: ["നന്ദി", "അതെ", "ഇല്ല"], answer: "ഇല്ല", script: true },
      { prompt: "Which English phrase matches “നമസ്കാരം, നന്ദി”?", choices: ["Thank you, hello", "Hello, thank you", "Yes, no"], answer: "Hello, thank you" },
      { prompt: "Which English response means “ഇല്ല, നന്ദി”?", choices: ["No, thank you", "Yes, thank you", "Hello, yes"], answer: "No, thank you" },
      { prompt: "A friend greets you with “നമസ്കാരം”. Which English reply matches the greeting?", choices: ["Hello", "No", "Very"], answer: "Hello" },
      { prompt: "Answer aloud in Malayalam: “Thank you.”", answer: "നന്ദി", roman: "nandi", spoken: true },
      { prompt: "Choose the meaning of “നമസ്കാരം, നന്ദി”.", choices: ["Hello, thank you", "Thank you, hello", "Yes, thank you"], answer: "Hello, thank you" },
      { prompt: "How do you say “Yes, thank you” in Malayalam?", choices: ["അതെ, നന്ദി", "ഇല്ല, നന്ദി", "നന്ദി, അതെ"], answer: "അതെ, നന്ദി", script: true },
      { prompt: "What does “നന്ദി, നമസ്കാരം” say in that order?", choices: ["Thank you, hello", "Hello, thank you", "Yes, no"], answer: "Thank you, hello" },
      { prompt: "How do you say “No, thank you” in Malayalam?", choices: ["നമസ്കാരം, ഇല്ല", "ഇല്ല, നന്ദി", "നന്ദി, അതെ"], answer: "ഇല്ല, നന്ദി", script: true },
    ],
  },
  {
    id: "conversation-review",
    level: 5,
    title: "Keep the conversation going",
    description: "Read a short exchange and choose a fitting reply.",
    icon: "💭",
    cards: [
      { word: "സുഖമാണോ?", roman: "sukhamaano?", meaning: "How are you? / Are you well?" },
      { word: "സുഖമാണ്", roman: "sukhamaanu", meaning: "I'm well" },
      { word: "നല്ലത്", roman: "nallathu", meaning: "Good" },
      { word: "വളരെ", roman: "valare", meaning: "Very" },
    ],
    questions: [
      { prompt: "You hear “സുഖമാണോ?” What are they asking?", choices: ["How are you?", "Are you thirsty?", "Where are you?"], answer: "How are you?" },
      { prompt: "Choose the English meaning of “സുഖമാണ്”.", choices: ["Very", "I'm well", "How are you?"], answer: "I'm well" },
      { prompt: "What does “വളരെ നല്ലത്” mean?", choices: ["Very good", "How are you?", "I'm well"], answer: "Very good" },
      { prompt: "Which English word matches “നല്ലത്”?", choices: ["How are you?", "Very", "Good"], answer: "Good" },
      { prompt: "Someone replies “സുഖമാണ്”. How are they?", choices: ["They are well", "They are asking how you are", "They are saying no"], answer: "They are well" },
      { prompt: "Which English phrase means “വളരെ നല്ലത്”?", choices: ["Good, I'm well", "Very good", "How are you very?"], answer: "Very good" },
      { prompt: "A asks “സുഖമാണോ?” B replies “സുഖമാണ്.” What does B mean?", choices: ["I'm well", "How are you?", "Very good"], answer: "I'm well" },
      { prompt: "Which English phrase matches “വളരെ നല്ലത്”?", choices: ["Very good", "I'm well", "Good, how are you?"], answer: "Very good" },
      { prompt: "Reply aloud in Malayalam: “I'm well.”", answer: "സുഖമാണ്", roman: "sukhamaanu", spoken: true },
      { prompt: "Say “very good” aloud in Malayalam.", answer: "വളരെ നല്ലത്", roman: "valare nallathu", spoken: true },
      { prompt: "Which English word means “very” in “വളരെ നല്ലത്”?", choices: ["Good", "I'm well", "Very"], answer: "Very" },
      { prompt: "Choose the best English reply to “സുഖമാണോ?”", choices: ["I'm well", "Very", "Good"], answer: "I'm well" },
      { prompt: "How do you say “How are you? — I'm well” in Malayalam?", choices: ["സുഖമാണോ? — സുഖമാണ്", "സുഖമാണ് — സുഖമാണോ?", "വളരെ — നല്ലത്"], answer: "സുഖമാണോ? — സുഖമാണ്", script: true },
    ],
  },
  {
    id: "cafe-challenge",
    level: 6,
    title: "Order at the cafe",
    description: "Understand and build a simple cafe order.",
    icon: "🥤",
    cards: [
      { word: "ചായ", roman: "chaaya", meaning: "Tea" },
      { word: "വെള്ളം", roman: "vellam", meaning: "Water" },
      { word: "ഒരു", roman: "oru", meaning: "One / a" },
      { word: "വേണം", roman: "venam", meaning: "Want / need" },
    ],
    questions: [
      { prompt: "You want tea. Which English word matches “ചായ”?", choices: ["Tea", "Water", "Want / need"], answer: "Tea" },
      { prompt: "Which English phrase means “വെള്ളം വേണം”?", choices: ["One tea", "I want water", "Tea and water"], answer: "I want water" },
      { prompt: "Which English phrase means “ഒരു ചായ വേണം”?", choices: ["I want one tea", "I want water", "Tea with one water"], answer: "I want one tea" },
      { prompt: "In “ഒരു ചായ വേണം”, what does “ഒരു” mean?", choices: ["Water", "One / a", "Want / need"], answer: "One / a" },
      { prompt: "How do you ask for water rather than tea in Malayalam?", choices: ["ചായ വേണം", "വെള്ളം വേണം", "ഒരു വെള്ളം വേണം"], answer: "വെള്ളം വേണം", script: true },
      { prompt: "How do you ask for one water in Malayalam?", choices: ["വെള്ളം വേണം", "ഒരു വെള്ളം വേണം", "ഒരു ചായ വേണം"], answer: "ഒരു വെള്ളം വേണം", script: true },
      { prompt: "A customer says “ഒരു ചായ വേണം.” What do they want?", choices: ["One tea", "One water", "A greeting"], answer: "One tea" },
      { prompt: "Which English phrase means “നമസ്കാരം, ഒരു ചായ വേണം”?", choices: ["Hello, I want one tea", "Thank you, I want water", "Yes, one water"], answer: "Hello, I want one tea" },
      { prompt: "How do you ask for water in Malayalam?", choices: ["ഒരു ചായ വേണം", "വെള്ളം വേണം", "നമസ്കാരം, നന്ദി"], answer: "വെള്ളം വേണം", script: true },
      { prompt: "Say “I want one tea” aloud in Malayalam.", answer: "ഒരു ചായ വേണം", roman: "oru chaaya venam", spoken: true },
      { prompt: "Which English phrase means “ഒരു ചായ വേണം”?", choices: ["I want one tea", "I want one water", "Tea and water"], answer: "I want one tea" },
      { prompt: "Choose the full English phrase for “നമസ്കാരം, ഒരു ചായ വേണം”.", choices: ["Hello, I want one tea", "Thank you, I want water", "Yes, one water"], answer: "Hello, I want one tea" },
      { prompt: "A customer says “ഒരു വെള്ളം വേണം”. What do they want?", choices: ["One water", "One tea", "A greeting"], answer: "One water" },
      { prompt: "How is the speaker feeling, and what do they say?", audioText: "സുഖമാണ്. നന്ദി.", listening: true, choices: ["They are well and say thank you", "They want tea", "They are asking how to get home"], answer: "They are well and say thank you" },
    ],
  },
  {
    id: "time-for-plans",
    level: 7,
    title: "Time for plans",
    description: "Talk about today, tomorrow, and the weekend.",
    icon: "🗓️",
    cards: [
      { word: "ഇന്ന്", roman: "innu", meaning: "Today" },
      { word: "നാളെ", roman: "naale", meaning: "Tomorrow" },
      { word: "ഈ വാരാന്ത്യത്തിൽ", roman: "ee vaaranthyatthil", meaning: "This weekend" },
    ],
    questions: [
      { prompt: "Which English word matches “നാളെ”?", choices: ["Today", "Tomorrow", "Weekend"], answer: "Tomorrow" },
      { prompt: "Which English word matches “ഇന്ന്”?", choices: ["Tomorrow", "Today", "This weekend"], answer: "Today" },
      { prompt: "What does “ഈ വാരാന്ത്യത്തിൽ” mean?", choices: ["Today", "Tomorrow", "This weekend"], answer: "This weekend" },
      { prompt: "Say “tomorrow” aloud in Malayalam.", answer: "നാളെ", roman: "naale", spoken: true },
    ],
  },
  {
    id: "weekend-activities",
    level: 8,
    title: "Weekend activities",
    description: "Say where you might spend a quiet day.",
    icon: "🏡",
    cards: [
      { word: "വീട്ടിൽ", roman: "veettil", meaning: "At home" },
      { word: "വിശ്രമിക്കുക", roman: "vishramikkuka", meaning: "To rest / relax" },
      { word: "നടക്കാൻ", roman: "nadakkaan", meaning: "To walk" },
    ],
    questions: [
      { prompt: "What does “വീട്ടിൽ” mean?", choices: ["At home", "At a cafe", "Tomorrow"], answer: "At home" },
      { prompt: "Which English meaning matches “വിശ്രമിക്കുക”?", choices: ["To walk", "To relax", "At home"], answer: "To relax" },
      { prompt: "Which English meaning matches “നടക്കാൻ”?", choices: ["To relax", "Weekend", "To walk"], answer: "To walk" },
      { prompt: "Say “at home” aloud in Malayalam.", answer: "വീട്ടിൽ", roman: "veettil", spoken: true },
    ],
  },
  {
    id: "movie-plans",
    level: 9,
    title: "Make a movie plan",
    description: "Build a simple sentence about watching a movie.",
    icon: "🎬",
    cards: [
      { word: "സിനിമ", roman: "cinema", meaning: "Movie / film" },
      { word: "കാണാൻ", roman: "kaanaan", meaning: "To see / watch" },
      { word: "പോകുന്നു", roman: "pokunnu", meaning: "Am going" },
    ],
    questions: [
      { prompt: "What does “സിനിമ” mean?", choices: ["Dinner", "Movie", "Weekend"], answer: "Movie" },
      { prompt: "Which English meaning matches “കാണാൻ”?", choices: ["Am going", "To watch", "Like"], answer: "To watch" },
      { prompt: "Which English phrase means “ഞാൻ സിനിമ കാണാൻ പോകുന്നു”?", choices: ["I'm going to watch a movie", "I want tea", "I'm resting at home"], answer: "I'm going to watch a movie" },
      { prompt: "Say “movie” aloud in Malayalam.", answer: "സിനിമ", roman: "cinema", spoken: true },
      { prompt: "What is the speaker saying?", audioText: "ഈ വാരാന്ത്യത്തിൽ വീട്ടിൽ വിശ്രമിക്കുക.", listening: true, choices: ["Rest at home this weekend", "Go watch a movie", "Order tea"], answer: "Rest at home this weekend" },
    ],
  },
  {
    id: "talk-about-likes",
    level: 10,
    title: "Talk about what you like",
    description: "Share the activities and movies you enjoy.",
    icon: "⭐",
    cards: [
      { word: "എനിക്ക്", roman: "enikku", meaning: "To me / I (in “I like…”)" },
      { word: "ഇഷ്ടമാണ്", roman: "ishtamaanu", meaning: "Like / is liked" },
      { word: "സിനിമകൾ", roman: "cinemakal", meaning: "Movies" },
    ],
    questions: [
      { prompt: "Which English phrase means “എനിക്ക് സിനിമകൾ ഇഷ്ടമാണ്”?", choices: ["I like movies", "I'm going to watch a movie", "Dinner tonight"], answer: "I like movies" },
      { prompt: "In “എനിക്ക് സിനിമകൾ ഇഷ്ടമാണ്”, which English word means “movies”?", choices: ["To me / I", "Movies", "Like"], answer: "Movies" },
      { prompt: "What does “ഇഷ്ടമാണ്” express in “എനിക്ക് സിനിമകൾ ഇഷ്ടമാണ്”?", choices: ["I am going", "I like it", "Tomorrow"], answer: "I like it" },
      { prompt: "Say “I like movies” aloud in Malayalam.", answer: "എനിക്ക് സിനിമകൾ ഇഷ്ടമാണ്", roman: "enikku cinemakal ishtamaanu", spoken: true },
    ],
  },
  {
    id: "dinner-time",
    level: 11,
    title: "Talk about dinner",
    description: "Ask what to make for dinner tonight.",
    icon: "🍽️",
    cards: [
      { word: "ഇന്ന് രാത്രി", roman: "innu raathri", meaning: "Tonight" },
      { word: "അത്താഴം", roman: "aththaazham", meaning: "Dinner" },
      { word: "പാചകം", roman: "paachakam", meaning: "Cooking" },
    ],
    questions: [
      { prompt: "What does “ഇന്ന് രാത്രി” mean?", choices: ["This weekend", "Tonight", "Tomorrow morning"], answer: "Tonight" },
      { prompt: "Choose the Malayalam word for “dinner”.", choices: ["അത്താഴം", "സിനിമ", "വാരാന്ത്യം"], answer: "അത്താഴം", script: true },
      { prompt: "Which word is about cooking?", choices: ["പോകുന്നു", "പാചകം", "നാളെ"], answer: "പാചകം", script: true },
      { prompt: "What does “ഇന്ന് രാത്രി എന്ത് പാചകം ചെയ്യാം?” ask?", choices: ["What shall we cook tonight?", "Do you like movies?", "Are you going home tomorrow?"], answer: "What shall we cook tonight?" },
    ],
  },
  {
    id: "dinner-foods",
    level: 12,
    title: "Choose something to eat",
    description: "Recognize a few familiar dinner foods.",
    icon: "🥘",
    cards: [
      { word: "ദോശ", roman: "dosha", meaning: "Dosa" },
      { word: "അരി", roman: "ari", meaning: "Rice" },
      { word: "കറി", roman: "kari", meaning: "Curry" },
    ],
    questions: [
      { prompt: "Which word means “dosa”?", choices: ["കറി", "ദോശ", "അരി"], answer: "ദോശ", script: true },
      { prompt: "What does “അരി” mean?", choices: ["Rice", "Curry", "Tea"], answer: "Rice" },
      { prompt: "Choose “curry” in Malayalam.", choices: ["ദോശ", "അരി", "കറി"], answer: "കറി", script: true },
      { prompt: "Your friend suggests “ദോശ”. What food are they suggesting?", choices: ["Dosa", "Rice", "Curry"], answer: "Dosa" },
    ],
  },
  {
    id: "cook-together",
    level: 13,
    title: "Cook something together",
    description: "Invite someone to make and eat dinner with you.",
    icon: "👩‍🍳",
    cards: [
      { word: "നമുക്ക്", roman: "namukku", meaning: "Let's / we (together)" },
      { word: "ഉണ്ടാക്കാം", roman: "undaakkaam", meaning: "Let's make" },
      { word: "കഴിക്കാം", roman: "kazhikkaam", meaning: "Let's eat" },
    ],
    questions: [
      { prompt: "Which word means “let's make”?", choices: ["നമുക്ക്", "കഴിക്കാം", "ഉണ്ടാക്കാം"], answer: "ഉണ്ടാക്കാം", script: true },
      { prompt: "What does “കഴിക്കാം” mean?", choices: ["Let's eat", "Let's watch", "Let's go"], answer: "Let's eat" },
      { prompt: "Choose the phrase meaning “Let's make dosa.”", choices: ["നമുക്ക് ദോശ ഉണ്ടാക്കാം.", "നമുക്ക് സിനിമ കാണാം.", "ഇന്ന് രാത്രി അത്താഴം."], answer: "നമുക്ക് ദോശ ഉണ്ടാക്കാം.", script: true },
      { prompt: "Say “Let's make dosa” aloud in Malayalam.", answer: "നമുക്ക് ദോശ ഉണ്ടാക്കാം", roman: "namukku dosha undaakkaam", spoken: true },
      { prompt: "What does the speaker suggest doing?", audioText: "നമുക്ക് ദോശ ഉണ്ടാക്കാം.", listening: true, choices: ["Make dosa together", "Watch a movie", "Drink tea"], answer: "Make dosa together" },
    ],
  },
  {
    id: "offer-a-drink",
    level: 14,
    title: "Offer someone a drink",
    description: "Ask a friend if they would like tea or water.",
    icon: "🫖",
    cards: [
      { word: "നിനക്ക്", roman: "ninakku", meaning: "To you (informal)" },
      { word: "വേണോ", roman: "veno", meaning: "Would you like? / Do you want?" },
      { word: "ചായ", roman: "chaaya", meaning: "Tea" },
    ],
    questions: [
      { prompt: "What does “വേണോ?” turn a request into?", choices: ["A question like “Would you like…?”", "A greeting", "A past-tense statement"], answer: "A question like “Would you like…?”" },
      { prompt: "Choose the Malayalam question “Would you like tea?”", choices: ["നിനക്ക് ചായ വേണോ?", "ഒരു ചായ വേണം.", "ചായ കാണാൻ."], answer: "നിനക്ക് ചായ വേണോ?", script: true },
      { prompt: "In “നിനക്ക് ചായ വേണോ?”, what is being offered?", choices: ["Water", "Tea", "Dinner"], answer: "Tea" },
      { prompt: "Say “Would you like tea?” aloud in Malayalam.", answer: "നിനക്ക് ചായ വേണോ", roman: "ninakku chaaya veno", spoken: true },
    ],
  },
  {
    id: "invite-to-a-movie",
    level: 15,
    title: "Invite a friend out",
    description: "Turn a movie plan into a friendly invitation.",
    icon: "🍿",
    cards: [
      { word: "കൂടെ", roman: "koode", meaning: "Together / with" },
      { word: "പോകാമോ?", roman: "pokaamo?", meaning: "Shall we go? / Can we go?" },
      { word: "നാളെ", roman: "naale", meaning: "Tomorrow" },
    ],
    questions: [
      { prompt: "What does “കൂടെ” add to an invitation?", choices: ["Together / with", "Tomorrow", "Dinner"], answer: "Together / with" },
      { prompt: "Choose the question meaning “Shall we go?”", choices: ["പോകുന്നു.", "പോകാമോ?", "പോകാൻ."], answer: "പോകാമോ?", script: true },
      { prompt: "What does “നാളെ സിനിമ കാണാൻ പോകാമോ?” mean?", choices: ["Shall we go watch a movie tomorrow?", "I watched a movie yesterday.", "What shall we cook tonight?"], answer: "Shall we go watch a movie tomorrow?" },
      { prompt: "Say “Shall we go tomorrow?” aloud in Malayalam.", answer: "നാളെ പോകാമോ", roman: "naale pokaamo", spoken: true },
      { prompt: "What is the speaker asking?", audioText: "നാളെ സിനിമ കാണാൻ പോകാമോ?", listening: true, choices: ["Shall we watch a movie tomorrow?", "Would you like tea?", "What should we cook tonight?"], answer: "Shall we watch a movie tomorrow?" },
    ],
  },
  {
    id: "plan-dinner",
    level: 16,
    title: "Plan dinner together",
    description: "Combine questions, food, and invitations into a short exchange.",
    icon: "🍲",
    cards: [
      { word: "എന്ത്", roman: "enthu", meaning: "What" },
      { word: "ഇന്ന് രാത്രി", roman: "innu raathri", meaning: "Tonight" },
      { word: "ഉണ്ടാക്കാം", roman: "undaakkaam", meaning: "Let's make" },
    ],
    questions: [
      { prompt: "What does “എന്ത്” mean?", choices: ["When", "What", "Where"], answer: "What" },
      { prompt: "Choose the natural question “What shall we cook tonight?”", choices: ["ഇന്ന് രാത്രി എന്ത് പാചകം ചെയ്യാം?", "നാളെ സിനിമ കാണാൻ പോകാമോ?", "നിനക്ക് ചായ വേണോ?"], answer: "ഇന്ന് രാത്രി എന്ത് പാചകം ചെയ്യാം?", script: true },
      { prompt: "Your friend asks “ഇന്ന് രാത്രി എന്ത് പാചകം ചെയ്യാം?” Which answer suggests making dosa?", choices: ["നമുക്ക് ദോശ ഉണ്ടാക്കാം.", "സിനിമ കാണാൻ പോകുന്നു.", "നിനക്ക് ചായ വേണോ?"], answer: "നമുക്ക് ദോശ ഉണ്ടാക്കാം.", script: true },
      { prompt: "Say “What shall we cook tonight?” aloud in Malayalam.", answer: "ഇന്ന് രാത്രി എന്ത് പാചകം ചെയ്യാം", roman: "innu raathri enthu paachakam cheyyaam", spoken: true },
    ],
  },
  {
    id: "small-talk-call",
    level: 17,
    title: "Small-talk video call",
    description: "Practice chatting about weekend plans and dinner.",
    icon: "📹",
    callSimulation: true,
    cards: [],
    questions: [
      {
        prompt: "Reply aloud in Malayalam: “I'm well, thank you.”",
        answer: "സുഖമാണ്, നന്ദി",
        roman: "sukhamaanu nandi",
        spoken: true,
        partnerLine: "നമസ്കാരം! സുഖമാണോ?",
        partnerRoman: "namaskaaram! sukhamaano?",
        partnerMeaning: "Hello! How are you?",
      },
      {
        prompt: "How will you say “I'm going to watch a movie”?",
        choices: ["ഞാൻ സിനിമ കാണാൻ പോകുന്നു.", "എനിക്ക് ചായ വേണം.", "നമസ്കാരം, നന്ദി."],
        choiceRoman: ["njaan cinema kaanaan pokunnu", "enikku chaaya venam", "namaskaaram, nandi"],
        answer: "ഞാൻ സിനിമ കാണാൻ പോകുന്നു.",
        script: true,
        partnerLine: "ഈ വാരാന്ത്യത്തിൽ എന്താണ് ചെയ്യുന്നത്?",
        partnerRoman: "ee vaaranthyatthil enthaanu cheyyunnathu?",
        partnerMeaning: "What are you doing this weekend?",
      },
      {
        prompt: "Choose the reply: “Yes, I like movies.”",
        choices: ["അതെ, എനിക്ക് സിനിമകൾ ഇഷ്ടമാണ്.", "ഇല്ല, വെള്ളം വേണം.", "സുഖമാണ്, നന്ദി."],
        choiceRoman: ["athe, enikku cinemakal ishtamaanu", "illa, vellam venam", "sukhamaanu, nandi"],
        answer: "അതെ, എനിക്ക് സിനിമകൾ ഇഷ്ടമാണ്.",
        script: true,
        partnerLine: "നല്ലത്! നിനക്ക് സിനിമകൾ ഇഷ്ടമാണോ?",
        partnerRoman: "nallathu! ninakku cinemakal ishtamaano?",
        partnerMeaning: "Nice! Do you like movies?",
      },
      {
        prompt: "Answer aloud in Malayalam: “Let's make dosa.”",
        answer: "നമുക്ക് ദോശ ഉണ്ടാക്കാം.",
        roman: "namukku dosha undaakkaam",
        spoken: true,
        partnerLine: "ഇന്ന് രാത്രി എന്ത് പാചകം ചെയ്യാം?",
        partnerRoman: "innu raathri enthu paachakam cheyyaam?",
        partnerMeaning: "What shall we cook tonight?",
      },
      {
        prompt: "Choose a friendly answer: “Yes, I want one tea.”",
        choices: ["അതെ, ഒരു ചായ വേണം.", "ഇല്ല, ഒരു വെള്ളം വേണം.", "നമസ്കാരം, നന്ദി."],
        choiceRoman: ["athe, oru chaaya venam", "illa, oru vellam venam", "namaskaaram, nandi"],
        answer: "അതെ, ഒരു ചായ വേണം.",
        script: true,
        partnerLine: "നിനക്ക് ചായ വേണോ?",
        partnerRoman: "ninakku chaaya veno?",
        partnerMeaning: "Would you like tea?",
      },
      {
        prompt: "Say goodbye aloud in Malayalam.",
        answer: "പിന്നെ കാണാം",
        roman: "pinne kaanaam",
        spoken: true,
        partnerLine: "ശരി, പിന്നെ കാണാം!",
        partnerRoman: "shari, pinne kaanaam!",
        partnerMeaning: "Okay, see you later!",
      },
    ],
  },
];

const matchingChallenges = [
  {
    id: "word-match-1",
    type: "matching",
    afterLessonLevel: 5,
    title: "Word match: conversation basics",
    description: "Match six familiar Malayalam words with their meanings.",
    icon: "🔗",
    matchingPairs: [
      { malayalam: "നന്ദി", meaning: "Thank you" },
      { malayalam: "സുഖമാണോ?", meaning: "How are you?" },
      { malayalam: "വളരെ", meaning: "Very" },
      { malayalam: "ചായ", meaning: "Tea" },
      { malayalam: "വെള്ളം", meaning: "Water" },
      { malayalam: "വേണം", meaning: "Want / need" },
    ],
  },
  {
    id: "word-match-2",
    type: "matching",
    afterLessonLevel: 10,
    title: "Word match: days and plans",
    description: "Recall words for time, activities, and things you enjoy.",
    icon: "🔗",
    matchingPairs: [
      { malayalam: "ഇന്ന്", meaning: "Today" },
      { malayalam: "നാളെ", meaning: "Tomorrow" },
      { malayalam: "വീട്ടിൽ", meaning: "At home" },
      { malayalam: "നടക്കാൻ", meaning: "To walk" },
      { malayalam: "സിനിമ", meaning: "Movie" },
      { malayalam: "ഇഷ്ടമാണ്", meaning: "Like" },
    ],
  },
  {
    id: "word-match-3",
    type: "matching",
    afterLessonLevel: 15,
    title: "Word match: dinner and invitations",
    description: "Match food, cooking, and invitation words.",
    icon: "🔗",
    matchingPairs: [
      { malayalam: "അത്താഴം", meaning: "Dinner" },
      { malayalam: "അരി", meaning: "Rice" },
      { malayalam: "കറി", meaning: "Curry" },
      { malayalam: "ദോശ", meaning: "Dosa" },
      { malayalam: "നിനക്ക്", meaning: "To you" },
      { malayalam: "പോകാമോ?", meaning: "Shall we go?" },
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

const STORAGE_KEY = "nila-learning-progress-v1";
const app = document.querySelector("#app");
let progress = loadProgress();
let activeLesson = null;
let cardIndex = 0;
let questionIndex = 0;
let letterPracticeIndex = 0;
let correctAnswers = 0;
let matchedPairIndexes = new Set();
let matchingMeaningOrder = [];
let selectedMalayalamMatch = null;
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
        <span>${completedScriptPractices}/${scriptPracticeLessons.length} script lessons · ${completedPathLessons} of ${pathLessons.length} lessons · ${completedMatchingChallenges}/3 match checks</span>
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
          <h3>Small-talk video call</h3>
          <p>Practice weekend plans and dinner with Maya. Available anytime.</p>
        </div>
        <button class="button secondary" id="open-small-talk-call" type="button">${callCompleted ? "Replay call" : "Start call"}</button>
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
  else if (activeLesson.callSimulation) renderQuestion();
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
      <p class="pronunciation-feedback" id="letter-pronunciation-feedback" aria-live="polite"></p>
      <p class="privacy-note letter-pronunciation-note">This is an approximate speech-recognition check, not a score. Your browser may process microphone audio; Nila doesn't store recordings.</p>
      <p class="script-note">This checks that you entered the correct text; it cannot judge handwriting or stroke shape.</p>
      <div class="script-lesson-actions">
        <button class="button" id="next-writing-letter" type="button" ${unit === "word" ? "disabled" : ""}>${isLastLetter ? "Finish lesson" : "Next"}</button>
      </div>
    </section>`;
  wireExit();

  const input = document.querySelector("#letter-input");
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

function renderQuestion() {
  answerLocked = false;
  const question = activeLesson.questions[questionIndex];
  const step = activeLesson.cards.length + questionIndex + 1;
  const callMarkup = activeLesson.callSimulation
    ? `
      <section class="call-simulation" aria-label="Scripted video call">
        <div class="call-header">
          <span class="call-status"><span aria-hidden="true"></span> SIMULATED CALL</span>
          <span class="call-turn">Turn ${questionIndex + 1} of ${activeLesson.questions.length}</span>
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
  const audioChoices = question.script && activeLesson.level > 10;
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
        <div class="quiz-select"><button class="button" id="select-answer" type="button" disabled>Select</button></div>
      ` : ""}`;
  app.innerHTML = `
    <section class="lesson-screen">
      ${lessonProgressMarkup(step, activeLesson.cards.length + activeLesson.questions.length)}
      <p class="eyebrow">${escapeHtml(activeLesson.title)} · Quick practice</p>
      ${callMarkup}
      <p class="quiz-prompt">${practicePrompt}</p>
      <h1 class="quiz-question">${renderQuestionPrompt(question.prompt)}</h1>
      ${/“[^”]*[\u0D00-\u0D7F][^”]*”/.test(question.prompt) ? '<p class="pronunciation-feedback" id="prompt-audio-feedback" aria-live="polite"></p>' : ""}
      ${answerMarkup}
      <p class="feedback" id="feedback" aria-live="polite"></p>
      <div class="quiz-footer"><button class="button" id="continue" disabled>${questionIndex === activeLesson.questions.length - 1 ? "Finish lesson" : "Continue"}</button></div>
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
    let selectedChoiceIndex = null;
    const submitAnswer = (button) => {
      if (answerLocked) return;
      answerLocked = true;
      const selected = question.choices[Number(button.dataset.choice)];
      const isCorrect = selected === question.answer;
      if (isCorrect) correctAnswers += 1;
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
      document.querySelector("#continue").disabled = false;
    };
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
        speakMalayalam(question.choices[selectedChoiceIndex], (message, state = "") => {
          const pronunciationFeedback = document.querySelector("#answer-pronunciation-feedback");
          if (!pronunciationFeedback) return;
          pronunciationFeedback.textContent = message;
          pronunciationFeedback.className = `pronunciation-feedback${state === "error" ? " error" : ""}`;
        });
      });
    });
    selectButton?.addEventListener("click", () => {
      if (selectedChoiceIndex === null) return;
      submitAnswer(buttons[selectedChoiceIndex]);
    });
  }
  document.querySelector("#continue").addEventListener("click", () => {
    if (questionIndex < activeLesson.questions.length - 1) {
      questionIndex += 1;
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
  const activityCount = activeLesson.matchingPairs?.length
    ?? activeLesson.activityCount
    ?? activeLesson.questions.length;
  const activityLabel = activeLesson.activityLabel
    || (activeLesson.matchingPairs ? "pairs matched" : "answers correct");
  app.innerHTML = `
    <section class="complete-screen">
      <div class="complete-emoji" aria-hidden="true">🎉</div>
      <p class="eyebrow">Lesson complete</p>
      <h1>നന്നായി! Well done!</h1>
      <p class="complete-summary">You finished <strong>${escapeHtml(activeLesson.title)}</strong>. Every new word is a step closer to a real conversation.</p>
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
