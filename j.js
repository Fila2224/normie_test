
const questions = [

    {
        id: 1,
        axis: "individuality",
        question: "Jak moc ti záleží na tom, co si o tobě myslí ostatní?",
        reverse: true
    },
    {
        id: 2,
        axis: "individuality",
        question: "Vadilo by ti nosit oblečení, které je výrazně odlišné od toho, co nosí tvoji vrstevníci?",
        reverse: true
    },
    {
        id: 3,
        axis: "individuality",
        question: "Máš tendenci přizpůsobovat své názory názorům většiny?",
        reverse: true
    },
    {
        id: 4,
        axis: "individuality",
        question: "Je pro tebe důležité zapadat do kolektivu?",
        reverse: true
    },
    {
        id: 5,
        axis: "individuality",
        question: "Dokážeš veřejně zastávat názor, se kterým většina lidí kolem tebe nesouhlasí?",
        reverse: false
    },
    {
        id: 6,
        axis: "individuality",
        question: "Považuješ některé společenské normy za zbytečné a zastaralé?",
        reverse: false
    },
    {
        id: 7,
        axis: "individuality",
        question: "Vadilo by ti, kdyby tě ostatní považovali za podivína?",
        reverse: true
    },
    {
        id: 8,
        axis: "individuality",
        question: "Máš potřebu dělat věci po svém, i když existuje běžnější způsob?",
        reverse: false
    },
    {
        id: 9,
        axis: "individuality",
        question: "Měníš své chování podle toho, s jakou skupinou lidí právě jsi?",
        reverse: true
    },
    {
        id: 10,
        axis: "individuality",
        question: "Připadá ti důležité dodržovat tradice jen proto, že jsou dlouhodobě zavedené?",
        reverse: true
    },
    {
        id: 11,
        axis: "individuality",
        question: "Raději vyčníváš z davu, než abys splynul s ostatními?",
        reverse: false
    },
    {
        id: 12,
        axis: "individuality",
        question: "Dokážeš ignorovat společenský tlak, když jsi přesvědčený, že máš pravdu?",
        reverse: false
    },

    {
        id: 13,
        axis: "anxiety",
        question: "Přemýšlíš často nad tím, co všechno by se mohlo pokazit?",
        reverse: false
    },
    {
        id: 14,
        axis: "anxiety",
        question: "Dokážeš zůstat klidný i v situacích, kdy nemáš věci pod kontrolou?",
        reverse: true
    },
    {
        id: 15,
        axis: "anxiety",
        question: "Stává se ti, že kvůli drobnému problému přemýšlíš nad nejhorším možným scénářem?",
        reverse: false
    },
    {
        id: 16,
        axis: "anxiety",
        question: "Jak často tě trápí věci, které se ještě nestaly, ale mohly by se stát?",
        reverse: false
    },
    {
        id: 17,
        axis: "anxiety",
        question: "Dokážeš se rychle vzpamatovat z nepříjemné nebo stresující situace?",
        reverse: true
    },
    {
        id: 18,
        axis: "anxiety",
        question: "Máš problém usnout, protože nad něčím příliš přemýšlíš?",
        reverse: false
    },
    {
        id: 19,
        axis: "anxiety",
        question: "Vadí ti, když nevíš, co tě v blízké budoucnosti čeká?",
        reverse: false
    },
    {
        id: 20,
        axis: "anxiety",
        question: "Dokážeš si užívat nové zkušenosti, i když nevíš, jak dopadnou?",
        reverse: true
    },
    {
        id: 21,
        axis: "anxiety",
        question: "Bereš si kritiku ostatních často příliš osobně?",
        reverse: false
    },
    {
        id: 22,
        axis: "anxiety",
        question: "Máš tendenci opakovaně kontrolovat, jestli jsi něco neudělal špatně?",
        reverse: false
    },
    {
        id: 23,
        axis: "anxiety",
        question: "Zůstáváš většinou v klidu, i když se něco nevyvíjí podle tvých představ?",
        reverse: true
    },
    {
        id: 24,
        axis: "anxiety",
        question: "Máš často pocit, že musíš být připravený na nejhorší?",
        reverse: false
    },
    {
        id: 25,
        axis: "anxiety",
        question: "Dokážeš nechat nepříjemné myšlenky být, aniž by ses k nim pořád vracel?",
        reverse: true
    }
];

let individualism_axis = 0;
let anxiety_axis = 0;
let currentQuestionIndex = 0;

let answers = Array(questions.length).fill(null);

const number = document.getElementById("aktualni_otazka");
const otazka = document.getElementById("otazka");
const button_4 = document.getElementById("4");
const button_3 = document.getElementById("3");
const button_2 = document.getElementById("2");
const button_1 = document.getElementById("1");
const button_0 = document.getElementById("0");
const returnButton = document.getElementById("return");
const nextButton = document.getElementById("next");

function update(question) {
    number.textContent = "Otázka " + question.id + "/25";
    otazka.textContent = question.question;
}

// Přepočítání skóre
function calculateScores() {
    individualism_axis = 0;
    anxiety_axis = 0;

    questions.forEach((question, index) => {
        let score = answers[index];

        if (score === null) return;

        if (question.reverse) {
            score *= -1;
        }

        if (question.axis === "anxiety") {
            anxiety_axis += score;
        }

        if (question.axis === "individuality") {
            individualism_axis += score;
        }
    });
}

// Rozdělení osy do čtyř úrovní
function getBand(score) {
    if (score <= -13) return 0;
    if (score <= -1) return 1;
    if (score <= 12) return 2;
    return 3;
}

function check(numbutton) {

    answers[currentQuestionIndex] = numbutton;

    calculateScores();

    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        update(questions[currentQuestionIndex]);
    }
    else {
        showResult(individualism_axis, anxiety_axis);
    }
}

button_4.addEventListener("click", () => check(2));
button_3.addEventListener("click", () => check(1));
button_2.addEventListener("click", () => check(0));
button_1.addEventListener("click", () => check(-1));
button_0.addEventListener("click", () => check(-2));

returnButton.addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        update(questions[currentQuestionIndex]);
    }
});

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        update(questions[currentQuestionIndex]);
    }
});

// Výsledky – 16 archetypů
function showResult(individualism, anxiety) {

    // Normalizace úzkostlivosti z rozsahu -26 až +26
    // na rozsah -24 až +24
    const normalizedAnxiety = anxiety * (12 / 13);

    const i = getBand(individualism);
    const a = getBand(normalizedAnxiety);

    const archetypes = [
        [
            "traditionalist.html",
            "stable_conformist.html",
            "cautious_conformist.html",
            "people_pleaser.html"
        ],
        [
            "social_chameleon.html",
            "easygoing_adapter.html",
            "approval_seeker.html",
            "sensitive_conformist.html"
        ],
        [
            "free_spirit.html",
            "independent_thinker.html",
            "overthinking_individualist.html",
            "anxious_independent.html"
        ],
        [
            "maverick.html",
            "self_directed_rebel.html",
            "outsider.html",
            "defiant_overthinker.html"
        ]
    ];

    window.location.href = archetypes[i][a];
}

update(questions[currentQuestionIndex]);
