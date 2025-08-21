// Student data storage
let studentData = {
    name: '',
    class: '',
    school: '',
    score: 0,
    percentage: 0,
    level: '',
    timestamp: ''
};

// Questions and answers
const questions = [
    {
        question: "Seberapa sering kamu merasa capek banget setelah belajar atau ngerjain tugas?",
        answers: [
            { text: "Tidak pernah", score: 0 },
            { text: "Jarang", score: 1 },
            { text: "Kadang-kadang", score: 2 },
            { text: "Sering", score: 3 },
            { text: "Selalu", score: 4 }
        ]
    },
    {
        question: "Apakah kamu sering kehilangan semangat untuk belajar atau ngerjain PR?",
        answers: [
            { text: "Tidak pernah", score: 0 },
            { text: "Jarang", score: 1 },
            { text: "Kadang-kadang", score: 2 },
            { text: "Sering", score: 3 },
            { text: "Hampir selalu", score: 4 }
        ]
    },
    // Add more questions
];

let currentQuestionIndex = 0;
let answers = [];
let totalScore = 0;

function startQuiz() {
    // Validate form
    const name = document.getElementById('studentName').value.trim();
    const studentClass = document.getElementById('studentClass').value.trim();
    const school = document.getElementById('schoolName').value.trim();
    
    if (!name || !studentClass || !school) {
        alert('⚠️ Mohon lengkapi semua data diri kamu terlebih dahulu!');
        return;
    }
    
    // Store student data
    studentData.name = name;
    studentData.class = studentClass;
    studentData.school = school;
    studentData.timestamp = new Date().toLocaleString('id-ID');
    
    // Show student info in quiz
    document.getElementById('displayName').textContent = `👤 ${name}`;
    document.getElementById('displayClass').textContent = `🏫 ${studentClass}`;
    document.getElementById('displaySchool').textContent = `🏢 ${school}`;
    
    // Transition to quiz page
    document.getElementById('welcomePage').classList.remove('active');
    document.getElementById('welcomePage').classList.add('exit');
    
    setTimeout(() => {
        document.getElementById('welcomePage').style.display = 'none';
        document.getElementById('quizPage').style.display = 'block';
        document.getElementById('quizPage').classList.add('active');
        initQuiz();
    }, 800);
}

function initQuiz() {
    document.getElementById('totalQuestions').textContent = questions.length;
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressPercent').textContent = Math.round(progress) + '%';
    document.getElementById('progressBar').style.width = progress + '%';

    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';

    question.answers.forEach((answer, index) => {
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer-option p-5 border-2 border-gray-200 rounded-2xl cursor-pointer hover:border-indigo-400 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all transform hover:scale-102 hover:shadow-xl bg-white/90 hover-lift';
        answerDiv.innerHTML = `
            <label class="flex
