document.addEventListener('DOMContentLoaded', () => {

    // ---- آواز کے لیے API ----
    const synth = window.speechSynthesis;
    let TTS_ENABLED = ('speechSynthesis' in window);

    if (!TTS_ENABLED) {
        console.log("Speech synthesis not supported by this browser.");
    }

    // ---- کوئز کا ڈیٹا ----
    const getQuizQuestions = (quizType) => {
        if (quizType === 'math') {
            const questions = [];
            for (let i = 0; i < 30; i++) {
                const n1 = Math.floor(Math.random() * 20) + 1;
                const n2 = Math.floor(Math.random() * 20) + 1;
                const qText = `${n1} + ${n2} = ?`;
                const ans = n1 + n2;
                let options = new Set([ans]);
                while (options.size < 4) {
                    options.add(Math.floor(Math.random() * 21) + Math.max(1, ans - 10));
                }
                questions.push({
                    question_en: qText,
                    question_ur: "",
                    options: Array.from(options).sort(() => Math.random() - 0.5),
                    answer: ans
                });
            }
            console.log(`Loaded ${questions.length} math questions.`);
            return questions;
        } else {
            const base = [
            {"q_en": "What color is a banana?", "q_ur": "کیلے کا رنگ کیا ہے؟", "o": ["Red", "Blue", "Green"], "a": "Yellow"},
            {"q_en": "What sound does a cat make?", "q_ur": "بلی کیسی آواز نکالتی ہے؟", "o": ["Woof", "Moo", "Oink"], "a": "Meow"},
            {"q_en": "Which animal lives in water?", "q_ur": "کون سا جانور پانی میں رہتا ہے؟", "o": ["Lion", "Monkey", "Elephant"], "a": "Fish"},
            {"q_en": "What color is the sky?", "q_ur": "آسمان کا رنگ کیا ہے؟", "o": ["Pink", "Yellow", "Green"], "a": "Sky blue"},
            {"q_en": "What is a computer?", "q_ur": "کمپیوٹر کیا ہے؟", "o": ["Cartoon", "Pen", "Fruit"], "a": "Machine"},
            {"q_en": "What color is the grass?", "q_ur": "گھاس کا رنگ کیا ہے؟", "o": ["Black", "Pink", "Orange"], "a": "Green"},
            {"q_en": "How many fingers are on one hand?", "q_ur": "ایک ہاتھ میں کتنی انگلیاں ہوتی ہیں؟", "o": ["3", "18", "6"], "a": "5"},
            {"q_en": "What shape is the sun?", "q_ur": "سورج کی شکل کیسی ہے؟", "o": ["Square", "Triangle", "Star"], "a": "Round"},
            {"q_en": "How many colors are in a rainbow?", "q_ur": "قوس قزح میں کتنے رنگ ہوتے ہیں؟", "o": ["4", "10", "9"], "a": "7"},
            {"q_en": "What do bees make?", "q_ur": "شہد کی مکھیاں کیا بناتی ہیں؟", "o": ["Milk", "Juice", "Water"], "a": "Honey"},
            {"q_en": "Who is the 'King of the Jungle'?", "q_ur": "جنگل کا بادشاہ کون ہے؟", "o": ["Tiger", "Bear", "Zebra"], "a": "Lion"},
            {"q_en": "What do we write with on a blackboard?", "q_ur": "ہم بلیک بورڈ پر کس چیز سے لکھتے ہیں؟", "o": ["Pen", "Pencil", "Crayon"], "a": "Chalk"},
            {"q_en": "What is the color of an apple?", "q_ur": "سیب کا رنگ کیا ہے؟", "o": ["Blue", "Orange", "Yellow"], "a": "Red"},
            {"q_en": "What sound does a dog make?", "q_ur": "کتا کیسی آواز نکالتا ہے؟", "o": ["Meow", "Hiss", "Moo"], "a": "Woof"},
            {"q_en": "How many wheels does a bicycle have?", "q_ur": "سائیکل کے کتنے پہیے ہوتے ہیں؟", "o": ["1", "3", "4"], "a": "2"},
            {"q_en": "What do we drink that comes from a cow?", "q_ur": "ہم گائے سے آنے والی کونسی چیز پیتے ہیں؟", "o": ["Soda", "Juice", "Tea"], "a": "Milk"},
            {"q_en": "Which of these is a fruit?", "q_ur": "ان میں سے کون سا ایک پھل ہے؟", "o": ["Carrot", "Broccoli", "Potato"], "a": "Orange"},
            {"q_en": "What do you wear on your feet?", "q_ur": "آپ اپنے پاؤں میں کیا پہنتے ہیں؟", "o": ["Hat", "Gloves", "Shirt"], "a": "Shoes"},
            {"q_en": "What is the baby of a cat called?", "q_ur": "بلی کے بچے کو کیا کہتے ہیں؟", "o": ["Puppy", "Calf", "Joey"], "a": "Kitten"},
            {"q_en": "Which animal can fly?", "q_ur": "کون سا جانور اڑ سکتا ہے؟", "o": ["Dog", "Cat", "Fish"], "a": "Bird"},
            {"q_en": "What is the opposite of 'Hot'?", "q_ur": "'گرم' کا الٹ کیا ہے؟", "o": ["Warm", "Spicy", "Sunny"], "a": "Cold"},
            {"q_en": "What has a screen and a keyboard?", "q_ur": "کس چیز کی اسکرین اور کی بورڈ ہوتا ہے؟", "o": ["Book", "Table", "Chair"], "a": "Computer"},
            {"q_en": "Which shape has three sides?", "q_ur": "کس شکل کے تین کونے ہوتے ہیں؟", "o": ["Circle", "Square", "Rectangle"], "a": "Triangle"},
            {"q_en": "What do we use to see things far away?", "q_ur": "ہم دور کی چیزیں دیکھنے کے لیے کیا استعمال کرتے ہیں؟", "o": ["Microscope", "Magnifying Glass", "Reading Glasses"], "a": "Telescope"},
            {"q_en": "What is the color of a sunflower?", "q_ur": "سورج مکھی کا رنگ کیا ہے؟", "o": ["Red", "White", "Blue"], "a": "Yellow"},
            {"q_en": "How many days are in a week?", "q_ur": "ایک ہفتے میں کتنے دن ہوتے ہیں؟", "o": ["5", "6", "8"], "a": "7"},
            {"q_en": "What do we use an umbrella for?", "q_ur": "ہم چھتری کس لیے استعمال کرتے ہیں؟", "o": ["Sun", "Wind", "Snow"], "a": "Rain"},
            {"q_en": "Which animal says 'oink'?", "q_ur": "کون سا جانور 'اوئنک' کہتا ہے؟", "o": ["Sheep", "Cow", "Horse"], "a": "Pig"},
            {"q_en": "What is the fastest animal on land?", "q_ur": "زمین پر سب سے تیز جانور کون سا ہے؟", "o": ["Elephant", "Lion", "Turtle"], "a": "Cheetah"},
            {"q_en": "What is the main source of light during the day?", "q_ur": "دن کے وقت روشنی کا بنیادی ذریعہ کیا ہے؟", "o": ["Moon", "Stars", "Lamp"], "a": "Sun"}
            ];
            
            base.sort(() => Math.random() - 0.5); // Shuffle base questions
            
            const questions = base.map(item => {
                let options = new Set(item.o);
                options.add(item.a);
                return {
                    question_en: item.q_en,
                    question_ur: item.q_ur,
                    options: Array.from(options).sort(() => Math.random() - 0.5),
                    answer: item.a
                };
            });
            console.log(`Loaded ${questions.length} english questions.`);
            return questions;
        }
    };

    // ---- عناصر (Elements) ----
    const screens = document.querySelectorAll('.screen');
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainMenuScreen = document.getElementById('main-menu-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const scoreScreen = document.getElementById('score-screen');

    const startButton = document.getElementById('start-button');
    const mathBtn = document.getElementById('math-btn');
    const engBtn = document.getElementById('eng-btn');

    const questionLabel = document.getElementById('question-label');
    const urduQuestionLabel = document.getElementById('urdu-question-label');
    const optionsFrame = document.getElementById('options-frame');
    const optionButtons = optionsFrame.querySelectorAll('.option-button');
    const feedbackLabel = document.getElementById('feedback-label');
    const nextBtn = document.getElementById('next-btn');

    const totalQuestionsLabel = document.getElementById('total-questions');
    const correctAnswersLabel = document.getElementById('correct-answers');
    const wrongAnswersLabel = document.getElementById('wrong-answers');
    const finalScoreLabel = document.getElementById('final-score');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    // ---- ایپ کی حالت (State) ----
    let currentQuizType = '';
    let questions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let backgroundInterval;
    const PASTEL_COLORS = ["#FFB6C1", "#ADD8E6", "#F0E68C", "#D92161", "#DBFF7A", "#E699FF", "#99A2FF", "#FFD899", "#FF99B8", "#08A389", "#43099C", "#9C096B"];


    // ---- فنکشنز ----
    const speak = (text, lang = 'en-US') => {
        if (!TTS_ENABLED) return;
        synth.cancel(); // Cancel any previous speech
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        if (lang === 'ur-PK') {
             const urduVoice = synth.getVoices().find(voice => voice.lang === 'ur-PK');
             if(urduVoice) utterance.voice = urduVoice;
        }
        utterance.rate = 0.9;
        synth.speak(utterance);
    };

    const showScreen = (screenId) => {
        screens.forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    };
    
    const updateBackground = () => {
        const newColor = PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)];
        document.body.style.backgroundColor = newColor;
    };

    const startMainMenu = () => {
        showScreen('main-menu-screen');
        updateBackground();
        backgroundInterval = setInterval(updateBackground, 2000);
    };

    const startQuiz = (quizType) => {
        clearInterval(backgroundInterval);
        document.body.style.backgroundColor = '#FFFACD';
        currentQuizType = quizType;
        questions = getQuizQuestions(quizType);
        currentQuestionIndex = 0;
        score = 0;
        showScreen('quiz-screen');
        displayQuestion();
    };

    const displayQuestion = () => {
        feedbackLabel.textContent = '';
        nextBtn.style.display = 'none';

        const q = questions[currentQuestionIndex];
        questionLabel.textContent = q.question_en;
        speak(q.question_en, 'en-US');

        if (currentQuizType === 'english' && q.question_ur) {
            urduQuestionLabel.textContent = q.question_ur;
            urduQuestionLabel.style.display = 'block';
            urduQuestionLabel.onclick = () => speak(q.question_ur, 'ur-PK');
        } else {
            urduQuestionLabel.style.display = 'none';
        }

        optionButtons.forEach((btn, i) => {
            btn.textContent = q.options[i];
            btn.disabled = false;
            btn.className = 'option-button'; // Reset classes
            btn.onclick = () => selectAnswer(q.options[i], q.answer, btn);
        });
    };

    const selectAnswer = (selected, correct, selectedBtn) => {
        optionButtons.forEach(btn => {
            btn.disabled = true;
            btn.onclick = null;
        });
        
        speak(String(selected));
        const isCorrect = String(selected) === String(correct);

        if (isCorrect) {
            score++;
            feedbackLabel.textContent = "Correct Answer!";
            feedbackLabel.style.color = "#2ECC71";
            selectedBtn.classList.add('correct');
            speak("Correct");
        } else {
            feedbackLabel.textContent = "Wrong Answer!";
            feedbackLabel.style.color = "#E74C3C";
            selectedBtn.classList.add('wrong');
            speak("Wrong");
            optionButtons.forEach(btn => {
                if (String(btn.textContent) === String(correct)) {
                    btn.classList.add('correct');
                }
            });
        }
        nextBtn.style.display = 'block';
    };
    
    const nextQuestion = () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            displayQuestion();
        } else {
            showScore();
        }
    };
    
    const showScore = () => {
        document.body.style.backgroundColor = '#34495E';
        const totalQ = questions.length;
        const wrongAnswers = totalQ - score;

        totalQuestionsLabel.textContent = `Total Questions: ${totalQ}`;
        correctAnswersLabel.textContent = `Correct Answers: ${score}`;
        wrongAnswersLabel.textContent = `Wrong Answers: ${wrongAnswers}`;
        finalScoreLabel.textContent = `Final Score: ${score} / ${totalQ}`;

        showScreen('score-screen');
    };

    // ---- ایونٹ سننے والے (Event Listeners) ----
    startButton.addEventListener('click', startMainMenu);
    
    mathBtn.addEventListener('dblclick', () => startQuiz('math'));
    engBtn.addEventListener('dblclick', () => startQuiz('english'));
    
    nextBtn.addEventListener('click', nextQuestion);
    
    playAgainBtn.addEventListener('click', () => startQuiz(currentQuizType));
    mainMenuBtn.addEventListener('click', startMainMenu);

    // ابتدائی طور پر ویلکم اسکرین دکھائیں۔
    showScreen('welcome-screen');
});