const questions = [
  {
    question: "Which CSS layout is a great fit for a profile card that stacks on mobile and sits side by side on wider screens?",
    options: ["Flexbox with a responsive direction", "A table layout", "Absolute positioning for every item", "A fixed-width image"],
    answer: 0,
    explanation: "Flexbox can change direction at a breakpoint, making it well suited to a one-dimensional responsive card.",
  },
  {
    question: "What is a good first step when a web page feels slow?",
    options: ["Measure performance and identify the bottleneck", "Rewrite the entire site", "Add more animations", "Load every image at full size"],
    answer: 0,
    explanation: "Measure first so you can target the actual bottleneck instead of guessing.",
  },
  {
    question: "Where should a private API secret, such as a payment provider secret key, be kept?",
    options: ["On the server", "In a public JavaScript file", "In a CSS custom property", "In the page title"],
    answer: 0,
    explanation: "Anything sent to the browser can be inspected. Keep private secrets on a trusted server.",
  },
  {
    question: "What should you check first when a layout overflows on mobile?",
    options: ["Elements with fixed widths or unexpected minimum widths", "The page's desktop wallpaper", "The HTML file name", "The browser's bookmark list"],
    answer: 0,
    explanation: "Fixed or oversized elements are common causes of horizontal overflow on small screens.",
  },
  {
    question: "What is a useful way to decide what to build first?",
    options: ["Start with the smallest feature that delivers the main user value", "Build every optional feature first", "Polish animations before the core flow", "Wait until every future requirement is known"],
    answer: 0,
    explanation: "A small useful first version lets you validate the core experience and learn from users.",
  },
  {
    question: "Which HTML element is most appropriate for the main heading of a page?",
    options: ["<h1>", "<span>", "<footer>", "<small>"],
    answer: 0,
    explanation: "Use a heading element to represent heading structure; typically a page has one main <h1>.",
  },
  {
    question: "What does semantic HTML help communicate?",
    options: ["The meaning and structure of content", "The exact color of every pixel", "The user's network password", "The server's source code"],
    answer: 0,
    explanation: "Elements such as <nav>, <main>, and <button> describe the purpose of content to browsers and assistive technology.",
  },
  {
    question: "Which attribute provides alternative text for a meaningful image?",
    options: ["alt", "srcset", "target", "rel"],
    answer: 0,
    explanation: "The alt attribute conveys the image's meaning when it cannot be seen or loaded.",
  },
  {
    question: "Which HTML element should you use for an action that submits a form?",
    options: ["<button type=\"submit\">", "<div>", "<label>", "<meta>"],
    answer: 0,
    explanation: "A submit button provides the expected form behavior and works with keyboard and assistive technology.",
  },
  {
    question: "How do you associate a visible label with a form input?",
    options: ["Match the label's for value with the input's id", "Put the label in a CSS comment", "Give both elements different names", "Use the input's placeholder as the only label"],
    answer: 0,
    explanation: "Matching for and id creates a programmatic label and makes the label clickable.",
  },
  {
    question: "Which CSS unit is relative to the root element's font size?",
    options: ["rem", "px", "vh", "deg"],
    answer: 0,
    explanation: "rem is based on the root element's font size, which can make sizing scale consistently.",
  },
  {
    question: "Which CSS feature is designed for two-dimensional layouts with rows and columns?",
    options: ["CSS Grid", "text-transform", "outline", "letter-spacing"],
    answer: 0,
    explanation: "CSS Grid handles layouts across both rows and columns.",
  },
  {
    question: "What does `box-sizing: border-box` do?",
    options: ["Includes padding and border within the declared width and height", "Removes every border", "Makes an element a flex container", "Sets all widths to zero"],
    answer: 0,
    explanation: "With border-box, the declared dimensions include the content, padding, and border.",
  },
  {
    question: "Which CSS rule is commonly used to apply styles only below a certain viewport width?",
    options: ["@media (max-width: ...)", "@font-face", "@keyframes", "::selection"],
    answer: 0,
    explanation: "A media query can apply responsive styles based on viewport characteristics.",
  },
  {
    question: "How can you make a content column grow while staying within a readable maximum width?",
    options: ["width: min(100% - 2rem, 70rem)", "width: 2000px on every screen", "position: fixed", "display: none"],
    answer: 0,
    explanation: "A constrained fluid width adapts to small screens and caps the line length on large screens.",
  },
  {
    question: "What is the purpose of a CSS class selector?",
    options: ["To style elements that share a class name", "To execute JavaScript", "To store a password", "To create a new HTML element"],
    answer: 0,
    explanation: "A class lets styles be reused across multiple matching elements.",
  },
  {
    question: "Which JavaScript keyword declares a block-scoped variable that can be reassigned?",
    options: ["let", "const", "class", "import"],
    answer: 0,
    explanation: "Use let when the variable binding needs reassignment; const is for bindings that should not be reassigned.",
  },
  {
    question: "What does `document.querySelector(\".card\")` return?",
    options: ["The first matching element, or null if none exists", "Every matching element in an array", "The page's CSS file", "A new HTML document"],
    answer: 0,
    explanation: "querySelector returns the first matching element or null. Use querySelectorAll for all matches.",
  },
  {
    question: "Which method attaches a click handler to a button?",
    options: ["addEventListener", "appendChild", "JSON.parse", "setAttribute"],
    answer: 0,
    explanation: "addEventListener registers a function to run when the specified event occurs.",
  },
  {
    question: "What does `event.preventDefault()` commonly do in a form submit handler?",
    options: ["Stops the browser's default form navigation or submission", "Deletes the form", "Adds a CSS class automatically", "Refreshes the page immediately"],
    answer: 0,
    explanation: "Preventing the default submit action lets your code handle the form without a page navigation.",
  },
  {
    question: "Which method converts a JSON string into a JavaScript value?",
    options: ["JSON.parse()", "JSON.stringify()", "Array.from()", "Object.keys()"],
    answer: 0,
    explanation: "JSON.parse reads a JSON string. JSON.stringify does the reverse.",
  },
  {
    question: "What is the value of `\"5\" === 5` in JavaScript?",
    options: ["false", "true", "5", "undefined"],
    answer: 0,
    explanation: "Strict equality checks both value and type, and a string is not a number.",
  },
  {
    question: "Which array method creates a new array by transforming each item?",
    options: ["map()", "find()", "push()", "some()"],
    answer: 0,
    explanation: "map returns a new array containing the result of the callback for each item.",
  },
  {
    question: "What is a Promise commonly used to represent?",
    options: ["A value that may be available later from an asynchronous operation", "A CSS selector", "A browser tab", "An HTML heading"],
    answer: 0,
    explanation: "Promises represent eventual success or failure of asynchronous work, such as a network request.",
  },
  {
    question: "What does `localStorage` provide?",
    options: ["Persistent key-value storage in the browser for that site", "A secure server-side database", "A way to store files on every visitor's computer", "A CSS layout system"],
    answer: 0,
    explanation: "localStorage persists string values in the browser for the site's origin; it is not a secure place for secrets.",
  },
  {
    question: "Which browser tool is especially useful for inspecting JavaScript errors?",
    options: ["Developer Tools Console", "The browser's print dialog", "The bookmarks menu", "The address bar history"],
    answer: 0,
    explanation: "The Console shows JavaScript errors and lets you inspect runtime messages.",
  },
  {
    question: "What is the main purpose of responsive web design?",
    options: ["Make the interface work well across different screen sizes and devices", "Require a separate page for every phone model", "Prevent users from zooming", "Use only fixed pixel widths"],
    answer: 0,
    explanation: "Responsive layouts adapt to available space and remain usable on different devices.",
  },
  {
    question: "Which approach helps ensure a site can be used without a mouse?",
    options: ["Support keyboard navigation and visible focus indicators", "Remove all focus outlines", "Make every control a non-interactive image", "Require hover to submit forms"],
    answer: 0,
    explanation: "Keyboard operability and visible focus help users navigate and understand where they are.",
  },
  {
    question: "What is a good color contrast practice for readable text?",
    options: ["Check text and background contrast against accessibility guidance", "Use nearly identical text and background colors", "Communicate every status only by color", "Set all text to transparent"],
    answer: 0,
    explanation: "Sufficient contrast improves readability, and color should not be the only way to communicate meaning.",
  },
  {
    question: "What does the `defer` attribute do on a classic external script?",
    options: ["Runs the script after HTML parsing, preserving document order", "Runs the script before the page downloads", "Turns JavaScript into CSS", "Prevents the script from downloading"],
    answer: 0,
    explanation: "Deferred scripts download while parsing and execute after parsing completes, in document order.",
  },
  {
    question: "Why are image dimensions or aspect ratios useful in HTML?",
    options: ["They help the browser reserve space and reduce layout shifts", "They encrypt the image", "They make the image a link automatically", "They remove the need for alt text"],
    answer: 0,
    explanation: "Known dimensions let the browser allocate layout space before the image finishes loading.",
  },
  {
    question: "What is a benefit of loading below-the-fold images lazily?",
    options: ["It can avoid downloading images before they are likely to be needed", "It guarantees every image is compressed", "It makes images accessible without alt text", "It prevents the page from scrolling"],
    answer: 0,
    explanation: "Lazy loading can defer offscreen image downloads and reduce initial page work.",
  },
  {
    question: "What does an HTTP 404 status usually mean?",
    options: ["The requested resource was not found", "The request succeeded", "The server is redirecting permanently", "The browser is offline"],
    answer: 0,
    explanation: "A 404 response indicates that the server could not find the requested resource.",
  },
  {
    question: "Which HTTP method is commonly used to retrieve a resource?",
    options: ["GET", "DELETE", "PATCH", "TRACE"],
    answer: 0,
    explanation: "GET requests a representation of a resource and is intended for retrieval.",
  },
  {
    question: "What should a frontend do when a network request fails?",
    options: ["Show a helpful error and a way to retry when appropriate", "Pretend it succeeded", "Clear the user's entire browser storage", "Hide all page content permanently"],
    answer: 0,
    explanation: "Clear, actionable error feedback helps users understand the issue and recover where possible.",
  },
  {
    question: "What does version control such as Git help a development team do?",
    options: ["Track changes and collaborate on code over time", "Automatically guarantee code has no bugs", "Replace the need to test", "Host every website without a server"],
    answer: 0,
    explanation: "Version control records project changes and supports collaboration and recovery.",
  },
  {
    question: "What is the purpose of a small, focused code commit?",
    options: ["Make a related change easier to understand and review", "Hide all project history", "Force every file to be rewritten", "Publish a website automatically in every setup"],
    answer: 0,
    explanation: "Focused commits make history clearer and changes easier to review or revert.",
  },
  {
    question: "What is a useful first step when a feature behaves incorrectly?",
    options: ["Reproduce the issue and inspect the relevant error or state", "Delete the whole project", "Change unrelated styles randomly", "Assume the browser is always at fault"],
    answer: 0,
    explanation: "A reliable reproduction and targeted inspection help narrow down the root cause.",
  },
  {
    question: "What is the benefit of testing a web page in more than one browser?",
    options: ["Catch compatibility differences that may affect users", "Make the code shorter automatically", "Remove the need for responsive design", "Guarantee perfect security"],
    answer: 0,
    explanation: "Browsers can differ in behavior, so checking multiple environments can uncover compatibility issues.",
  },
  {
    question: "Why should user-provided text be inserted as text rather than interpreted as HTML?",
    options: ["To reduce the risk of injected markup or scripts being executed", "To make the text load from the server faster", "To automatically translate it", "To add CSS animations"],
    answer: 0,
    explanation: "Treating untrusted input as text helps prevent it from being interpreted as executable markup.",
  },
];

const promptElement = document.querySelector("#prompt");
const hintElement = document.querySelector("#hint");
const choicesElement = document.querySelector("#choices");
const form = document.querySelector("#quiz-form");
const nextQuestionButton = document.querySelector("#next-question");
const checkAnswerButton = document.querySelector("#check-answer");
const themeToggle = document.querySelector("#theme-toggle");
const feedbackElement = document.querySelector("#feedback");
const challengeBadge = document.querySelector("#challenge-badge");
const scoreElement = document.querySelector("#score");

let questionIndex = 0;
let score = 0;
let hasAnswered = false;
let currentChoices = [];

function showQuestion(index) {
  questionIndex = index;
  hasAnswered = false;
  const question = questions[questionIndex];
  currentChoices = question.options.map((text, optionIndex) => ({
    text,
    isCorrect: optionIndex === question.answer,
  }));
  for (let index = currentChoices.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [currentChoices[index], currentChoices[randomIndex]] = [currentChoices[randomIndex], currentChoices[index]];
  }

  promptElement.textContent = question.question;
  hintElement.textContent = "Choose the best answer, then check your answer.";
  challengeBadge.textContent = `Question ${String(questionIndex + 1).padStart(2, "0")} / ${questions.length}`;
  scoreElement.textContent = `Score: ${score}`;
  choicesElement.replaceChildren();
  feedbackElement.hidden = true;
  feedbackElement.className = "feedback";
  feedbackElement.textContent = "";
  checkAnswerButton.disabled = false;
  checkAnswerButton.textContent = "Check answer";
  nextQuestionButton.textContent = questionIndex === questions.length - 1 ? "Restart quiz" : "Skip question";

  currentChoices.forEach((choice, optionIndex) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    const text = document.createElement("span");

    label.className = "choice";
    input.type = "radio";
    input.name = "answer";
    input.value = String(optionIndex);
    text.className = "choice-text";
    text.textContent = choice.text;
    label.append(input, text);
    choicesElement.append(label);
  });
}

function goToNextQuestion() {
  if (questionIndex === questions.length - 1) {
    score = 0;
    showQuestion(0);
    return;
  }
  showQuestion(questionIndex + 1);
}

nextQuestionButton.addEventListener("click", goToNextQuestion);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (hasAnswered) return;

  const selected = choicesElement.querySelector('input[name="answer"]:checked');
  if (!selected) {
    feedbackElement.textContent = "Choose an answer before checking.";
    feedbackElement.className = "feedback feedback-neutral";
    feedbackElement.hidden = false;
    return;
  }

  hasAnswered = true;
  const question = questions[questionIndex];
  const selectedIndex = Number(selected.value);
  const isCorrect = currentChoices[selectedIndex].isCorrect;

  if (isCorrect) score += 1;
  scoreElement.textContent = `Score: ${score}`;

  choicesElement.querySelectorAll('input[name="answer"]').forEach((input, index) => {
    input.disabled = true;
    if (currentChoices[index].isCorrect) input.closest(".choice").classList.add("choice-correct");
    if (index === selectedIndex && !isCorrect) input.closest(".choice").classList.add("choice-wrong");
  });

  feedbackElement.className = `feedback ${isCorrect ? "feedback-correct" : "feedback-wrong"}`;
  const roundComplete = questionIndex === questions.length - 1;
  const correctOption = currentChoices.find((choice) => choice.isCorrect);
  feedbackElement.textContent = `${isCorrect ? "Correct!" : "Not quite."} ${question.explanation}${isCorrect ? "" : ` The correct answer is: ${correctOption.text}`}${roundComplete ? ` Quiz complete! Your score is ${score} out of ${questions.length}.` : ""}`;
  feedbackElement.hidden = false;
  checkAnswerButton.disabled = true;
  checkAnswerButton.textContent = "Answer checked";
  nextQuestionButton.textContent = roundComplete ? "Play again" : "Next question";
});

themeToggle.addEventListener("click", () => {
  const root = document.documentElement;
  const isDark = root.dataset.theme === "dark";
  root.dataset.theme = isDark ? "light" : "dark";
  themeToggle.querySelector("span").textContent = isDark ? "☾" : "☀";
  localStorage.setItem("theme", isDark ? "light" : "dark");
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.documentElement.dataset.theme = "dark";
  themeToggle.querySelector("span").textContent = "☀";
}

showQuestion(0);
