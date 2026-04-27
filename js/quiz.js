window.startQuiz = function(sectionKey) {
    const questions = appData.quizzes[sectionKey];
    if (!questions || questions.length === 0) {
        alert("Для цього розділу тестів поки немає.");
        return;
    }

    let currentQIndex = 0;
    let score = 0;

    const modal = document.getElementById('quiz-modal');
    const progressFill = document.getElementById('quiz-progress');
    const questionEl = document.getElementById('quiz-question');
    const optionsContainer = document.getElementById('quiz-options');
    const statusEl = document.getElementById('quiz-status');
    const nextBtn = document.getElementById('quiz-next-btn');

    modal.classList.remove('hidden');

    function renderQuestion() {
        const q = questions[currentQIndex];
        progressFill.style.width = `${((currentQIndex) / questions.length) * 100}%`;
        questionEl.textContent = q.q;
        optionsContainer.innerHTML = '';
        statusEl.textContent = `Питання ${currentQIndex + 1} з ${questions.length}`;
        nextBtn.disabled = true;

        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.onclick = () => handleAnswer(index, btn, q.correct);
            optionsContainer.appendChild(btn);
        });
    }

    function handleAnswer(selectedIndex, btn, correctIndex) {
        const allBtns = optionsContainer.querySelectorAll('.option-btn');
        allBtns.forEach(b => {
            b.disabled = true;
        });

        if (selectedIndex === correctIndex) {
            btn.classList.add('correct');
            statusEl.textContent = "✅ Правильно!";
            statusEl.style.color = "#166534";
            score++;
        } else {
            btn.classList.add('wrong');
            allBtns[correctIndex].classList.add('correct');
            statusEl.textContent = "❌ Неправильно";
            statusEl.style.color = "#991b1b";
        }

        nextBtn.disabled = false;
    }

    nextBtn.onclick = () => {
        currentQIndex++;
        if (currentQIndex < questions.length) {
            renderQuestion();
        } else {
            finishQuiz();
        }
    };

    function finishQuiz() {
        progressFill.style.width = '100%';
        questionEl.textContent = "Результат";
        const percent = Math.round((score / questions.length) * 100);
        
        optionsContainer.innerHTML = `
            <div style="text-align:center; padding: 20px;">
                <h2 style="font-size: 3rem; color: var(--c-red);">${percent}%</h2>
                <p>Ваш результат: ${score} правильних відповідей з ${questions.length}.</p>
            </div>
        `;
        
        statusEl.textContent = "";
        nextBtn.textContent = "Завершити";
        nextBtn.onclick = () => {
            modal.classList.add('hidden');
            // Save progress
            localStorage.setItem(`progress_${sectionKey}`, Math.max(percent, localStorage.getItem(`progress_${sectionKey}`)||0));
            document.querySelector('.nav-links a[data-page="dashboard"]').click(); // Go to dashboard
        };
    }

    document.querySelector('.close-modal').onclick = () => {
        modal.classList.add('hidden');
    };

    renderQuestion();
};
