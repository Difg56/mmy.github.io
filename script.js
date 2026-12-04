const form = document.getElementById("feedbackForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const topic = document.getElementById("topic");
const message = document.getElementById("message");
const agreement = document.getElementById("agreement");
const result = document.getElementById("result");
const charCount = document.getElementById("charCount");
const counter = document.getElementById("counter");
const stars = document.querySelectorAll(".star");
const ratingText = document.getElementById("ra");
let rating = 0;


function showError(input, errorId, text) {
    input.classList.add("invalid");
    input.classList.remove("valid");
    input.setAttribute("aria-invalid", "true");
    document.getElementById(errorId).textContent = text;
}



function clearError(input, errorId) {
    input.classList.remove("invalid");
    input.classList.add("valid");
    input.setAttribute("aria-invalid", "false");
    document.getElementById(errorId).textContent = "";
}


function validateName() {
    if (username.value.trim().length < 2) {
        showError(username, "nameError", "Введите имя (минимум 2 символа)");
        return false;
    }
    clearError(username, "nameError");
    return true;
}



function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        showError(email, "emailError", "Введите корректный email");
        return false;
    }
    clearError(email, "emailError");
    return true;
}

function validateTopic() {
    if (topic.value === "") {
        showError(topic, "topicError", "Выберите тему обращения");
        return false;
    }
    clearError(topic, "topicError");
    return true;
}

function validateMessage() {
    const text = message.value.trim();
    if (text.length < 20) {
        showError(message, "messageError", "Сообщение должно содержать минимум 20 символов");
        return false;
    }
    if (text.length > 500) {
        showError(message, "messageError", "Сообщение не должно превышать 500 символов");
        return false;
    }
    clearError(message, "messageError");
    return true;
}

function validateAgreement() {
    if (!agreement.checked) {
        showError(agreement, "agreementError", "Необходимо согласие на обработку данных");
        return false;
    }
    clearError(agreement, "agreementError");
    return true;
}

function updateCounter() {
    charCount.textContent = message.value.length;

    if (message.value.length > 450) {
        counter.classList.add("warning");
    } else {
        counter.classList.remove("warning");
    }
}

function updateStars() {
    stars.forEach(function(star) {
        const value = Number(star.dataset.rating);
        if (value <= rating) {
            star.classList.add("selected");
        } else {
            star.classList.remove("selected");
        }

        if (value === rating) {
            star.setAttribute("aria-pressed", "true");
        } else {
            star.setAttribute("aria-pressed", "false");
        }
    });
    if (rating === 0) {
        ratingText.textContent = "Оценка не выбрана";
    } else {
        ratingText.textContent = "Ваша оценка: " + rating + " из 5";
    }
}



function addResultLine(text) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    result.append(paragraph);
}



function showCard(isPreview) {
    result.textContent = "";
    const heading = document.createElement("h2");

    if (isPreview) {
        result.className = "card preview";
        heading.textContent = "Предпросмотр обращения";
    } else {
        result.className = "card";
        heading.textContent = "Обращение успешно подготовлено!";
    }

    result.append(heading);

    let nameText = username.value.trim();
    let emailText = email.value.trim();
    let messageText = message.value.trim();
    let topicText = "Не выбрана";
    let contactText = "Ответ не требуется";
    let ratingValue = "Не выбрана";

    if (nameText === "") {
        nameText = "Не указано";
    }

    if (emailText === "") {
        emailText = "Не указан";
    }

    if (messageText === "") {
        messageText = "Не заполнено";
    }

    if (topic.value !== "") {
        topicText = topic.options[topic.selectedIndex].text;
    }

    const contact = document.querySelector('input[name="contact"]:checked');

    if (contact.value === "email") {
        contactText = "По почте";
    }

    if (rating > 0) {
        ratingValue = rating + " из 5";
    }

    addResultLine("Имя: " + nameText);
    addResultLine("Тема: " + topicText);
    addResultLine("Email: " + emailText);
    addResultLine("Сообщение: " + messageText);
    addResultLine("Способ связи: " + contactText);
    addResultLine("Оценка: " + ratingValue);

    if (!isPreview) {
        addResultLine("Спасибо за отзыв!");
    }
}


username.addEventListener("input", validateName);
email.addEventListener("input", validateEmail);
topic.addEventListener("change", validateTopic);
agreement.addEventListener("change", validateAgreement);
message.addEventListener("input", function() {
    updateCounter();
    validateMessage();
});

stars.forEach(function(star) {
    star.addEventListener("click", function() {
        rating = Number(star.dataset.rating);
        updateStars();
    });
});

document.getElementById("themeToggle").addEventListener("change", function(event) {
    if (event.target.checked) {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
});

document.getElementById("previewButton").addEventListener("click", function() {
    showCard(true);
});

form.addEventListener("submit", function(event) {
    event.preventDefault();
    // Вызываем все проверки, чтобы сразу показать каждую ошибку.
    const nameIsValid = validateName();
    const emailIsValid = validateEmail();
    const topicIsValid = validateTopic();
    const messageIsValid = validateMessage();
    const agreementIsValid = validateAgreement();

    const formIsValid = nameIsValid && emailIsValid && topicIsValid
        && messageIsValid && agreementIsValid;

    if (!formIsValid) {
        result.textContent = "";
        result.className = "";
        form.querySelector(".invalid").focus();
        return;
    }
    showCard(false);
    form.reset();
});

form.addEventListener("reset", function() {
    const fields = [username, email, topic, message, agreement];

    fields.forEach(function(field) {
        field.classList.remove("invalid", "valid");
        field.removeAttribute("aria-invalid");
    });
    document.querySelectorAll(".error").forEach(function(error) {
        error.textContent = "";
    });
    charCount.textContent = "0";
    counter.classList.remove("warning");
    rating = 0;
    updateStars();
    // Карточка результата остаётся видна после очистки полей.
});
