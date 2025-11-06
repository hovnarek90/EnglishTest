const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "client/build")));



const translations = {
    
  person: "մարդ",
  family: "ընտանիք",
  parent: "ծնող",
  mother: "մայր",
  father: "հայր",
  brother: "եղբայր",
  sister: "քույր",
  child: "երեխա",
  baby: "մանուկ",
  friend: "ընկեր",
  neighbor: "հարևան",
  student: "ուսանող",
  teacher: "ուսուցիչ",
  worker: "աշխատող",
  doctor: "բժիշկ",
  nurse: "քույր (բժշկական)",
  driver: "վարորդ",
  artist: "արձակագիր / նկարիչ",
  writer: "գրող",
  singer: "երգիչ",
  actor: "դերասան",
  boss: "ղեկավար",
  team: "թիմ",
  group: "խումբ",
  company: "ընկերություն",
  office: "գրասենյակ",
  school: "դպրոց",
  university: "համալսարան",
  classroom: "դասարան",
  lesson: "դաս",
  job: "աշխատանք",
  career: "կարիերա",
  market: "շուկա",
  store: "խանութ",
  shop: "խանութ",
  restaurant: "ռեստորան",
  cafe: "սրճարան",
  hotel: "հյուրանոց",
  airport: "օդանավակայան",
  station: "կայարան",
  home: "տուն",
  room: "սենյակ",
  kitchen: "խոհանոց",
  bathroom: "լոգասենյակ",
  bed: "մահճակալ",
  table: "սեղան",
  chair: "աթոռ",
  door: "դուռ",
  window: "պատուհան",
  wall: "պատ",
  floor: "հատակ",
  roof: "տանիք",
  garden: "այգի",
  street: "փողոց",
  city: "քաղաք",
  village: "գյուղ",
  country: "երկիր",
  world: "աշխարհ",
  earth: "երկիր (մոլորակ)",
  mountain: "լեռ",
  river: "գետ",
  lake: "լիճ",
  sea: "ծով",
  ocean: "օվկիանոս",
  forest: "անտառ",
  tree: "ծառ",
  flower: "ծաղիկ",
  weather: "եղանակ",
  rain: "անձրև",
  snow: "ձյուն",
  wind: "քամի",
  sun: "արև",
  moon: "լուսին",
  star: "աստղ",
  food: "սնունդ",
  water: "ջուր",
  drink: "խմիչք",
  bread: "հաց",
  fruit: "միրգ",
  vegetable: "բանջարեղեն",
  apple: "խնձոր",
  banana: "բանան",
  orange: "նարինջ",
  meat: "միս",
  fish: "ձուկ",
  milk: "կաթ",
  coffee: "սուրճ",
  tea: "թեյ",
  juice: "հյութ",
  breakfast: "նախաճաշ",
  lunch: "ճաշ",
  dinner: "ընթրիք",
  money: "փող",
  bank: "բանկ",
  phone: "հեռախոս",
  computer: "համակարգիչ",
  internet: "ինտերնետ",
  email: "էլ․ փոստ",
  game: "խաղ",
  music: "երաժշտություն",
  movie: "ֆիլմ",
  photo: "լուսանկար",
  // === COMMON VERBS ===

  open: "բացել",
  close: "փակել",
  push: "հրել",
  pull: "քաշել",
  turn: "դառնալ / շրջել",
  start: "սկսել",
  finish: "ավարտել",
  stop: "դադարեցնել",
  continue: "շարունակել",
  win: "հաղթել",
  lose: "կորցնել / պարտվել",
  build: "կառուցել",
  break: "կոտրել",
  cut: "կտրել",
  choose: "ընտրել",
  create: "ստեղծել",
  design: "դիզայն անել",
  develop: "զարգացնել",
  change: "փոխել",
  learn: "սովորել",
  improve: "բարելավել",
  grow: "աճել",
  measure: "չափել",
  pay: "վճարել",
  buy: "գնել",
  sell: "վաճառել",
  spend: "ծախսել",
  save: "խնայել / պահել",
  travel: "ճամփորդել",
  drive: "վարել",
  fly: "թռչել",
  arrive: "ժամանել",
  leave: "լքել / դուրս գալ",
  walk: "քայլել",
  run: "վազել",
  swim: "լողալ",
  sit: "նստել",
  stand: "կանգնել",
  lie: "պառկել / ստել (կախված համատեքստից)",
  wait: "սպասել",
  rest: "հանգստանալ",
  sleep: "քնել",
  dream: "երազել",
  wake: "արթնանալ",
  watch: "դիտել",
  listen: "լսել",
  hear: "լսել (ուղղակի)",
  touch: "դիպչել",
  smell: "հոտ քաշել",
  taste: "համտեսել",
  laugh: "ծիծաղել",
  cry: "լացել",
  smile: "ժպտալ",
  help: "օգնել",
  support: "աջակցել",
  contact: "կապ հաստատել",
  follow: "հետեւել",
  join: "միանալ",
  believe: "հավատալ",
  understand: "հասկանալ",
  remember: "հիշել",
  forget: "մոռանալ",
  decide: "որոշել",
  plan: "պլանավորել",
  explain: "բացատրել",
  describe: "նկարագրել",
  answer: "պատասխանել",
  ask: "հարցնել",
  call: "զանգահարել",
  send: "ուղարկել",
  receive: "ստանալ",
  show: "ցուցադրել",
  meet: "հանդիպել",
  invite: "հրավիրել",
  hope: "հուսալ",
  promise: "խոստանալ",
  try: "փորձել",
  use: "օգտագործել",
  fix: "վերանորոգել",
  clean: "մաքրել",
  wash: "լվանալ",
  cook: "պատրաստել",
  eat: "ուտել",
  drink: "խմել",
  write: "գրել",
  read: "կարդալ",
  speak: "խոսել",
  talk: "զրուցել",
  download: "բեռնել",
  upload: "վերբեռնել",
  search: "փնտրել",
  select: "ընտրել",
  print: "տպել",
  reset: "վերականգնել",
  update: "թարմացնել",
  share: "կիսվել",
  like: "հավանել",
  play: "խաղալ / նվագել (երաժշտություն)",
  jump: "ցատկել",
};

// Helper function to extract words from text
function extractWords(text) {
  // Remove punctuation and convert to lowercase
  const cleaned = text.toLowerCase().replace(/[^\w\s]/g, " ");
  // Split by whitespace and filter out empty strings and numbers
  const words = cleaned
    .split(/\s+/)
    .filter((word) => word.length > 0 && !/^\d+$/.test(word));
  // Remove duplicates and return unique words
  return [...new Set(words)];
}

// Helper function to get translation
function getTranslation(word) {
  const lowerWord = word.toLowerCase();
  return translations[lowerWord] || null;
}

// API endpoint to generate test
app.post("/api/generate-test", (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: "Text is required" });
    }

    const words = extractWords(text);
    const questions = [];

    // Generate questions for words that have translations
    words.forEach((word, index) => {
      const translation = getTranslation(word);
      if (translation) {
        // Randomly decide whether to ask English->Armenian or Armenian->English
        const isEnglishToArmenian = Math.random() > 0.5;

        questions.push({
          id: index + 1,
          word: word,
          translation: translation,
          question: isEnglishToArmenian
            ? `What is the Armenian translation of "${word}"?`
            : `What is the English translation of "${translation}"?`,
          questionType: isEnglishToArmenian ? "en-to-hy" : "hy-to-en",
          correctAnswer: isEnglishToArmenian ? translation : word,
        });
      }
    });

    // Shuffle questions
    const shuffledQuestions = questions.sort(() => Math.random() - 0.5);

    res.json({
      success: true,
      totalWords: words.length,
      totalQuestions: questions.length,
      questions: shuffledQuestions,
    });
  } catch (error) {
    console.error("Error generating test:", error);
    res.status(500).json({ error: "Failed to generate test" });
  }
});

// API endpoint to check answers
app.post("/api/check-answers", (req, res) => {
  try {
    const { answers } = req.body;

    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ error: "Answers array is required" });
    }

    const results = answers.map((answer) => {
      const userAnswer = answer.userAnswer?.toLowerCase().trim();
      const correctAnswer = answer.correctAnswer?.toLowerCase().trim();
      const isCorrect = userAnswer === correctAnswer;

      return {
        questionId: answer.questionId,
        word: answer.word,
        translation: answer.translation,
        userAnswer: answer.userAnswer,
        correctAnswer: answer.correctAnswer,
        isCorrect: isCorrect,
      };
    });

    const correctCount = results.filter((r) => r.isCorrect).length;
    const totalCount = results.length;
    const score =
      totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

    res.json({
      success: true,
      results: results,
      score: score,
      correctCount: correctCount,
      totalCount: totalCount,
    });
  } catch (error) {
    console.error("Error checking answers:", error);
    res.status(500).json({ error: "Failed to check answers" });
  }
});

// Serve React app
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client/build", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
