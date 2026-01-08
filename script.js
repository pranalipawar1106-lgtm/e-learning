const quizData = [
    {
        question: "Which language is used for frontend development?",
        a: "Python",
        b: "HTML",
        c: "Java",
        d: "C++",
        correct: "b"
    },
    {
        question: "Which is a JavaScript framework?",
        a: "Laravel",
        b: "Django",
        c: "React",
        d: "Flask",
        correct: "c"
    },
    {
        question: "Which tag is used for JavaScript?",
        a: "<js>",
        b: "<javascript>",
        c: "<script>",
        d: "<style>",
        correct: "c"
    }
];

const questionEl = document.getElementById("question");
const answerEls = document.querySelectorAll(".answer");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
    deselectAnswers();
    const current = quizData[currentQuiz];
    questionEl.innerText = current.question;
    a_text.innerText = current.a;
    b_text.innerText = current.b;
    c_text.innerText = current.c;
    d_text.innerText = current.d;
}

function deselectAnswers() {
    answerEls.forEach(answer => answer.checked = false);
}

function getSelected() {
    let answer;
    answerEls.forEach(ans => {
        if (ans.checked) answer = ans.id;
    });
    return answer;
}

submitBtn.addEventListener("click", () => {
    const answer = getSelected();
    if (answer) {
        if (answer === quizData[currentQuiz].correct) {
            score++;
        }
        currentQuiz++;
        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            document.querySelector(".quiz-container").innerHTML =
                `<h2>You scored ${score} out of ${quizData.length}</h2>
                 <button onclick="location.reload()">Restart Quiz</button>`;
        }
    }
});