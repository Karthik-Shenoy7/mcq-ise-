// Quiz Application Data and Logic
class QuizApplication {
    constructor() {
        this.questions = [
            {id: 1, question: "What is the index of the first element in an array?", options: ["0", "1", "First", "Start"], correct: 0, topic: "Arrays"},
            {id: 2, question: "In an array declaration int arr[5] = {1, 2, 3};, what will be the value of arr[3]?", options: ["1", "2", "3", "0"], correct: 3, topic: "Arrays"},
            {id: 3, question: "Which statement about arrays in C is false?", options: ["Arrays can store multiple values of different data types.", "The size of an array must be specified at the time of declaration.", "The elements of an array are stored in contiguous memory locations.", "The array index starts from 0."], correct: 0, topic: "Arrays"},
            {id: 4, question: "How do you access the last element of an array arr with n elements in C?", options: ["arr[n];", "arr[n-1];", "arr[n+1];", "arr[last];"], correct: 1, topic: "Arrays"},
            {id: 5, question: "Assuming int is of 4bytes, what is the size of int arr[15];?", options: ["15", "19", "11", "60"], correct: 3, topic: "Arrays"},
            {id: 6, question: "To access the third element of an array named 'arr', you would use:", options: ["arr[2]", "arr[3]", "arr(2)", "arr(3)"], correct: 0, topic: "Arrays"},
            {id: 7, question: "Which of the following correctly initializes an array of size 5 with all values set to 0?", options: ["int arr[5] = {0};", "int arr[5];", "int arr[5] = {};", "int arr[] = {0,0,0,0,0};"], correct: 0, topic: "Arrays"},
            {id: 8, question: "How would you declare a two-dimensional integer array of 3 rows and 4 columns?", options: ["int arr[3, 4];", "int arr[3][4];", "int[3][4] arr;", "int arr[ ][ ] = {3, 4};"], correct: 1, topic: "Arrays"},
            {id: 9, question: "What will be the output of the following C code?\n\n#include <stdio.h>\nint main()\n{\nint ary[2][3];\nary[][] = {{1, 2, 3}, {4, 5, 6}};\nprintf(\"%d\\n\", ary[1][0]);\n}", options: ["Compile time error", "4", "1", "2"], correct: 0, topic: "Arrays"},
            {id: 10, question: "Given a 2D array int a[2][3] = {{1, 2, 3}, {4, 5, 6}};, what does a[1][2] return?", options: ["3", "4", "5", "6"], correct: 3, topic: "Arrays"},
            {id: 11, question: "Which operation on a two-dimensional array requires nested loops in C?", options: ["Printing all elements", "Initializing all elements to zero", "Summing all elements", "All of the above"], correct: 3, topic: "Arrays"},
            {id: 12, question: "What is the correct declaration of a function that accepts a two-dimensional array with 3 columns in C?", options: ["void func(int arr[][])", "void func(int arr[3][])", "void func(int arr[][3])", "void func(int arr[3][3])"], correct: 2, topic: "Arrays"},
            {id: 13, question: "How many passes will bubble sort make to sort the array {5, 1, 4, 2, 8}?", options: ["3", "4", "5", "2"], correct: 1, topic: "Sorting"},
            {id: 14, question: "In linear search, how are elements checked?", options: ["By checking from the middle", "By checking from first to last one by one", "By checking from last to first only", "Randomly checking elements"], correct: 1, topic: "Searching"},
            {id: 15, question: "Binary search finds the number by:", options: ["Checking all elements one by one", "Dividing the list into halves each time", "Starting from the last element", "Jumping to random elements"], correct: 1, topic: "Searching"},
            {id: 16, question: "Bubble sort works by:", options: ["Swapping the biggest element to the end in each pass", "Picking the smallest and putting it first", "Randomly swapping elements", "Sorting only half of the list"], correct: 0, topic: "Sorting"},
            {id: 17, question: "After the first pass in bubble sort, the largest element is:", options: ["At the start of the array", "In the middle", "At the end of the array", "Deleted from the array"], correct: 2, topic: "Sorting"},
            {id: 18, question: "In selection sort, what is selected in each pass?", options: ["The largest element", "The smallest element", "Any random element", "Middle element"], correct: 1, topic: "Sorting"},
            {id: 19, question: "int arr[] = {4, 7, 9};\nint key = 7;\nfor(int i=0; i<3; i++) {\n    if(arr[i] == key) {\n        printf(\"%d\", i);\n        break;\n    }\n}", options: ["0", "1", "2", "Nothing"], correct: 1, topic: "Searching"},
            {id: 20, question: "If the number we are looking for is at the first position in the array, linear search will take:", options: ["Many steps", "Only one step", "No steps", "Exactly half the steps"], correct: 1, topic: "Searching"},
            {id: 21, question: "A string constant in C is terminated by", options: ["'\\0'", "\"\\0\"", "' '", "\" \""], correct: 0, topic: "Strings"},
            {id: 22, question: "What will strcmp() function do?", options: ["compares the first n characters of the object", "undefined function", "copies the string", "compares the string"], correct: 3, topic: "Strings"},
            {id: 23, question: "Which of the following function is appropriate for reading a multi-word string?", options: ["printf()", "scanf()", "gets()", "puts()"], correct: 2, topic: "Strings"},
            {id: 24, question: "The _________ function appends not more than n characters.", options: ["strcat()", "strncat()", "memcat()", "strcpy()"], correct: 1, topic: "Strings"},
            {id: 25, question: "When strcpy(str1,str2) is executed,", options: ["str1 is stored in str2", "str2 is stored in str1", "copied string is stored in virtual memory", "None of the above"], correct: 1, topic: "Strings"},
            {id: 26, question: "A C string elements are always stored in?", options: ["Sequential memory locations", "Random memory locations", "Does not have memory location", "Alternate memory locations"], correct: 0, topic: "Strings"},
            {id: 27, question: "If the two strings are identical, then strcmp() function returns", options: ["-1", "1", "0", "NULL"], correct: 2, topic: "Strings"},
            {id: 28, question: "How do you find the length of a string in C?", options: ["Using the length() function", "Using the strlen() function", "Using the sizeof operator", "By manually counting the characters"], correct: 1, topic: "Strings"},
            {id: 29, question: "What happens if a string array is initialized with fewer characters than its size in C?", options: ["The program crashes", "It causes an error", "The remaining elements are left uninitialized", "The remaining elements are filled with null characters"], correct: 3, topic: "Strings"},
            {id: 30, question: "Which header file must be included to use string functions like strcpy() and strcat() in C?", options: ["#include <string.h>", "#include <stdio.h>", "#include <stdlib.h>", "#include <strings.h>"], correct: 0, topic: "Strings"}
        ];

        this.quizState = {
            studentName: '',
            currentQuestion: 0,
            answers: new Array(30).fill(-1),
            startTime: null,
            endTime: null,
            timeRemaining: 45 * 60, // 45 minutes in seconds
            timerInterval: null,
            isCompleted: false,
            shuffledQuestions: [],
            warningShown: false
        };

        this.results = {
            score: 0,
            correctAnswers: 0,
            wrongAnswers: 0,
            unanswered: 0,
            timeTaken: '',
            accuracy: 0,
            completion: 0,
            topicWise: {}
        };

        this.init();
    }

    init() {
        console.log('🚀 Initializing CSE103 Quiz Application...');
        this.setupEventListeners();
        this.showSection('login');
        this.loadPreviousResults();
        console.log('✅ Quiz Application Ready!');
    }

    setupEventListeners() {
        // Login section
        document.getElementById('startQuizBtn').addEventListener('click', () => this.startQuiz());
        document.getElementById('studentName').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.startQuiz();
        });

        // Quiz navigation
        document.getElementById('prevBtn').addEventListener('click', () => this.previousQuestion());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('submitQuizBtn').addEventListener('click', () => this.confirmSubmit());

        // Review and Results
        document.getElementById('viewResultsBtn').addEventListener('click', () => this.showDetailedResults());
        document.getElementById('retakeQuizBtn').addEventListener('click', () => this.retakeQuiz());
        document.getElementById('newAttemptBtn').addEventListener('click', () => this.retakeQuiz());
        document.getElementById('backToReviewBtn').addEventListener('click', () => this.showSection('review'));
        document.getElementById('downloadResultsBtn').addEventListener('click', () => this.downloadResults());

        // Modal handlers
        document.getElementById('modalCancel').addEventListener('click', () => this.hideModal());
        document.getElementById('continueBtn').addEventListener('click', () => this.hideModal());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    shuffleOptions(question) {
        const correctAnswer = question.options[question.correct];
        const shuffledOptions = this.shuffleArray(question.options);
        const newCorrectIndex = shuffledOptions.indexOf(correctAnswer);
        
        return {
            ...question,
            options: shuffledOptions,
            correct: newCorrectIndex
        };
    }

    startQuiz() {
        const studentName = document.getElementById('studentName').value.trim();
        
        if (!studentName) {
            alert('Please enter your name to start the assessment.');
            document.getElementById('studentName').focus();
            return;
        }

        this.quizState.studentName = studentName;
        this.quizState.startTime = new Date();
        this.quizState.timeRemaining = 45 * 60;
        this.quizState.currentQuestion = 0;
        this.quizState.answers = new Array(30).fill(-1);
        this.quizState.isCompleted = false;
        this.quizState.warningShown = false;

        // Shuffle questions and options
        this.quizState.shuffledQuestions = this.shuffleArray(this.questions).map(q => this.shuffleOptions(q));

        console.log(`📝 Starting quiz for student: ${studentName}`);
        
        this.showSection('quiz');
        this.updateQuizHeader();
        this.displayQuestion();
        this.updateNavigator();
        this.startTimer();
    }

    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionName + 'Section');
        if (targetSection) {
            targetSection.classList.add('active');
            targetSection.classList.add('fade-in');
            
            // Remove fade-in class after animation
            setTimeout(() => {
                targetSection.classList.remove('fade-in');
            }, 300);
        }

        console.log(`📄 Switched to section: ${sectionName}`);
    }

    updateQuizHeader() {
        document.getElementById('studentNameDisplay').textContent = `Student: ${this.quizState.studentName}`;
        document.getElementById('currentQuestion').textContent = this.quizState.currentQuestion + 1;
        document.getElementById('totalQuestions').textContent = this.questions.length;
        
        // Update progress bar
        const progress = ((this.quizState.currentQuestion + 1) / this.questions.length) * 100;
        document.getElementById('progressBar').style.width = `${progress}%`;
    }

    displayQuestion() {
        const question = this.quizState.shuffledQuestions[this.quizState.currentQuestion];
        const questionText = document.getElementById('questionText');
        const optionsContainer = document.getElementById('optionsContainer');

        questionText.innerHTML = `<strong>Question ${this.quizState.currentQuestion + 1}:</strong> ${question.question}`;

        optionsContainer.innerHTML = '';
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.innerHTML = `${String.fromCharCode(65 + index)}. ${option}`;
            optionElement.addEventListener('click', () => this.selectOption(index));
            
            // Check if this option was previously selected
            if (this.quizState.answers[this.quizState.currentQuestion] === index) {
                optionElement.classList.add('selected');
            }
            
            optionsContainer.appendChild(optionElement);
        });

        this.updateNavigationButtons();
    }

    selectOption(optionIndex) {
        // Clear previous selection
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });

        // Select new option
        document.querySelectorAll('.option')[optionIndex].classList.add('selected');
        this.quizState.answers[this.quizState.currentQuestion] = optionIndex;

        console.log(`✅ Question ${this.quizState.currentQuestion + 1} answered: Option ${String.fromCharCode(65 + optionIndex)}`);
        
        this.updateNavigator();
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitQuizBtn');

        prevBtn.disabled = this.quizState.currentQuestion === 0;
        
        if (this.quizState.currentQuestion === this.questions.length - 1) {
            nextBtn.classList.add('hidden');
            submitBtn.classList.remove('hidden');
        } else {
            nextBtn.classList.remove('hidden');
            submitBtn.classList.add('hidden');
        }
    }

    previousQuestion() {
        if (this.quizState.currentQuestion > 0) {
            this.quizState.currentQuestion--;
            this.updateQuizHeader();
            this.displayQuestion();
            this.updateNavigator();
        }
    }

    nextQuestion() {
        if (this.quizState.currentQuestion < this.questions.length - 1) {
            this.quizState.currentQuestion++;
            this.updateQuizHeader();
            this.displayQuestion();
            this.updateNavigator();
        }
    }

    jumpToQuestion(questionIndex) {
        if (questionIndex >= 0 && questionIndex < this.questions.length) {
            this.quizState.currentQuestion = questionIndex;
            this.updateQuizHeader();
            this.displayQuestion();
            this.updateNavigator();
        }
    }

    updateNavigator() {
        const navigatorGrid = document.getElementById('navigatorGrid');
        navigatorGrid.innerHTML = '';

        for (let i = 0; i < this.questions.length; i++) {
            const navButton = document.createElement('button');
            navButton.className = 'nav-question';
            navButton.textContent = i + 1;
            navButton.addEventListener('click', () => this.jumpToQuestion(i));

            // Set status classes
            if (i === this.quizState.currentQuestion) {
                navButton.classList.add('current');
            } else if (this.quizState.answers[i] !== -1) {
                navButton.classList.add('answered');
            } else {
                navButton.classList.add('unanswered');
            }

            navigatorGrid.appendChild(navButton);
        }
    }

    startTimer() {
        this.updateTimerDisplay();
        
        this.quizState.timerInterval = setInterval(() => {
            this.quizState.timeRemaining--;
            this.updateTimerDisplay();

            // Warning at 5 minutes (300 seconds)
            if (this.quizState.timeRemaining === 300 && !this.quizState.warningShown) {
                this.showTimeWarning();
                this.quizState.warningShown = true;
            }

            // Auto-submit when time runs out
            if (this.quizState.timeRemaining <= 0) {
                this.autoSubmitQuiz();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.quizState.timeRemaining / 60);
        const seconds = this.quizState.timeRemaining % 60;
        const display = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        document.getElementById('timerDisplay').textContent = display;
        
        // Add warning class when less than 5 minutes
        const timerElement = document.querySelector('.timer');
        if (this.quizState.timeRemaining <= 300) {
            timerElement.classList.add('warning');
        } else {
            timerElement.classList.remove('warning');
        }
    }

    showTimeWarning() {
        document.getElementById('timerWarning').classList.remove('hidden');
    }

    hideModal() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.add('hidden');
        });
    }

    confirmSubmit() {
        const unanswered = this.quizState.answers.filter(answer => answer === -1).length;
        
        document.getElementById('modalTitle').textContent = 'Submit Assessment';
        document.getElementById('modalMessage').textContent = 
            unanswered > 0 
                ? `You have ${unanswered} unanswered questions. Are you sure you want to submit?`
                : 'Are you sure you want to submit your assessment?';
        
        document.getElementById('confirmModal').classList.remove('hidden');
        
        document.getElementById('modalConfirm').onclick = () => {
            this.hideModal();
            this.submitQuiz();
        };
    }

    submitQuiz() {
        this.quizState.endTime = new Date();
        this.quizState.isCompleted = true;
        
        if (this.quizState.timerInterval) {
            clearInterval(this.quizState.timerInterval);
        }

        this.calculateResults();
        this.saveResults();
        this.showSection('review');
        this.displayReviewSummary();

        console.log('📊 Quiz submitted and results calculated');
    }

    autoSubmitQuiz() {
        console.log('⏰ Time expired - Auto submitting quiz');
        this.submitQuiz();
    }

    calculateResults() {
        let correctCount = 0;
        let wrongCount = 0;
        let unansweredCount = 0;
        
        const topicStats = {
            'Arrays': { correct: 0, total: 0 },
            'Searching': { correct: 0, total: 0 },
            'Sorting': { correct: 0, total: 0 },
            'Strings': { correct: 0, total: 0 }
        };

        this.quizState.answers.forEach((answer, index) => {
            const question = this.quizState.shuffledQuestions[index];
            const topic = question.topic;
            
            topicStats[topic].total++;
            
            if (answer === -1) {
                unansweredCount++;
            } else if (answer === question.correct) {
                correctCount++;
                topicStats[topic].correct++;
            } else {
                wrongCount++;
            }
        });

        const timeTaken = this.quizState.endTime - this.quizState.startTime;
        const minutes = Math.floor(timeTaken / 60000);
        const seconds = Math.floor((timeTaken % 60000) / 1000);

        this.results = {
            score: Math.round((correctCount / this.questions.length) * 100),
            correctAnswers: correctCount,
            wrongAnswers: wrongCount,
            unanswered: unansweredCount,
            timeTaken: `${minutes}:${seconds.toString().padStart(2, '0')}`,
            accuracy: Math.round((correctCount / (correctCount + wrongCount || 1)) * 100),
            completion: Math.round(((correctCount + wrongCount) / this.questions.length) * 100),
            topicWise: topicStats,
            timestamp: new Date().toISOString(),
            studentName: this.quizState.studentName
        };

        console.log('📈 Results calculated:', this.results);
    }

    displayReviewSummary() {
        document.getElementById('correctCount').textContent = this.results.correctAnswers;
        document.getElementById('wrongCount').textContent = this.results.wrongAnswers;
        document.getElementById('unansweredCount').textContent = this.results.unanswered;
        document.getElementById('scorePercentage').textContent = `${this.results.score}%`;

        // Animate score circle
        this.animateScoreCircle(this.results.score);
    }

    animateScoreCircle(score) {
        const circle = document.getElementById('scoreCircle');
        const percentage = Math.max(0, Math.min(100, score));
        const degrees = (percentage / 100) * 360;
        
        // Animate the conic gradient
        let currentDegree = 0;
        const animation = setInterval(() => {
            currentDegree += 2;
            circle.style.background = `conic-gradient(var(--color-primary) ${currentDegree}deg, var(--color-secondary) ${currentDegree}deg)`;
            
            if (currentDegree >= degrees) {
                clearInterval(animation);
            }
        }, 10);
    }

    showDetailedResults() {
        this.showSection('results');
        document.getElementById('resultsStudentName').textContent = `Student: ${this.quizState.studentName}`;
        document.getElementById('finalScore').textContent = `${this.results.score}%`;
        document.getElementById('timeTaken').textContent = this.results.timeTaken;
        document.getElementById('accuracy').textContent = `${this.results.accuracy}%`;
        document.getElementById('completion').textContent = `${this.results.completion}%`;

        this.displayTopicPerformance();
        this.displayDetailedQuestionReview();
    }

    displayTopicPerformance() {
        const topicPerformance = document.getElementById('topicPerformance');
        topicPerformance.innerHTML = '';

        Object.entries(this.results.topicWise).forEach(([topic, stats]) => {
            const percentage = Math.round((stats.correct / stats.total) * 100);
            const item = document.createElement('div');
            item.className = 'topic-item';
            item.innerHTML = `
                <span class="topic-name">${topic}</span>
                <span class="topic-score">${stats.correct}/${stats.total} (${percentage}%)</span>
            `;
            topicPerformance.appendChild(item);
        });
    }

    displayDetailedQuestionReview() {
        const questionsReview = document.getElementById('questionsReview');
        questionsReview.innerHTML = '';

        this.quizState.shuffledQuestions.forEach((question, index) => {
            const userAnswer = this.quizState.answers[index];
            const isCorrect = userAnswer === question.correct;
            const isUnanswered = userAnswer === -1;
            
            let status = 'unanswered';
            let statusText = 'Not Answered';
            
            if (!isUnanswered) {
                status = isCorrect ? 'correct' : 'wrong';
                statusText = isCorrect ? 'Correct' : 'Wrong';
            }

            const reviewItem = document.createElement('div');
            reviewItem.className = `review-question ${status}`;
            
            let answerHTML = '';
            if (!isUnanswered) {
                answerHTML += `<div class="review-answer your-answer">Your Answer: ${String.fromCharCode(65 + userAnswer)}. ${question.options[userAnswer]}</div>`;
            }
            answerHTML += `<div class="review-answer correct-answer">Correct Answer: ${String.fromCharCode(65 + question.correct)}. ${question.options[question.correct]}</div>`;

            reviewItem.innerHTML = `
                <div class="review-question-header">
                    <span class="review-question-number">Question ${index + 1}</span>
                    <span class="review-status ${status}">${statusText}</span>
                </div>
                <div class="review-question-text">${question.question}</div>
                ${answerHTML}
            `;
            
            questionsReview.appendChild(reviewItem);
        });
    }

    retakeQuiz() {
        // Reset all state
        this.quizState = {
            studentName: '',
            currentQuestion: 0,
            answers: new Array(30).fill(-1),
            startTime: null,
            endTime: null,
            timeRemaining: 45 * 60,
            timerInterval: null,
            isCompleted: false,
            shuffledQuestions: [],
            warningShown: false
        };

        if (this.quizState.timerInterval) {
            clearInterval(this.quizState.timerInterval);
        }

        this.showSection('login');
        document.getElementById('studentName').value = '';
        document.getElementById('studentName').focus();

        console.log('🔄 Quiz reset for new attempt');
    }

    saveResults() {
        try {
            const savedResults = JSON.parse(localStorage.getItem('cse103QuizResults') || '[]');
            savedResults.push(this.results);
            
            // Keep only last 10 results
            if (savedResults.length > 10) {
                savedResults.splice(0, savedResults.length - 10);
            }
            
            localStorage.setItem('cse103QuizResults', JSON.stringify(savedResults));
            console.log('💾 Results saved to localStorage');
        } catch (error) {
            console.warn('⚠️ Could not save results to localStorage:', error);
        }
    }

    loadPreviousResults() {
        try {
            const savedResults = JSON.parse(localStorage.getItem('cse103QuizResults') || '[]');
            console.log(`📚 Loaded ${savedResults.length} previous results`);
            return savedResults;
        } catch (error) {
            console.warn('⚠️ Could not load previous results:', error);
            return [];
        }
    }

    downloadResults() {
        const csv = this.generateResultsCSV();
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        a.href = url;
        a.download = `CSE103_Quiz_Results_${this.quizState.studentName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        console.log('📥 Results downloaded as CSV');
    }

    generateResultsCSV() {
        let csv = 'CSE103 Unit 3 Assessment Results\n';
        csv += `Student Name,${this.quizState.studentName}\n`;
        csv += `Date,${new Date().toLocaleDateString()}\n`;
        csv += `Final Score,${this.results.score}%\n`;
        csv += `Time Taken,${this.results.timeTaken}\n`;
        csv += `Accuracy,${this.results.accuracy}%\n`;
        csv += `Completion,${this.results.completion}%\n`;
        csv += `Correct Answers,${this.results.correctAnswers}\n`;
        csv += `Wrong Answers,${this.results.wrongAnswers}\n`;
        csv += `Unanswered,${this.results.unanswered}\n\n`;

        csv += 'Topic-wise Performance\n';
        csv += 'Topic,Correct,Total,Percentage\n';
        Object.entries(this.results.topicWise).forEach(([topic, stats]) => {
            const percentage = Math.round((stats.correct / stats.total) * 100);
            csv += `${topic},${stats.correct},${stats.total},${percentage}%\n`;
        });

        csv += '\nDetailed Question Review\n';
        csv += 'Question,Your Answer,Correct Answer,Status,Topic\n';
        
        this.quizState.shuffledQuestions.forEach((question, index) => {
            const userAnswer = this.quizState.answers[index];
            const userAnswerText = userAnswer === -1 ? 'Not Answered' : question.options[userAnswer];
            const correctAnswerText = question.options[question.correct];
            const status = userAnswer === -1 ? 'Unanswered' : (userAnswer === question.correct ? 'Correct' : 'Wrong');
            
            csv += `"${question.question.replace(/"/g, '""')}","${userAnswerText}","${correctAnswerText}",${status},${question.topic}\n`;
        });

        return csv;
    }

    handleKeyboard(event) {
        // Only handle keyboard shortcuts during quiz
        if (!document.getElementById('quizSection').classList.contains('active')) return;

        switch(event.key) {
            case 'ArrowLeft':
                event.preventDefault();
                this.previousQuestion();
                break;
            case 'ArrowRight':
                event.preventDefault();
                this.nextQuestion();
                break;
            case '1':
            case '2':
            case '3':
            case '4':
                if (!event.ctrlKey && !event.altKey) {
                    event.preventDefault();
                    this.selectOption(parseInt(event.key) - 1);
                }
                break;
            case 'a':
            case 'A':
                if (!event.ctrlKey && !event.altKey) {
                    event.preventDefault();
                    this.selectOption(0);
                }
                break;
            case 'b':
            case 'B':
                if (!event.ctrlKey && !event.altKey) {
                    event.preventDefault();
                    this.selectOption(1);
                }
                break;
            case 'c':
            case 'C':
                if (!event.ctrlKey && !event.altKey) {
                    event.preventDefault();
                    this.selectOption(2);
                }
                break;
            case 'd':
            case 'D':
                if (!event.ctrlKey && !event.altKey) {
                    event.preventDefault();
                    this.selectOption(3);
                }
                break;
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.quizApp = new QuizApplication();
});

// Prevent accidental page refresh during quiz
window.addEventListener('beforeunload', (event) => {
    if (window.quizApp && 
        document.getElementById('quizSection').classList.contains('active') && 
        !window.quizApp.quizState.isCompleted) {
        event.preventDefault();
        event.returnValue = 'You have an active quiz session. Are you sure you want to leave?';
    }
});

console.log('📚 CSE103 Unit 3 Assessment Application Loaded Successfully!');