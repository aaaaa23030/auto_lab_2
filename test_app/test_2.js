let count = 0;
const questions = [
    {
        question: "1.Изотерма адсорбции Лэнгмюра это:",
        options: [
            { value: "1", image: "images_2/1-1.png" },
            { value: "2", image: "images_2/1-2.png" },
            { value: "3", image: "images_2/1-3.png" },
            { value: "4", image: "images_2/1-4.png" }
        ],
        correctAnswer: "3"
    },
    {
        question: "2. Какое из приближений используется в теории Лэнгмюра",
        options: [
            { value: "1", text: "адсорбция идет только на активных центрах;" },
            { value: "2", text: "один центр удерживает одну молекулу;" },
            { value: "3", text: "адсорбционные молекулы между собой не взаимодействуют;" },
            { value: "4", text: "все ответы правильные." }
        ],
        correctAnswer: "4"
    },
    {
        question: "3. Почему адсорбцию относят не к единице поверхности, а к единице массы?",
        options: [
            { value: "1", text: "легче измерить площадь поверхности;" },
            { value: "2", text: "труднее измерить площадь поверхности;" },
            { value: "3", text: "площадь поверхности обычна не известна;" },
            { value: "4", text: "чтобы использовать уравнение Фрейндлиха" }
        ],
        correctAnswer: "4"
    },
    {
        question: "4. Какие ионы при прочих равных условиях лучше адсорбируются твердой поверхностью?",
        options: [
            { value: "1", text: "сильных электролитов;" },
            { value: "2", text: "крупные;" },
            { value: "3", text: "мелкие;" },
            { value: "4", text: "легко деформируемые." }
        ],
        correctAnswer: "2"
    },
    {
        question: "5. Адсорбция ионов в отличии от молекул всегда",
        options: [
            { value: "1", text: "специфична;" },
            { value: "2", text: "не специфична;" },
            { value: "3", text: "не зависит от концентраций;" },
            { value: "4", text: "зависит от давления." }
        ],
        correctAnswer: "4"
    },
    {
        question: "6. Что такое ионообменная адсорбция?",
        options: [
            { value: "1", text: "обмен ионами реагирующих веществ;" },
            { value: "2", text: "обмен ионов твердой поверхности на ионы раствора;" },
            { value: "3", text: "адсорбция анионов;" },
            { value: "4", text: "адсорбция катионов." }
        ],
        correctAnswer: "2"
    },
    {
        question: "7. Какое из перечисленных ниже веществ будет поверхностно-инактивным?",
        options: [
            { value: "1", image: "images_2/7-1.png" },
            { value: "2", image: "images_2/7-2.png" },
            { value: "3", image: "images_2/7-3.png" },
            { value: "4", image: "images_2/7-4.png" }
        ],
        correctAnswer: "3"
    },
    {
        question: "8. C уменьшением температуры химическая адсорбция:",
        options: [
            { value: "1", text: "уменьшается;" },
            { value: "2", text: "увеличивается;" },
            { value: "3", text: "не изменяется;" },
            { value: "4", text: "переходит в физическую." }
        ],
        correctAnswer: "1"
    },
    {
        question: "9. Почему предельная адсорбция ПАВ одинакова для всего гомологического ряда?",
        options: [
            { value: "1", text: "определяется поперечным сечением молекулы;" },
            { value: "2", text: "адсорбция мономолекулярная;" },
            { value: "3", text: "адсорбция полимолекулярная;" },
            { value: "4", text: "определяется длиной молекулы." }
        ],
        correctAnswer: "2"
    },
    {
        question: "10. Какие ионы преимущественно адсорбируются твердой поверхностью?",
        options: [
            { value: "1", text: "сильных электролитов;" },
            { value: "2", text: "слабых электролитов;" },
            { value: "3", text: "входящие в состав поверхности или имеющие родственные группировки;" },
            { value: "4", text: "входящие в состав ПАВ." }
        ],
        correctAnswer: "3"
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
