const questions = [
    {
        q: "Quantas Esferas do Dragão são necessárias para invocar o Shenlong?",
        options: ["5 esferas", "7 esferas", "10 esferas", "12 esferas"],
        answer: 1 // Corresponde a "7 esferas"
    },
    {
        q: "Qual o nome da Besta de Cauda (Bijuu) selada no Naruto?",
        options: ["Shukaku", "Matatabi", "Kurama", "Gyuki"],
        answer: 2 // Corresponde a "Kurama"
    },
    {
        q: "Qual é o nome da Akuma no Mi (Fruta do Diabo) do Luffy em One Piece?",
        options: ["Mera Mera no Mi", "Hito Hito no Mi", "Gomu Gomu no Mi", "Hana Hana no Mi"],
        answer: 2 // Corresponde a "Gomu Gomu no Mi" (Nome inicial/comum)
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const gameScreen = document.getElementById('game');
const resultScreen = document.getElementById('result-screen');

function loadQuestion() {
    const qData = questions[currentQuestion];
    questionEl.innerText = qData.q;
    optionsEl.innerHTML = "";
    feedbackEl.innerText = "";
    
    qData.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index);
        optionsEl.appendChild(btn);
    });
}

function checkAnswer(choice) {
    const isCorrect = choice === questions[currentQuestion].answer;
    const buttons = optionsEl.querySelectorAll('button');

    // Desativa botões para evitar múltiplos cliques
    buttons.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        score++;
        feedbackEl.innerText = "Acertou! 🚀";
        buttons[choice].classList.add('correct');
    } else {
        feedbackEl.innerText = "Errou! 👾";
        buttons[choice].classList.add('wrong');
        buttons[questions[currentQuestion].answer].classList.add('correct');
    }

    // Espera 1.5 segundos antes da próxima pergunta
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    gameScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    document.getElementById('final-score').innerText = score + "/" + questions.length;
}

// Inicia o quiz
loadQuestion();