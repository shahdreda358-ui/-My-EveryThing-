
// // const questions = [

// //     // {
// //     //     question: "أول يوم لينا كان إمتى؟ ❤️",

// //     //     answers: [
// //     //         {
// //     //             text: "6/7/2025",
// //     //             correct: true
// //     //         },

// //     //         {
// //     //             text: "30/2/2025",
// //     //             correct: false
// //     //         }
// //     //     ]
// //     // },

// //     {
// //         question: "بتحب مين اكتر❤️",

// //         answers: [
// //             {
// //                 text: "انا طبعاا❤️",
// //                 correct: true
// //             },

// //             {
// //                 text: "😂بسبوسه",
// //                 correct: false
// //             }
// //         ]
// //     },



// //     {
// //         question: "لو زعلت منك، تعمل إيه؟ 😤",

// //         answers: [
// //             {
// //                 text: "تصالحني طبعاا ❤️",
// //                 correct: true
// //             },

// //             {
// //                 text: "تصالحني بردو معندكش اوبشن😂",
// //                 correct: false
// //             }
// //         ]
// //     },
// //     // {
// //     //     question: "امتي يوم خطوبتنا لو فاكر  😂",

// //     //     answers: [
// //     //         {
// //     //             text: "16/7❤️",
// //     //             correct: true
// //     //         },

// //     //         {
// //     //             text: "12/7😌",
// //     //             correct: false
// //     //         }
// //     //     ]
// //     // },


// //     // {
// //     //     question: "إيه أهم حاجة بينا؟ ❤️",

// //     //     answers: [
// //     //         {
// //     //             text: "الحب والاهتمام ❤️",
// //     //             correct: true
// //     //         },

// //     //         {
// //     //             text: "الخناق 😂",
// //     //             correct: false
// //     //         }
// //     //     ]
// //     // },

// //     {
// //         question: "هتفضل معايا؟ 🥹❤️",

// //         answers: [
// //             {
// //                 text: "طبعًا للأبد ❤️",
// //                 correct: true
// //             },

// //             {
// //                 text: "مش عارف 😂",
// //                 correct: false
// //             }
// //         ]
// //     }

// // ];

// // let currentQuestion = 0;

// // let answers = [];

// // let score = 0;


// // const questionElement =
// //     document.getElementById("question");

// // const questionNumber =
// //     document.getElementById("questionNumber");

// // const answersContainer =
// //     document.querySelector(".answers");

// // const questionCard =
// //     document.querySelector(".question-card");

// // const resultCard =
// //     document.getElementById("resultCard");

// // const resultIcon =
// //     document.getElementById("resultIcon");

// // const resultTitle =
// //     document.getElementById("resultTitle");

// // const resultMessage =
// //     document.getElementById("resultMessage");

// // const quizNextBtn =
// //     document.getElementById("quizNextBtn");

// // const quizPrevBtn =
// //     document.getElementById("quizPrevBtn");

// // const finalCard =
// //     document.getElementById("finalCard");

// // const scoreElement =
// //     document.getElementById("score");


// // function showQuestion() {

// //     const current = questions[currentQuestion];


// //     questionElement.textContent =
// //         current.question;


// //     questionNumber.textContent =
// //         `Question ${currentQuestion + 1} / ${questions.length}`;


// //     answersContainer.innerHTML = "";


// //     current.answers.forEach((answer, index) => {

// //         const button =
// //             document.createElement("button");


// //         button.classList.add("answer");


// //         button.textContent =
// //             answer.text;


// //         if (answers[currentQuestion] !== undefined) {

// //             if (answers[currentQuestion].index === index) {

// //                 button.classList.add("selected");

// //             }

// //         }


// //         button.addEventListener("click", function () {

// //             selectAnswer(answer.correct, index);

// //         });


// //         answersContainer.appendChild(button);

// //     });


// //     if (currentQuestion === 0) {

// //         quizPrevBtn.disabled = true;

// //     } else {

// //         quizPrevBtn.disabled = false;

// //     }

// //     if (currentQuestion === questions.length - 1) {

// //         quizNextBtn.textContent = "Finish ❤️";

// //     } else {

// //         quizNextBtn.textContent = "Next ❤️";

// //     }

// // }


// // function selectAnswer(correct, answerIndex) {

// //     answers[currentQuestion] = {

// //         index: answerIndex,

// //         correct: correct

// //     };


// //     calculateScore();


// //     questionCard.style.display = "none";

// //     resultCard.style.display = "block";


// //     if (correct) {

// //         resultIcon.textContent = "🥰";

// //         resultTitle.textContent =
// //             "شطووور اويي❤️";

// //         resultMessage.textContent =
// //             "إيه الجمال ده!   😂❤️";

// //     } else {

// //         resultIcon.textContent = "😤";

// //         resultTitle.textContent =
// //             "تحفههههههه";

// //         resultMessage.textContent =
// //             " ! إزاي تختار الإجابة دي😂💔";

// //     }

// // }

// // function calculateScore() {

// //     score = 0;


// //     answers.forEach(answer => {

// //         if (answer && answer.correct) {

// //             score++;

// //         }

// //     });

// // }

// // quizNextBtn.addEventListener("click", function () {


// //     if (currentQuestion < questions.length - 1) {

// //         currentQuestion++;

// //         resultCard.style.display = "none";

// //         questionCard.style.display = "block";

// //         showQuestion();

// //     }


// //     else {

// //         resultCard.style.display = "none";

// //         questionCard.style.display = "none";

// //         showFinalResult();

// //     }

// // });

// // quizPrevBtn.addEventListener("click", function () {


// //     if (currentQuestion > 0) {

// //         currentQuestion--;

// //         resultCard.style.display = "none";

// //         finalCard.style.display = "none";

// //         questionCard.style.display = "block";

// //         showQuestion();

// //     }

// // });


// // function showFinalResult() {

// //     calculateScore();


// //     finalCard.style.display = "block";


// //     scoreElement.textContent =
// //         `نتيجتك: ${score} / ${questions.length}`;


// //     const finalMessage =
// //         document.querySelector(".final-message");


// //     if (score === questions.length) {

// //         finalMessage.textContent =
// //             "برافوو عليك! كده أنت عارفني أكتر من نفسي 😂❤️";

// //     }

// //     else if (score >= questions.length / 2) {

// //         finalMessage.textContent =
// //             "مش وحش 😂❤️ بس محتاج تذاكرني أكتر!";

// //     }

// //     else {

// //         finalMessage.textContent =
// //             "ليلتك سودا رسمي 😂😤❤️";

// //     }

// // }


// // showQuestion(); 
// const questions = [

//     {
//         question: "لو زعلت منك، تعمل إيه؟ 😤❤️",

//         answers: [
//             {
//                 text: "أصالحك طبعًا وأراضيكي ❤️",
//                 correct: true,
//                 response: {
//                     icon: "🥰",
//                     title: "كده الكلام الصح! ❤️",
//                     message: "عارفة إنك مستحيل تسيبني زعلانة منك 🥹❤️"
//                 }
//             },

//             {
//                 text: "أسيبك شوية لحد ما تهدي 😂",
//                 correct: false,
//                 response: {
//                     icon: "😤",
//                     title: "إجابة غلط 😂",
//                     message: "يعني هتسيبني وأنا زعلانة كمان؟! لا يا حبيبي مش هينفع 😂❤️"
//                 }
//             }
//         ]
//     },

//     {
//         question: "إيه أكتر حاجة بتحبها فيا؟ 🥹❤️",

//         answers: [
//             {
//                 text: "كل حاجة فيكي ❤️",
//                 correct: true,
//                 response: {
//                     icon: "😍",
//                     title: "الإجابة اللي كنت مستنياها ❤️",
//                     message: "وأنا كمان بحب فيك كل حاجة، حتى الحاجات اللي بتجنني 😂❤️"
//                 }
//             },

//             {
//                 text: "ضحكتك بس 😂",
//                 correct: false,
//                 response: {
//                     icon: "😂",
//                     title: "بس كده؟! 😤",
//                     message: "ضحكتي حلوة آه... بس أنا كلها حلوة يا أستاذ 😂❤️"
//                 }
//             }
//         ]
//     },

//     {
//         question: "هتفضل معايا مهما حصل؟ 🥹❤️",

//         answers: [
//             {
//                 text: "طبعًا للأبد ❤️",
//                 correct: true,
//                 response: {
//                     icon: "🥹❤️",
//                     title: "كنت عارفة إنك هتقول كده ❤️",
//                     message: "خلاص اتفقنا... مفيش هروب مني بقى 😂❤️"
//                 }
//             },

//             {
//                 text: "هفكر 😂",
//                 correct: false,
//                 response: {
//                     icon: "😤💔",
//                     title: "هتفكر؟! 😭",
//                     message: "خلاص بقى ليلتك سودا رسمي 😂😤❤️"
//                 }
//             }
//         ]
//     }

// ];


// let currentQuestion = 0;
// let answers = [];
// let score = 0;


// // =========================
// // Elements
// // =========================

// const questionElement =
//     document.getElementById("question");

// const questionNumber =
//     document.getElementById("questionNumber");

// const answersContainer =
//     document.querySelector(".answers");

// const questionCard =
//     document.querySelector(".question-card");

// const resultCard =
//     document.getElementById("resultCard");

// const resultIcon =
//     document.getElementById("resultIcon");

// const resultTitle =
//     document.getElementById("resultTitle");

// const resultMessage =
//     document.getElementById("resultMessage");

// const quizNextBtn =
//     document.getElementById("quizNextBtn");

// const quizPrevBtn =
//     document.getElementById("quizPrevBtn");

// const finalCard =
//     document.getElementById("finalCard");

// const scoreElement =
//     document.getElementById("score");


// // =========================
// // Show Question
// // =========================

// function showQuestion() {

//     const current = questions[currentQuestion];

//     questionElement.textContent =
//         current.question;

//     questionNumber.textContent =
//         `Question ${currentQuestion + 1} / ${questions.length}`;

//     answersContainer.innerHTML = "";


//     current.answers.forEach((answer, index) => {

//         const button =
//             document.createElement("button");

//         button.classList.add("answer");

//         button.textContent =
//             answer.text;


//         // لو كان اختار إجابة قبل كده
//         if (answers[currentQuestion] !== undefined) {

//             if (answers[currentQuestion].index === index) {

//                 button.classList.add("selected");

//             }
//         }


//         button.addEventListener("click", function () {

//             selectAnswer(answer, index);

//         });


//         answersContainer.appendChild(button);

//     });


//     // Previous Button

//     if (currentQuestion === 0) {

//         quizPrevBtn.disabled = true;

//     } else {

//         quizPrevBtn.disabled = false;

//     }


//     // Next Button

//     if (currentQuestion === questions.length - 1) {

//         quizNextBtn.textContent = "Finish ❤️";

//     } else {

//         quizNextBtn.textContent = "Next ❤️";

//     }

// }


// // =========================
// // Select Answer
// // =========================

// function selectAnswer(answer, answerIndex) {

//     answers[currentQuestion] = {

//         index: answerIndex,

//         correct: answer.correct

//     };


//     calculateScore();


//     // Hide Question

//     questionCard.style.display = "none";


//     // Show Result

//     resultCard.style.display = "block";


//     // Response

//     resultIcon.textContent =
//         answer.response.icon;

//     resultTitle.textContent =
//         answer.response.title;

//     resultMessage.textContent =
//         answer.response.message;

// }


// // =========================
// // Calculate Score
// // =========================

// function calculateScore() {

//     score = 0;


//     answers.forEach(answer => {

//         if (answer && answer.correct) {

//             score++;

//         }

//     });

// }


// // =========================
// // Next Button
// // =========================

// quizNextBtn.addEventListener("click", function () {


//     if (currentQuestion < questions.length - 1) {

//         currentQuestion++;


//         resultCard.style.display = "none";

//         questionCard.style.display = "block";


//         showQuestion();

//     }


//     else {

//         resultCard.style.display = "none";

//         questionCard.style.display = "none";


//         showFinalResult();

//     }

// });


// // =========================
// // Previous Button
// // =========================

// quizPrevBtn.addEventListener("click", function () {


//     if (currentQuestion > 0) {

//         currentQuestion--;


//         resultCard.style.display = "none";

//         finalCard.style.display = "none";

//         questionCard.style.display = "block";


//         showQuestion();

//     }

// });


// // =========================
// // Final Result
// // =========================

// function showFinalResult() {

//     calculateScore();


//     finalCard.style.display = "block";


//     scoreElement.textContent =
//         `نتيجتك: ${score} / ${questions.length}`;


//     const finalMessage =
//         document.querySelector(".final-message");


//     if (score === questions.length) {

//         finalMessage.textContent =
//             "برافوو عليك! 🥹❤️ كده أنت عارفني أكتر من نفسي، تستاهل المفاجأة بقى! 😂❤️";

//     }

//     else if (score >= questions.length / 2) {

//         finalMessage.textContent =
//             "مش وحش خالص 😂❤️ واضح إنك بتذاكرني... بس محتاج تركيز أكتر شوية 🥹";

//     }

//     else {

//         finalMessage.textContent =
//             "ليلتك سودا رسمي 😂😤❤️ واضح إننا محتاجين نعيد الذكريات من الأول!";

//     }

// }


// // =========================
// // Start Quiz
// // =========================

// showQuestion();




const questions = [

    // السؤال الأول
    {
        question: "بتحب مين أكتر؟ ❤️",

        answers: [

            {
                text: "أنا طبعًا ❤️",
                correct: true,

                response: {
                    icon: "🥰",
                    title: "شطووور يا حبيبي ❤️",
                    message: "كده عرفت تختار صح 😂❤️"
                }
            },

            {
                text: "بسبوسه 😂",
                correct: false,

                response: {
                    icon: "😂",
                    title: "والله؟؟😂",
                    message: "اجهز النكد ؟؟؟😂❤️"
                }
            }

        ]
    },


    // السؤال الثاني
    {
        question: "مين أكتر شخص بيدلع التاني؟ 🥹❤️",

        answers: [

            {
                text: "أنا ❤️",
                correct: true,

                response: {
                    icon: "🥰",
                    title: "شاطر ❤️",
                    message: "عارفة إنك مش هتقدر تنكر الحقيقة 😂❤️"
                }
            },

            {
                text: "إنتِ ❤️",
                correct: false,

                response: {
                    icon: "😂",
                    title: "أفضالي الأول يا حبيبي 😂❤️",
                    message: "أنا اللي بدلعك أصلًا، متحاولش تقلب الترابيزة 😂❤️"
                }
            }

        ]
    },


    // السؤال الثالث
    {
        question: "لو زعلت منك، تعمل إيه؟ 😤❤️",

        answers: [

            {
                text: "أصالحك طبعًا ❤️",
                correct: true,

                response: {
                    icon: "🥰",
                    title: "شطووووور ❤️",
                    message: "كده الكلام الصح يا حبيبي 😂❤️"
                }
            },

            {
                text: "أصالحك بردو، مفيش أوبشن 😂",
                correct: true,

                response: {
                    icon: "😍",
                    title: "شطور وبحبك ❤️",
                    message: "المهم إنك عارف إن مفيش هروب من المصالحة 😂❤️"
                }
            }

        ]
    }

];


let currentQuestion = 0;

let answers = [];

let score = 0;


// ==============================
// Elements
// ==============================

const questionElement =
    document.getElementById("question");

const questionNumber =
    document.getElementById("questionNumber");

const answersContainer =
    document.querySelector(".answers");

const questionCard =
    document.querySelector(".question-card");

const resultCard =
    document.getElementById("resultCard");

const resultIcon =
    document.getElementById("resultIcon");

const resultTitle =
    document.getElementById("resultTitle");

const resultMessage =
    document.getElementById("resultMessage");

const quizNextBtn =
    document.getElementById("quizNextBtn");

const quizPrevBtn =
    document.getElementById("quizPrevBtn");

const finalCard =
    document.getElementById("finalCard");

const scoreElement =
    document.getElementById("score");


// ==============================
// Show Question
// ==============================

function showQuestion() {

    const current = questions[currentQuestion];

    questionElement.textContent =
        current.question;


    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;


    answersContainer.innerHTML = "";


    current.answers.forEach((answer, index) => {

        const button =
            document.createElement("button");


        button.classList.add("answer");


        button.textContent =
            answer.text;


        // لو السؤال اتجاوب عليه قبل كده
        if (answers[currentQuestion] !== undefined) {

            if (answers[currentQuestion].index === index) {

                button.classList.add("selected");

            }

        }


        button.addEventListener("click", function () {

            selectAnswer(answer, index);

        });


        answersContainer.appendChild(button);

    });


    // زرار Previous

    if (currentQuestion === 0) {

        quizPrevBtn.disabled = true;

    } else {

        quizPrevBtn.disabled = false;

    }


    // زرار Next

    if (currentQuestion === questions.length - 1) {

        quizNextBtn.textContent = "Finish ❤️";

    } else {

        quizNextBtn.textContent = "Next ❤️";

    }

}


// ==============================
// Select Answer
// ==============================

function selectAnswer(answer, answerIndex) {

    answers[currentQuestion] = {

        index: answerIndex,

        correct: answer.correct

    };


    calculateScore();


    // نخفي السؤال

    questionCard.style.display = "none";


    // نظهر الرد

    resultCard.style.display = "block";


    resultIcon.textContent =
        answer.response.icon;


    resultTitle.textContent =
        answer.response.title;


    resultMessage.textContent =
        answer.response.message;

}


// ==============================
// Calculate Score
// ==============================

function calculateScore() {

    score = 0;


    answers.forEach(answer => {

        if (answer && answer.correct) {

            score++;

        }

    });

}


// ==============================
// Next Button
// ==============================

quizNextBtn.addEventListener("click", function () {


    if (currentQuestion < questions.length - 1) {

        currentQuestion++;


        resultCard.style.display = "none";

        questionCard.style.display = "block";


        showQuestion();

    }

    else {

        resultCard.style.display = "none";

        questionCard.style.display = "none";


        showFinalResult();

    }

});


// ==============================
// Previous Button
// ==============================

quizPrevBtn.addEventListener("click", function () {


    if (currentQuestion > 0) {

        currentQuestion--;


        resultCard.style.display = "none";

        finalCard.style.display = "none";

        questionCard.style.display = "block";


        showQuestion();

    }

});


// ==============================
// Final Result
// ==============================

function showFinalResult() {

    calculateScore();


    finalCard.style.display = "block";


    scoreElement.textContent =
        `نتيجتك: ${score} / ${questions.length}`;


    const finalMessage =
        document.querySelector(".final-message");


    if (score === questions.length) {

        finalMessage.textContent =
            "برافوووو عليك 😂❤️ كده أنت عارف تختار كل الإجابات الصح!";

    }

    else if (score >= questions.length / 2) {

        finalMessage.textContent =
            "شاطر يا حبيبي 😂❤️ بس كان ممكن تبقى أحلى من كده!";

    }

    else {

        finalMessage.textContent =
            "تحفههههه 😂😤❤️ إنت محتاج تذاكرني أكتر!";

    }

}


// ==============================
// Start Quiz
// ==============================

showQuestion();