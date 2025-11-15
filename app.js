const quizQuestions = [
  {
    id: 1,
    question:
      "JavaScript-də dəyişən yaratmaq üçün hansı açar söz istifadə olunur?",
    options: ["var", "let", "const", "hamısı"],
    correctAnswer: "hamısı",
  },
  {
    id: 3,
    question: "Array-in uzunluğunu necə tapmaq olar?",
    options: ["array.count", "array.length", "array.size()", "array.items()"],
    correctAnswer: "array.length",
  },
  {
    id: 4,
    question: "JavaScript-də '==' və '===' fərqi nədir?",
    options: [
      "'==' tip çevirmə edir, '===' etmir",
      "Heç bir fərq yoxdur",
      "'===' tip çevirmə edir, '==' etmir",
      "Hər ikisi eyni işləyir",
    ],
    correctAnswer: "'==' tip çevirmə edir, '===' etmir",
  },
  {
    id: 5,
    question: "JSON nə üçün istifadə olunur?",
    options: [
      "Rəsm çəkmək üçün",
      "Məlumat saxlamaq və ötürmək üçün",
      "Audio faylları oynatmaq üçün",
      "Video redaktə üçün",
    ],
    correctAnswer: "Məlumat saxlamaq və ötürmək üçün",
  },
  {
    id: 6,
    question: "JavaScript-də funksiya necə yaradılır?",
    options: [
      "function myFunc() {}",
      "create function myFunc() {}",
      "def myFunc() {}",
      "new Function myFunc()",
    ],
    correctAnswer: "function myFunc() {}",
  },
  {
    id: 7,
    question: "'NaN' nə deməkdir?",
    options: [
      "Not a Number",
      "New and Null",
      "Next available Node",
      "Name as Number",
    ],
    correctAnswer: "Not a Number",
  },
  {
    id: 8,
    question: "Hansi metod array-in sonuna element əlavə edir?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctAnswer: "push()",
  },
  {
    id: 9,
    question: "JavaScript-də hansı məlumat tipi yoxdur?",
    options: ["Number", "Float", "Boolean", "Undefined"],
    correctAnswer: "Float",
  },
  {
    id: 10,
    question: "console.log() funksiyası nə edir?",
    options: [
      "Ekrana məlumat çap edir",
      "HTML-i dəyişir",
      "Yeni fayl yaradır",
      "Brauzeri bağlayır",
    ],
    correctAnswer: "Ekrana məlumat çap edir",
  },
];

const userAnswers = [];

const questionContainer = document.getElementById("questionContainer");

const showQuestions = (arr) => {
  arr.forEach((item, index) => {
    questionContainer.innerHTML += `<div class="question">
        <p>${index + 1}) ${item.question}</p>
        <div class="options"></div>
      </div>`;
  });

  const options = document.querySelectorAll(".options");
  options.forEach((option, index) => {
    arr[index].options.forEach((item) => {
      option.innerHTML += `<label class="option">
            <input type="radio" name="${index}" value="${item}" onchange="chooseAnswer('${index}','${item}')" />
            <span class="dot"></span>
            <span class="text">${item}</span>
          </label>`;
    });
  });
};

const chooseAnswer = (index, answer) => {
  const question = quizQuestions[index];
  const isCorrect = question.correctAnswer === answer;

  const userAnswer = {
    id: question.id,
    question: question.question,
    isCorrect: isCorrect,
    options: question.options,
    selectedOption: answer,
    correctAnswer: question.correctAnswer,
  };

  const isOK = userAnswers.findIndex((q) => q.id === question.id);

  if (isOK === -1) {
    userAnswers.push(userAnswer);
  } else {
    userAnswers.splice(isOK, 1, userAnswer);
  }
};

showQuestions(quizQuestions);

const form = document.getElementById("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  e.target.style.display = "none";
  const result = document.getElementById("result");

  const questionsCount = userAnswers.length;

  result.innerHTML = `<div>${questionsCount} suala cavab verilib</div>`;

  userAnswers.forEach((item, index) => {
    result.innerHTML += `<div class="question">
        <p>${index + 1}) ${item.question}</p>
        <div class="userOptions"></div>
      </div>`;
  });


  let correctAnswerCount = 0;
  let wrongAnswerCount = 0
  const options = document.querySelectorAll(".userOptions");
  options.forEach((option, index) => {
    userAnswers[index].options.forEach((item) => {
      let bgcolor = "";

      if((item === userAnswers[index].selectedOption) && userAnswers[index].isCorrect) {
            bgcolor = "green"
            correctAnswerCount++
        }else if((item === userAnswers[index].selectedOption) && !userAnswers[index].isCorrect) {
            bgcolor = "red"
            wrongAnswerCount++
        }
      option.innerHTML += `<label class="option" style="background:${bgcolor}">
            <span class="text">${item}</span>
          </label>`;
    });
  });


  result.innerHTML += `
    <div>duzgun cavablarin sayi: ${correctAnswerCount}</div>
    <div>yalnis cavablarin sayi: ${wrongAnswerCount}</div>
  ` 
});
