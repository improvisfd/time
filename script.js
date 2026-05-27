let timerInterval = null;
let selectedDate = null;

const datePicker = document.getElementById('datePicker');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const errorMessageDiv = document.getElementById('errorMessage');
const timerBlock = document.getElementById('timerBlock');
const timerDisplay = document.getElementById('timerDisplay');
const congratsMessage = document.getElementById('congratsMessage');

function clearError() {
    errorMessageDiv.innerHTML = '';
}

function showError(message) {
    errorMessageDiv.innerHTML = message;
}

function hideTimerBlock() {
    timerBlock.classList.add('hidden');
}

function showTimerBlock() {
    timerBlock.classList.remove('hidden');
}

function hideCongrats() {
    congratsMessage.classList.add('hidden');
}

function showCongrats() {
    congratsMessage.classList.remove('hidden');
    congratsMessage.innerHTML = '🎉 Событие наступило! Поздравляю! 🎉';
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function resetTimer() {
    stopTimer();
    datePicker.value = '';
    selectedDate = null;
    hideTimerBlock();
    hideCongrats();
    clearError();
}

function calculateTimeDifference(targetDate) {
    const now = new Date();
    const difference = targetDate - now;
    
    if (difference <= 0) {
        return null;
    }
    
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    return { days, hours, minutes, seconds };
}

function updateTimerDisplay() {
    if (!selectedDate) return;
    
    const targetDate = new Date(selectedDate);
    targetDate.setHours(0, 0, 0, 0);
    
    const timeLeft = calculateTimeDifference(targetDate);
    
    if (timeLeft === null) {
        stopTimer();
        hideTimerBlock();
        showCongrats();
        return;
    }
    
    timerDisplay.innerHTML = `${timeLeft.days} дней ${timeLeft.hours} часов ${timeLeft.minutes} минут ${timeLeft.seconds} секунд`;
}

function startCountdown() {
    const dateValue = datePicker.value;
    
    if (!dateValue) {
        showError('Пожалуйста, введите дату');
        hideTimerBlock();
        hideCongrats();
        return false;
    }
    
    const targetDate = new Date(dateValue);
    targetDate.setHours(0, 0, 0, 0);
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    
    if (targetDate < now) {
        showError('Эта дата уже прошла. Выберите будущую дату');
        hideTimerBlock();
        hideCongrats();
        return false;
    }
    
    clearError();
    selectedDate = dateValue;
    hideCongrats();
    
    stopTimer();
    updateTimerDisplay();
    showTimerBlock();
    
    timerInterval = setInterval(() => {
        updateTimerDisplay();
    }, 1000);
    
    return true;
}

function validateAndStart() {
    const dateValue = datePicker.value;
    
    if (!dateValue) {
        showError('Выберите дату');
        hideTimerBlock();
        hideCongrats();
        return;
    }
    
    startCountdown();
}

startBtn.addEventListener('click', validateAndStart);
resetBtn.addEventListener('click', resetTimer);

datePicker.addEventListener('change', function() {
    if (timerInterval) {
        const dateValue = datePicker.value;
        if (dateValue) {
            const targetDate = new Date(dateValue);
            targetDate.setHours(0, 0, 0, 0);
            const now = new Date();
            now.setHours(0, 0, 0, 0);
            
            if (targetDate >= now) {
                clearError();
            }
        }
    }
});