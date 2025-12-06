document.addEventListener("DOMContentLoaded", () => {

  const startBtn = document.getElementById("start-btn");
  const quiz = document.getElementById("quiz");
  const intro = document.getElementById("intro");
  const result = document.getElementById("result");

  const questionTitle = document.getElementById("question-title");
  const optionsDiv = document.getElementById("options");

  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const retryBtn = document.getElementById("retry-btn");

  const currentSpan = document.getElementById("current");
  const totalSpan = document.getElementById("total");

  const resultText = document.getElementById("result-text");
  const resultDetails = document.getElementById("result-details");
  const errorsDiv = document.getElementById("errors");

  let currentIndex = 0;
  let answers = [];

  const questions = [
    {
      q: "1 - O que significa HTML?",
      options: [
        { text: "Hyper Text Markup Language", correct: true },
        { text: "High Text Markdown Language" },
        { text: "Hyperlink and Text Markup Language" },
        { text: "Home Tool Markup Language" }
      ]
    },
    {
      q: "2 - Qual a tag correta para criar um link?",
      options: [
        { text: "<a>", correct: true },
        { text: "<link>" },
        { text: "<href>" },
        { text: "<url>" }
      ]
    },
    {
      q: "3 - Qual linguagem é muito usada em ciência de dados?",
      options: [
        { text: "Java" },
        { text: "Python", correct: true },
        { text: "C++" },
        { text: "Ruby" }
      ]
    },
    {
      q: "4 - Em que ano foi lançada a primeira versão do HTML?",
      options: [
        { text: "1989" },
        { text: "1991", correct: true },
        { text: "1995" },
        { text: "1998" }
      ]
    },
    {
      q: "5 - Quais destas tecnologias são linguagens de programação?",
      options: [
        { text: "HTML" },
        { text: "CSS" },
        { text: "JavaScript", correct: true },
        { text: "SQL" }
      ]
    },
    {
      q: "6 - Qual destas define fundo rosa claro no CSS?",
      options: [
        { text: "background-color: lightpink;", correct: true },
        { text: "color: lightpink;" },
        { text: "background: #fff;" },
        { text: "background-color: #000;" }
      ]
    },
    {
      q: "7 - Qual linguagem estiliza páginas web?",
      options: [
        { text: "CSS", correct: true },
        { text: "HTML" },
        { text: "Java" },
        { text: "PHP" }
      ]
    },
    {
      q: "8 - Qual destas é usada no desenvolvimento web?",
      options: [
        { text: "Python" },
        { text: "Java" },
        { text: "JavaScript", correct: true },
        { text: "C#" }
      ]
    },
    {
      q: "9 - Qual palavra-chave é usada em loops?",
      options: [
        { text: "While", correct: true },
        { text: "Else" },
        { text: "If" },
        { text: "Print" }
      ]
    },
    {
      q: "10 - O que é Git?",
      options: [
        { text: "Um sistema de controle de versões", correct: true },
        { text: "Uma linguagem de programação" },
        { text: "Um banco de dados" },
        { text: "Um editor de texto" }
      ]
    }
  ];

  totalSpan.textContent = questions.length;

  function showQuestion(index) {
    const q = questions[index];
    questionTitle.textContent = q.q;
    optionsDiv.innerHTML = "";

    q.options.forEach((opt, i) => {
      const id = `opt-${index}-${i}`;
      const div = document.createElement("div");
      div.className = "option";

      const input = document.createElement("input");
      input.type = "radio";
      input.id = id;
      input.name = "answer";
      input.value = i;

      if (answers[index] === i) input.checked = true;

      input.addEventListener("change", () => {
        answers[index] = i;
      });

      const label = document.createElement("label");
      label.htmlFor = id;
      label.textContent = opt.text;

      div.appendChild(input);
      div.appendChild(label);
      optionsDiv.appendChild(div);
    });

    currentSpan.textContent = index + 1;
    prevBtn.disabled = index === 0;
    nextBtn.textContent = index === questions.length - 1 ? "Finalizar" : "Próxima";
  }

  function calculateScore() {
    let correct = 0;
    questions.forEach((q, i) => {
      const chosen = answers[i];
      const correctIndex = q.options.findIndex(o => o.correct);
      if (chosen === correctIndex) correct++;
    });
    return correct;
  }

  startBtn.addEventListener("click", () => {
    intro.classList.add("hidden");
    quiz.classList.remove("hidden");
    currentIndex = 0;
    answers = [];
    showQuestion(currentIndex);
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      showQuestion(currentIndex);
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentIndex === questions.length - 1) {
      const score = calculateScore();

      quiz.classList.add("hidden");
      result.classList.remove("hidden");

      resultText.textContent = `Você acertou ${score} de ${questions.length}!`;

      if (score === questions.length) resultDetails.textContent = "Excelente! Você acertou tudo!";
      else if (score >= 7) resultDetails.textContent = "Parabéns! Você mandou muito bem!";
      else if (score >= 4) resultDetails.textContent = "Bom esforço! Continue estudando.";
      else resultDetails.textContent = "Continue praticando!";

      let html = "";

      questions.forEach((q, i) => {
        const chosen = answers[i];
        const correctIndex = q.options.findIndex(o => o.correct);

        if (chosen !== correctIndex) {
          html += `
            <div class="error-item">
              <p><strong>${q.q}</strong></p>
              <p>Sua resposta: <span class="wrong">${q.options[chosen]?.text || "Não respondeu"}</span></p>
              <p>Correta: <span class="correct">${q.options[correctIndex].text}</span></p>
            </div>
          `;
        }
      });

      errorsDiv.innerHTML = html || "<p>Você acertou todas — parabéns! 🎉</p>";

    } else {
      currentIndex++;
      showQuestion(currentIndex);
    }
  });

  retryBtn.addEventListener("click", () => {
    result.classList.add("hidden");
    quiz.classList.remove("hidden");
    answers = [];
    currentIndex = 0;
    showQuestion(currentIndex);
  });

});
