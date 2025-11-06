let count = 0;
const questions = [
    {
        question: "1. Что такое адсорбция?",
        options: [
            { value: "1", text: "Концентрирование веществ на поверхности раздела фаз" },
            { value: "2", text: "Изменение концентрации в единицу времени в единице объема;" },
            { value: "3", text: "Количество адсорбата на единице поверхности адсорбента;" },
            { value: "4", text: "самопроизвольный процесс перехода примесей через мембрану." }
        ],
        correctAnswer: "1"
    },
    {
        question: "2. Какие ионы при прочих равных условиях лучше адсорбируются твердой поверхностью?",
        options: [
            { value: "1", text: "крупные;" },
            { value: "2", text: "мелкие;" },
            { value: "3", text: "сильных электролитов;" },
            { value: "4", text: "легко деформируемые." }
        ],
        correctAnswer: "1"
    },
    {
        question: "3.Что такое ионообменная адсорбция?",
        options: [
            { value: "1", text: "обмен ионами реагирующих веществ;" },
            { value: "2", text: "обмен ионов твердой поверхности на ионы раствора;" },
            { value: "3", text: "адсорбция катионов;" },
            { value: "4", text: "адсорбция анионов." }
        ],
        correctAnswer: "2"
    },
    {
        question: "4. Способность вещества при адсорбции на границе раздела фаз снижать поверхностное натяжение в зависимости от его концентрации в объеме называют",
        options: [
            { value: "1", text: "поверхностной активностью;" },
            { value: "2", text: "поверхностным натяжением;" },
            { value: "3", text: "концентрированием;" },
            { value: "4", text: "хемосорбцией." }
        ],
        correctAnswer: "1"
    },
    {
        question: "5. Как называется поглощаемое вещество, находящееся в жидкой и газовой форме?",
        options: [
            { value: "1", text: "адсорбент;" },
            { value: "2", text: "адсорбтив;" },
            { value: "3", text: "адсорбция;" },
            { value: "4", text: "сорбент." }
        ],
        correctAnswer: "2"
    },
    {
        question: "6. Уравнение Гиббса для адсорбции это:",
        options: [
            { value: "1", image: "images_3/6-1.png" },
            { value: "2", image: "images_3/6-2.png" },
            { value: "3", image: "images_3/6-3.png" },
            { value: "4", image: "images_3/6-4.png" }
        ],
        correctAnswer: "3"
    },
    {
        question: "7. При адсорбции из растворов на твердом теле различают:",
        options: [
            { value: "1", text: "адсорбцию газа;" },
            { value: "2", text: "адсорбцию неэлектролитов;" },
            { value: "3", text: "адсорбцию электролитов;" },
            { value: "4", text: "адсорбцию неэлектролитов и адсорбцию электролитов." }
        ],
        correctAnswer: "4"
    },
    {
        question: "8.Вычисление количества вещества х, молекулярно адсорбированного из раствора, осуществляется по уравнению:",
        options: [
            { value: "1", image: "images_3/8-1.png" },
            { value: "2", image: "images_3/8-2.png" },
            { value: "3", image: "images_3/8-3.png" },
            { value: "4", image: "images_3/8-4.png" }
        ],
        correctAnswer: "1"
    },
    {
        question: "9. Какие ионы преимущественно адсорбируются твердой поверхностью?",
        options: [
            { value: "1", text: "сильных электролитов;" },
            { value: "2", text: "слабых электролитов;" },
            { value: "3", text: "входящие в состав поверхности или имеющие группировки;" },
            { value: "4", text: "входящие в состав ПАВ." }
        ],
        correctAnswer: "3"
    },
    {
        question: "10. Какое из приближений используется в теории Лэнгмюра:",
        options: [
            { value: "1", text: "адсорбция идет только на активных центрах;" },
            { value: "2", text: "один центр удерживает одну молекулу;" },
            { value: "3", text: "адсорбционные молекулы между собой не взаимодействуют;" },
            { value: "4", text: "все ответы правильные." }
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
