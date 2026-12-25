
/* LIVE CLOCK */

function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);


/* NETWORK ARCHITECTURE SIMULATION */

let networkTimers = [];

function startNetwork() {
    resetNetwork();

    const status = document.getElementById("networkStatus");
    const client = document.getElementById("clientNode");
    const server = document.getElementById("serverNode");
    const website = document.getElementById("webNode");
    const connections = document.querySelectorAll(".connection");

    status.textContent = "Step 1: Client sends HTTP request...";

    client.classList.add("active");

    networkTimers.push(setTimeout(function () {
        client.classList.remove("active");
        connections[0].classList.add("active");

        status.textContent =
            "Step 2: Request travels through the network...";
    }, 1500));

    networkTimers.push(setTimeout(function () {
        connections[0].classList.remove("active");
        server.classList.add("active");

        status.textContent =
            "Step 3: Web server receives and processes the request...";
    }, 3000));

    networkTimers.push(setTimeout(function () {
        server.classList.remove("active");
        connections[1].classList.add("active");

        status.textContent =
            "Step 4: Server sends HTTP response...";
    }, 4500));

    networkTimers.push(setTimeout(function () {
        connections[1].classList.remove("active");
        website.classList.add("active");

        status.textContent =
            "SUCCESS! Website has been delivered to the browser.";
    }, 6000));

    networkTimers.push(setTimeout(function () {
        website.classList.remove("active");
    }, 7500));
}

function resetNetwork() {
    networkTimers.forEach(function (timer) {
        clearTimeout(timer);
    });

    networkTimers = [];

    document.querySelectorAll(".network-node").forEach(function (node) {
        node.classList.remove("active");
    });

    document.querySelectorAll(".connection").forEach(function (line) {
        line.classList.remove("active");
    });

    document.getElementById("networkStatus").textContent =
        "Waiting for request...";
}


/* HTTP REQUEST SIMULATOR */

function sendRequest() {
    const method = document.getElementById("requestType").value;
    const path = document.getElementById("requestPath").value;
    const responseBox = document.getElementById("responseBox");

    responseBox.innerHTML = `
        <p>Sending request...</p>
    `;

    setTimeout(function () {
        let statusCode = "200 OK";
        let message = "Request successfully processed.";

        if (path === "/about") {
            message = "About page requested successfully.";
        }

        if (method === "POST") {
            statusCode = "201 Created";
            message = "Simulated information submitted.";
        }

        if (method === "HEAD") {
            message = "Headers received. Response body omitted.";
        }

        responseBox.innerHTML = `
            <p>HTTP/1.1 ${statusCode}</p>
            <p>Server: WebServerExplorer</p>
            <p>Content-Type: text/html</p>
            <p>Connection: keep-alive</p>
            <br>
            <p>Method: ${method}</p>
            <p>Path: ${path}</p>
            <p>Message: ${message}</p>
            <br>
            <p>✓ Response generated successfully!</p>
        `;
    }, 1000);
}


/* TERMINAL */

function handleTerminal(event) {
    if (event.key !== "Enter") {
        return;
    }

    const input = document.getElementById("terminalInput");
    const output = document.getElementById("terminalOutput");

    const command = input.value.trim().toLowerCase();

    const line = document.createElement("p");
    line.textContent = "user@webserver:~$ " + input.value;

    output.appendChild(line);

    const result = document.createElement("p");

    if (command === "help") {
        result.textContent =
            "Commands: help, status, servers, protocols, ping, clear";
    }

    else if (command === "status") {
        result.textContent =
            "Server Status: ONLINE | HTTP: READY | HTTPS: READY (simulation)";
    }

    else if (command === "servers") {
        result.textContent =
            "Available: Apache HTTP Server, NGINX, Microsoft IIS";
    }

    else if (command === "protocols") {
        result.textContent =
            "HTTP: Port 80 | HTTPS: Port 443";
    }

    else if (command === "ping") {
        result.textContent =
            "Simulated ping: Response received. This is not a real network ping.";
    }

    else if (command === "clear") {
        output.innerHTML = "";
        input.value = "";
        return;
    }

    else if (command === "") {
        result.textContent = "";
    }

    else {
        result.textContent =
            "Command not found. Type help to see available commands.";
    }

    output.appendChild(result);

    input.value = "";

    output.scrollTop = output.scrollHeight;
}


/* QUIZ */

const questions = [
    {
        question: "What is the main function of a web server?",
        options: [
            "To create computer hardware",
            "To receive requests and deliver web content",
            "To increase monitor brightness",
            "To manufacture routers"
        ],
        answer: 1
    },
    {
        question: "Which protocol is commonly used to transfer web pages?",
        options: ["FTP", "Bluetooth", "HTTP", "SMTP"],
        answer: 2
    },
    {
        question: "What is the default port number for HTTP?",
        options: ["21", "25", "80", "443"],
        answer: 2
    },
    {
        question: "Which of these is a web server software?",
        options: ["NGINX", "MS Paint", "Calculator", "Notepad"],
        answer: 0
    },
    {
        question: "What does HTTPS provide?",
        options: [
            "Faster keyboard typing",
            "Encrypted communication using TLS",
            "More RAM",
            "A larger monitor"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let quizScore = 0;
let answered = false;

function loadQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    document.getElementById("questionCount").textContent =
        "Question " + (currentQuestion + 1) + " / " + questions.length;

    document.getElementById("score").textContent =
        "Score: " + quizScore;

    document.getElementById("question").textContent =
        question.question;

    document.getElementById("quizFeedback").textContent = "";

    document.getElementById("nextButton").disabled = true;

    document.getElementById("nextButton").textContent =
        currentQuestion === questions.length - 1
            ? "View Results →"
            : "Next Question →";

    const optionsBox = document.getElementById("options");

    optionsBox.innerHTML = "";

    question.options.forEach(function (option, index) {
        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = option;

        button.onclick = function () {
            checkQuizAnswer(index, button);
        };

        optionsBox.appendChild(button);
    });
}

function checkQuizAnswer(selected, button) {
    if (answered) {
        return;
    }

    answered = true;

    const question = questions[currentQuestion];
    const buttons = document.querySelectorAll(".quiz-option");
    const feedback = document.getElementById("quizFeedback");

    buttons.forEach(function (btn) {
        btn.disabled = true;
    });

    if (selected === question.answer) {
        quizScore++;

        button.classList.add("correct");

        feedback.textContent =
            "Correct! Great job understanding computer networks.";

        feedback.style.color = "#22c55e";
    }

    else {
        button.classList.add("wrong");

        buttons[question.answer].classList.add("correct");

        feedback.textContent =
            "Incorrect. The correct answer is: " +
            question.options[question.answer];

        feedback.style.color = "#f87171";
    }

    document.getElementById("score").textContent =
        "Score: " + quizScore;

    document.getElementById("nextButton").disabled = false;
}

function nextQuestion() {
    if (!answered) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    }

    else {
        showResults();
    }
}

function showResults() {
    document.getElementById("questionCount").textContent =
        "QUIZ COMPLETED";

    document.getElementById("question").textContent =
        "Your final score: " + quizScore + " / " + questions.length;

    document.getElementById("options").innerHTML = "";

    let message = "";

    if (quizScore === questions.length) {
        message = "Excellent! You are a networking expert!";
    }

    else if (quizScore >= 3) {
        message = "Good work! Keep learning about web servers.";
    }

    else {
        message = "Keep practicing. You can improve your score!";
    }

    document.getElementById("quizFeedback").textContent = message;

    document.getElementById("nextButton").textContent =
        "Restart Quiz ↺";

    document.getElementById("nextButton").disabled = false;

    document.getElementById("nextButton").onclick = restartQuiz;
}

function restartQuiz() {
    currentQuestion = 0;
    quizScore = 0;

    document.getElementById("nextButton").onclick = nextQuestion;

    loadQuestion();
}


/* INITIALIZE */

loadQuestion();
