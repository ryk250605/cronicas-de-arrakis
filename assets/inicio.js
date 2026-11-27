const menu = document.querySelector("#menu");
const navigation = document.querySelector("#nav");

function setMenu(open) {
  navigation.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}

menu.addEventListener("click", () => setMenu(!navigation.classList.contains("open")));
navigation.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link || !navigation.classList.contains("open")) return;
  setMenu(false);
  if (link.hash && link.pathname === location.pathname) {
    const destination = document.getElementById(link.hash.slice(1));
    if (destination) {
      destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
    }
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});

const questions = [
  ["¿Cómo se llama el planeta desierto?", ["Caladan", "Arrakis", "Kaitain"], 1],
  ["¿Quién escribió la novela original Dune?", ["Frank Herbert", "Isaac Asimov", "Arthur C. Clarke"], 0],
  ["¿Cómo se conoce a los grandes gusanos de arena?", ["Shai-Hulud", "Mentat", "Sardaukar"], 0],
];
const quiz = document.querySelector("#quiz-area");
let index = 0;
let score = 0;

function action(label) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn primary";
  button.textContent = label;
  return button;
}

function startQuiz() {
  index = 0;
  score = 0;
  showQuestion();
}

function showResult() {
  const result = document.createElement("p");
  result.className = "status";
  result.tabIndex = -1;
  result.textContent = `Has acertado ${score} de ${questions.length}.`;
  const restart = action("Volver a jugar");
  restart.id = "again";
  restart.addEventListener("click", startQuiz);
  quiz.replaceChildren(result, restart);
  result.focus();
}

function showQuestion() {
  const [question, choices, correct] = questions[index];
  const progress = document.createElement("p");
  progress.className = "status";
  progress.textContent = `Pregunta ${index + 1} de ${questions.length}`;
  const heading = document.createElement("h3");
  heading.tabIndex = -1;
  heading.textContent = question;
  const feedback = document.createElement("p");
  feedback.id = "feedback";
  feedback.setAttribute("role", "status");

  const answers = choices.map((choice, position) => {
    const answer = action(choice);
    answer.className = "btn answer";
    answer.addEventListener("click", () => {
      const right = position === correct;
      if (right) score++;
      for (const button of answers) button.disabled = true;
      answer.classList.add("selected");
      feedback.textContent = right ? "¡Correcto!" : `Respuesta correcta: ${choices[correct]}`;
      const last = index === questions.length - 1;
      const next = action(last ? "Ver resultado" : "Siguiente pregunta");
      next.addEventListener("click", () => {
        index++;
        if (last) showResult();
        else showQuestion();
      });
      quiz.append(next);
      next.focus();
    });
    return answer;
  });

  quiz.replaceChildren(progress, heading, ...answers, feedback);
  heading.focus();
}

document.querySelector("#start").addEventListener("click", startQuiz);
