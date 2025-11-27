let results = 0;
let data = []
let currentIndex = 0;
async function fetchApi() {
    try {
        const response = await fetch('https://the-trivia-api.com/api/questions?limit=5')
        data = await response.json();
        let currentIndex = 0;
        showQuestion(currentIndex);
    } catch (err) {
        console.error("Error fetching quiz:", err);

    }
}
let time = 60;
let timerId;
const startTimer = () => {
    time = 60;
    document.getElementById('timer').innerText = `Time Remaining: 00:${time}`;
    clearInterval(timerId);
    timerId = setInterval(() => {
        time--;
        document.getElementById('timer').innerText = `Time Remaining: 00:${time < 60 ? 0 + time : time}`;

        if (time === 0) {
            clearInterval(timerId);
            
            if (currentIndex === data.length - 1) {
                document.getElementById('questions').innerHTML = `<p class="text-xl text-green-600 font-bold">Time's Up!</p>
                <h1 class="text-blue-900">Your Score Is: ${results}</h1>`;
                document.getElementById('div').innerHTML = '';
                document.getElementById('nextBtn').style.display = 'none';
            } else {
                
                document.getElementById('questions').innerHTML = `
                    <p class="text-lg text-gray-700 mb-6">Time's Up</p>
                `;
                document.getElementById('div').innerHTML = '';
                document.getElementById('nextBtn').disabled = false;
            }
        }
    }, 1000); 
}

const showQuestion = () => {
    startTimer();
    const element = data[currentIndex];
    document.getElementById('questions').innerHTML = `
        <p class="text-lg text-gray-700 mb-6">${element.question}</p>
    `;
    document.getElementById('div').innerHTML = '';
    document.getElementById('nextBtn').disabled = true;
    let answered = false;
    const allAnswer = [...element.incorrectAnswers, element.correctAnswer]
    const shuffledAnswers = allAnswer.sort(() => Math.random() - 0.5);
    console.log(shuffledAnswers);
    shuffledAnswers.forEach((ans, i) => {
        document.getElementById('div').innerHTML += `
                <div class="flex items-center bg-[#daf2f9] rounded-full px-4 py-2 cursor-pointer answers " id="${i + 1}">
               <div class="w-8 h-8 bg-[#55c8e0] text-white font-bold rounded-full flex items-center justify-center mr-4">${i + 1}</div>
               <span class="text-gray-800 " >${ans}</span>
               </div>
                `
    })

    document.querySelectorAll('.answers').forEach(el => {
        el.addEventListener('click', (e) => {
            if (answered) return;
            answered = true;

            const id = e.currentTarget.id;
            const div = document.getElementById(id);
            const selectedAnswer = div.querySelector('span').innerText;

            if (selectedAnswer === element.correctAnswer) {
                div.classList.remove('bg-[#daf2f9]');
                div.classList.add('bg-green-400');
                results++;
            } else {
                div.classList.remove('bg-[#daf2f9]');
                div.classList.add('bg-red-400');

                document.querySelectorAll('.answers').forEach(ansDiv => {
                    const span = ansDiv.querySelector('span').innerText;
                    if (span === element.correctAnswer) {
                        ansDiv.classList.add('bg-green-400');
                    }
                });
            }
            document.getElementById('nextBtn').disabled = false;
        });
    });
}
document.getElementById('nextBtn').addEventListener('click', () => {
    currentIndex++;
    if (currentIndex < data.length) {
        showQuestion(currentIndex);
    } else {
        clearInterval(timerId);
        document.getElementById('questions').innerHTML = `<p class="text-xl text-green-600 font-bold">Quiz Completed!</p>
        <h1 class="text-blue-900"> Your Score Is : ${results}</h1>`;
        document.getElementById('div').innerHTML = '';
        document.getElementById('nextBtn').style.display = 'none';
    }
});

