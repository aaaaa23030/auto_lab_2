let count = 0;
const questions = [
    {
        question: "1. Сорбцией называется:",
        options: [
            { value: "1", text: "притяжение (сцепление или прилипание) приведённых в контакт поверхностей двух конденсированных фаз;" },
            { value: "2", text: "самопроизвольное изменение формы граничной поверхности;" },
            { value: "3", text: "самопроизвольное накопление (поглощение) газообразного или растворённого в жидкости вещества на поверхности либо в объеме конденсированной фазы (твёрдого тела или жидкости);" },
            { value: "4", text: "образование поверхности раздела между двумя несмешивающимися фазами." }
        ],
        correctAnswer: "3"
    },
    {
        question: "2. Адсорбция – это:",
        options: [
            { value: "1", text: "накопление частиц адсорбтива на поверхности адсорбента;" },
            { value: "2", text: "накопление частиц адсорбента на поверхности адсорбтива;" },
            { value: "3", text: "накопление частиц адсорбата на поверхности адсорбтива;" },
            { value: "4", text: "накопление частиц адсорбата внутри адсорбента." }
        ],
        correctAnswer: "1"
    },
    {
        question: "3. Величина адсорбции Г в системе СИ измеряется в:",
        options: [
            { value: "1", text: "моль/л;" },
            { value: "2", text: "моль/м2" },
            { value: "3", text: "моль/см2" },
            { value: "4", text: "моль/кг" }
        ],
        correctAnswer: "2"
    },
    {
        question: "4. Величина адсорбции Г имеет положительное значение при:",
        options: [
            { value: "1", image: "images_4/4-1.png" },
            { value: "2", image: "images_4/4-2.png" },
            { value: "3", image: "images_4/4-3.png" },
            { value: "4", image: "images_4/4-4.png" }
        ],
        correctAnswer: "2"
    },
    {
        question: "5. Площадь Sₒ, занимаемую одной молекулой ПАВ в насыщенном мономолекулярном слое при Г = Г∞, можно рассчитать по формуле:",
        options: [
            { value: "1", image: "images_4/5-1.png" },
            { value: "2", image: "images_4/5-2.png" },
            { value: "3", image: "images_4/5-3.png" },
            { value: "4", image: "images_4/5-4.png" }
        ],
        correctAnswer: "4"
    },
    {
        question: "6. Адсорбция на твёрдой поверхности в отличие от адсорбции на поверхности жидкости:",
        options: [
            { value: "1", text: "может быть как мономолекулярной, так и полимолекулярной;" },
            { value: "2", text: "может осуществляться только за счёт действия сил физической природы;" },
            { value: "3", text: "происходит, в первую очередь, на её определённых участках, обладающих повышенным запасом внутренней энергии;" },
            { value: "4", text: "всегда является необратимым процессом." }
        ],
        correctAnswer: "1"
    },
    {
        question: "7.Уравнение Лэнгмюра позволяет описать:",
        options: [
            { value: "1", text: "любой участок изотермы адсорбции;" },
            { value: "2", text: "только тот участок изотермы адсорбции, который имеет прямолинейный характер;" },
            { value: "3", text: "только тот участок изотермы адсорбции, который изображается параболической кривой;" },
            { value: "4", text: "только тот участок изотермы адсорбции, который изображается прямой, параллельной оси абсцисс." }
        ],
        correctAnswer: "1"
    },
    {
        question: "8. Уравнение Фрейндлиха позволяет описать:",
        options: [
            { value: "1", text: "любой участок изотермы адсорбции;" },
            { value: "2", text: "только тот участок изотермы адсорбции, который имеет прямолинейный характер;" },
            { value: "3", text: "только тот участок изотермы адсорбции, который изображается параболической кривой;" },
            { value: "4", text: "только тот участок изотермы адсорбции, который изображается прямой, параллельной оси абсцисс." }
        ],
        correctAnswer: "3"
    },
    {
        question: "9. Для однозарядных катионов щелочных металлов в случае их адсорбции из водного раствора лиотропный ряд выглядит следующим образом:",
        options: [
            { value: "1", image: "images_4/9-1.png" },
            { value: "2", image: "images_4/9-2.png" },
            { value: "3", image: "images_4/9-3.png" },
            { value: "4", image: "images_4/9-4.png" }
        ],
        correctAnswer: "1"
    },
    {
        question: "10. Величину адсорбции Г из растворов на твердом адсорбенте можно рассчитать по формуле:",
        options: [
            { value: "1", image: "images_4/10-1.png" },
            { value: "2", image: "images_4/10-2.png" },
            { value: "3", image: "images_4/10-3.png" },
            { value: "4", image: "images_4/10-4.png" }
        ],
        correctAnswer: "1"
    },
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
