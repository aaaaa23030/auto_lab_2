let count = 0;
const questions = [
    {
        question: "1.Какая бывает адсорбция",
        options: [
            { value: "1", text: "физическая" },
            { value: "2", text: "химическая" },
            { value: "3", text: "физическая и химическая" },
            { value: "4", text: "хемосорбция" }
        ],
        correctAnswer: "3"
    },
    {
        question: "2.С увеличением температуры физическая адсорбция:",
        options: [
            { value: "1", text: "увеличивается" },
            { value: "2", text: "уменьшается" },
            { value: "3", text: "не изменяется" },
            { value: "4", text: "переходит в химическую" }
        ],
        correctAnswer: "2"
    },
    {
        question: "3. Уравнение Гиббса для адсорбции это:",
        options: [
            { value: "1", image: "images_1/3-1.png" },
            { value: "2", image: "images_1/3-2.png" },
            { value: "3", image: "images_1/3-3.png" },
            { value: "4", image: "images_1/3-4.png" }
        ],
        correctAnswer: "3"
    },
    {
        question: "4. Обратный процесс адсорбции называется",
        options: [
            { value: "1", text: "десорбцией" },
            { value: "2", text: "хемосорбцией" },
            { value: "3", text: "абсорбцией" },
            { value: "4", text: "растворением." }
        ],
        correctAnswer: "1"
    },
    {
        question: "5. Какое из приближений используется в теории Лэнгмюра: ",
        options: [
            { value: "1", text: "адсорбция идет только на активных центрах" },
            { value: "2", text: "один центр удерживает одну молекулу" },
            { value: "3", text: "адсорбционные молекулы между собой не взаимодействуют" },
            { value: "4", text: "все ответы правильные." }
        ],
        correctAnswer: "1"
    },
    {
        question: "6. Адсорбция ионов в отличие от молекул всегда",
        options: [
            { value: "1", text: "зависит от давления" },
            { value: "2", text: "специфична " },
            { value: "3", text: "неспецифична" },
            { value: "4", text: "не зависит от концентрации" }
        ],
        correctAnswer: "1"
    },
    {
        question: "7.Какие из перечисленных сорбентов являются наиболее распространенными в промышленности?",
        options: [
            { value: "1", text: "активные угли, цеолиты, силикагели, иониты" },
            { value: "2", text: "кадмий, алюминий, железо" },
            { value: "3", text: "активаторы" },
            { value: "4", text: "все ответы правильные." }
        ],
        correctAnswer: "1"
    },
    {
        question: "8. Уравнение Фрейндлиха это:",
        options: [
            { value: "1", image: "images_1/8-1.png" },
            { value: "2", image: "images_1/8-2.png" },
            { value: "3", image: "images_1/8-3.png" },
            { value: "4", image: "images_1/8-4.png" }
        ],
        correctAnswer: "4"
    },
    {
        question: "9. Что такое абсорбция?",
        options: [
            { value: "1", text: "растворение" },
            { value: "2", text: "поглощение сорбата всем объемом сорбента" },
            { value: "3", text: "испарение" },
            { value: "4", text: "поглощение сорбата поверхностью сорбента." }
        ],
        correctAnswer: "2"
    },
    {
        question: "10. Какие ионы при прочих равных условиях лучше адсорбируются твердой поверхностью?",
        options: [
            { value: "1", text: "крупные" },
            { value: "2", text: "мелкие" },
            { value: "3", text: "сильных электролитов" },
            { value: "4", text: "легко деформируемые" }
        ],
        correctAnswer: "1"
    }
];

let currentQuestionIndex = 0;

function loadQuestion() {
    const questionDiv = document.getElementById('question');
    const optionsDiv = document.getElementById('options');
    
    const currentQuestion = questions[currentQuestionIndex];
    
    questionDiv.textContent = currentQuestion.question;
    
    optionsDiv.innerHTML = '';
    
    currentQuestion.options.forEach(option => {
        const label = document.createElement('label');
        
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'answer';
        input.value = option.value;

        if (option.image) {
            const img = document.createElement('img');
            img.src = option.image;
            img.alt = option.value.toUpperCase();
            img.className = 'option-image';
            label.appendChild(input);
            label.appendChild(img);
        } else {
            label.appendChild(input);
            label.appendChild(document.createTextNode(option.text));
        }

        optionsDiv.appendChild(label);
    });
}

function checkAnswer() {
    const options = document.getElementsByName('answer');
    let selectedAnswer = null;

    for (const option of options) {
        if (option.checked) {
            selectedAnswer = option.value;
            break;
        }
    }

    const resultDiv = document.getElementById('result');
    
    if (selectedAnswer === questions[currentQuestionIndex].correctAnswer) {
        resultDiv.textContent = 'Правильно!';
        resultDiv.style.color = 'green';
        count++;
    } else if (selectedAnswer) {
        resultDiv.textContent = 'Неправильно!';
        // Правильный ответ - ' + questions[currentQuestionIndex].correctAnswer.toUpperCase() + '.'
        resultDiv.style.color = 'red';
    } else {
        resultDiv.textContent = 'Пожалуйста, выберите ответ.';
        resultDiv.style.color = 'orange';
    }

    document.getElementById('submit').style.display = 'none';
    document.getElementById('next').style.display = 'block';
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
        
        document.getElementById('result').textContent = '';
        document.getElementById('submit').style.display = 'block';
        document.getElementById('next').style.display = 'none';
        
        // Сброс выбора
        const options = document.getElementsByName('answer');
        for (const option of options) {
            option.checked = false;
        }
        
    } else {
        // Завершение теста
        document.getElementById('question').textContent = 'Тест завершен!';
        document.getElementById('options').innerHTML = '';
        document.getElementById('submit').style.display = 'none';
        document.getElementById('next').style.display = 'none';
        
        // Здесь можно добавить логику для отображения результатов теста
        document.getElementById('result').textContent = 'Всего правильных ответов: ' + count;
        document.getElementById('result').style.color = 'green';
    }
}

// Загрузить первый вопрос при загрузке страницы
window.onload = loadQuestion;


function loadQuestion() {
    const questionDiv = document.getElementById('question');
    const optionsDiv = document.getElementById('options');
    
    const currentQuestion = questions[currentQuestionIndex];
    
    questionDiv.textContent = currentQuestion.question;
    
    optionsDiv.innerHTML = '';
    
    currentQuestion.options.forEach(option => {
        const label = document.createElement('label');
        
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'answer';
        input.value = option.value;

        // Добавляем обработчик события для выбора ответа
        label.addEventListener('click', () => {
            // Убираем выделение со всех вариантов
            const allLabels = optionsDiv.getElementsByTagName('label');
            for (const lbl of allLabels) {
                lbl.classList.remove('selected');
            }
            // Добавляем выделение к текущему
            label.classList.add('selected');
        });

        if (option.image) {
            const img = document.createElement('img');
            img.src = option.image;
            img.alt = option.value.toUpperCase();
            img.className = 'option-image';
            label.appendChild(input);
            label.appendChild(img);
        } else {
            label.appendChild(input);
            label.appendChild(document.createTextNode(option.text));
        }

        optionsDiv.appendChild(label);
    });
}
