
// Registration Form
const registerForm = document.getElementById("registerform");

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("username").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
      alert("Please fill all fields");
      return;
    }

    if (localStorage.getItem(name)) {
      alert("User already exists!");
      return;
    }

    let userData = {
      email: email,
      password: password,
    };

    localStorage.setItem(name, JSON.stringify(userData));
    alert("Registration Successfully");
    window.location.href = "login.html"; 
  });
}

// Login Form
const loginForm = document.getElementById("loginform");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    var storedUser = localStorage.getItem(username);

    if (storedUser === null) {
      alert("User does not exist");
      return;
    }

    var parsedUser = JSON.parse(storedUser);

    if (parsedUser.password === password) {
      alert("Login Successfully");
      window.location.href = "quiz.html";
    } else {
      alert("Incorrect Password");
    }
  });
}


const questions = [

{
    question: "What is the capital of France?",
    answers : [
        { text: "Berlin", correct: false },
        { text: "Madrid", correct: false },
        { text: "Paris", correct: true },
        { text: "Rome", correct: false }
    ]
},
{
 question: "Which planet is called a red planet?",
    answers : [
        { text: "Mars", correct: true},
        { text: "jupiter", correct: false },
        { text: "earth", correct: false },
        { text: "uranus", correct: false }
    ]


},

{

 question: "Who is the greatest ruler of India?",
    answers : [
        { text: "Ratan", correct: false},
        { text: "Mahatma Gandhi", correct: false },
        { text: "Ashoka", correct: true },
        { text: "Murad Abadi", correct: false }
    ]




},


{

 question: "Eggs are rich in??",
    answers : [
        { text: "protein", correct: true},
        { text: "carbohydrates", correct: false },
        { text: "fats", correct: false },
        { text: "calcium", correct: false }
    ]





},

{
    question: "Which is the largest continent?",
        answers : [
            { text: "Africa", correct: false},
            { text: "Asia", correct: true },
            { text: "Europe", correct: false },
            { text: "Australia", correct: false }
        ]
},
{
    question: "Which is the smallest continent?",
        answers : [
            { text: "Antarctica", correct: false},
            { text: "Australia", correct: true },
            { text: "Europe", correct: false },
            { text: "Asia", correct: false }
        ]
},

{
    question: "Which is the largest ocean?",
        answers : [
            { text: "Atlantic Ocean", correct: false},
            { text: "Indian Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
            { text: "Arctic Ocean", correct: false }
        ]
},

{
    question: "Which is the smallest ocean?",
        answers : [
            { text: "Atlantic Ocean", correct: false},
            { text: "Indian Ocean", correct: false },
            { text: "Pacific Ocean", correct: false },
            { text: "Arctic Ocean", correct: true }
        ]
},

{
    question: "Which is the largest desert?",
        answers : [
            { text: "Sahara Desert", correct: true},
            { text: "Arabian Desert", correct: false },
            { text: "Gobi Desert", correct: false },
            { text: "Kalahari Desert", correct: false }
        ]
},


{
    question: "Which is the smallest desert?",
        answers : [
            { text: "Gobi Desert", correct: false},
            { text: "Kalahari Desert", correct: false },
            { text: "Atacama Desert", correct: true },
            { text: "Sahara Desert", correct: false }
        ]
},


{
    question: "Which is the largest river?",
        answers : [
            { text: "Amazon River", correct: true},
            { text: "Nile River", correct: false },
            { text: "Yangtze River", correct: false },
            { text: "Mississippi River", correct: false }
        ]
},

{
    question: "Which is the smallest river?",
        answers : [
            { text: "Amazon River", correct: false},
            { text: "Nile River", correct: false },
            { text: "D River", correct: true },
            { text: "Yangtze River", correct: false }
        ]
},

{
    question: "Which is the largest mountain?",
        answers : [
            { text: "K2", correct: false},
            { text: "Mount Everest", correct: true },
            { text: "Kangchenjunga", correct: false },
            { text: "Lhotse", correct: false }
        ]
},

{
    question: "Which is the smallest mountain?",
        answers : [
            { text: "Mount Everest", correct: false},
            { text: "K2", correct: false },
            { text: "Mount Wilson", correct: true },
            { text: "Kangchenjunga", correct: false }
        ]
},

{
    question: "Which is the largest country?",
        answers : [
            { text: "China", correct: false},
            { text: "Russia", correct: true },
            { text: "Canada", correct: false },
            { text: "United States", correct: false }
        ]
},

{
    question: "Which is the smallest country?",
        answers : [
            { text: "Vatican City", correct: true},
            { text: "Monaco", correct: false },
            { text: "Nauru", correct: false },
            { text: "Tuvalu", correct: false }
        ]
},

{
    question: "Which is the largest lake?",
        answers : [
            { text: "Caspian Sea", correct: true},
            { text: "Lake Superior", correct: false },
            { text: "Lake Victoria", correct: false },
            { text: "Lake Huron", correct: false }
        ]
},

{
    question: "Which is the smallest lake?",
        answers : [
            { text: "Lake Baikal", correct: false},
            { text: "Lake Titicaca", correct: false },
            { text: "Lake Bled", correct: true },
            { text: "Lake Geneva", correct: false }
        ]
},

{
    question: "Which is the largest island?",
        answers : [
          
            { text: "New Guinea", correct: false },
            { text: "Borneo", correct: false },
              { text: "Greenland", correct: true},
            { text: "Madagascar", correct: false }
        ]
},

{
    question: "Which is the smallest island?",
        answers : [
            { text: "Bishop Rock", correct: true},
            { text: "Nauru", correct: false },
            { text: "Bali", correct: false },
            { text: "Malta", correct: false }
        ]
},

{
    question: "Which is the largest volcano?",
        answers : [
            { text: "Kilauea", correct: false },
                 { text: "Mauna Loa", correct: true},
            { text: "Mount St. Helens", correct: false },
            { text: "Mount Fuji", correct: false }
        ]
},

{
    question: "Which is the smallest volcano?",
        answers : [
            { text: "Taal Volcano", correct: true},
            { text: "Kilauea", correct: false },
            { text: "Mount St. Helens", correct: false },
            { text: "Mount Fuji", correct: false },
               { text: "Taal Volcano", correct: true}
        ]
},
{
    question: "Which is the largest city?",
    answers : [
        { text: "Tokyo", correct: true},
        { text: "Delhi", correct: false },
        { text: "Shanghai", correct: false },
        { text: "Sao Paulo", correct: false }
    ]
},

{
    question: "Which is the smallest city?",
    answers : [
        { text: "Vatican City", correct: true},
        { text: "Monaco", correct: false },
        { text: "Nauru", correct: false },
        { text: "Tuvalu", correct: false }
    ]
},

{
    question: "Which is the largest continent?",
    answers : [
        { text: "Asia", correct: true},
        { text: "Africa", correct: false },
        { text: "North America", correct: false },
        { text: "South America", correct: false }
    ]
},

{
    question: "Which is the smallest continent?",
    answers : [
        { text: "Australia", correct: true},
        { text: "Europe", correct: false },
        { text: "Antarctica", correct: false },
        { text: "South America", correct: false }
    ]
},

{
    question: "Which is the largest country in Africa?",
    answers : [
        { text: "Nigeria", correct: false},
        { text: "Egypt", correct: false },
        { text: "Algeria", correct: true },
        { text: "South Africa", correct: false }
    ]
},

{
    question: "Which is the smallest country in Africa?",
    answers : [
        
        { text: "Gambia", correct: false },
        { text: "Djibouti", correct: false },
        { text: "Comoros", correct: false },
        {text: "Seychelles", correct: true}
    ]
},


{
    question: "Which is the largest country in Asia?",
    answers : [
      
        { text: "India", correct: false },
          { text: "China", correct: true},
        { text: "Indonesia", correct: false },
        { text: "Pakistan", correct: false }
    ]
},

{
    question: "Which is the smallest country in Asia?",
    answers : [
     
        { text: "Singapore", correct: false },
        { text: "Bhutan", correct: false },
        { text: "Brunei", correct: false },
           { text: "Maldives", correct: true},
    ]
}
 ];


const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const timerElement = document.getElementById("timer");

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 10;
let timer;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function startTimer() {
    clearInterval(timer); 
    timeLeft = 10;
    timerElement.innerHTML = `Time Left: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;
        timerElement.innerHTML = `Time Left: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            disableButtons();
            nextButton.style.display = "block";
        }
    }, 1000);
}

function showQuestion() {
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
    });

    startTimer(); 
}

function resetState() {
    clearInterval(timer); 
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function disableButtons() {
    Array.from(answerButtons.children).forEach(button => {
        button.disabled = true;
    });
}

function selectAnswer(e) {
    clearInterval(timer); 
    const selectedBtn = e.target;
    const iscorrect = selectedBtn.dataset.correct === "true";
    if (iscorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    if (currentQuestionIndex === questions.length - 1) {
        nextButton.innerHTML = "Show Score";
    }

    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();