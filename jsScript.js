// ============================
// NAVBAR TOGGLE
// ============================
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".dropdown > a").forEach(dropdownLink => {
  dropdownLink.addEventListener("click", e => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      dropdownLink.parentElement.classList.toggle("open");
    }
  });
});

// ============================
// SLIDESHOW
// ============================
let slideIndexAuto = 0;
let slideIndexManual = 1;

// Auto slideshow
function showSlides() {
  let slides = document.getElementsByClassName("mySlides");
  if (slides.length === 0) return;
  for (let slide of slides) slide.style.display = "none";
  slideIndexAuto++;
  if (slideIndexAuto > slides.length) slideIndexAuto = 1;
  slides[slideIndexAuto - 1].style.display = "block";
  setTimeout(showSlides, 4000);
}
showSlides();

// Manual next/prev
function plusSlides(n) {
  let slides = document.getElementsByClassName("mySlides");
  if (slides.length === 0) return;
  slideIndexManual += n;
  if (slideIndexManual > slides.length) slideIndexManual = 1;
  if (slideIndexManual < 1) slideIndexManual = slides.length;
  for (let slide of slides) slide.style.display = "none";
  slides[slideIndexManual - 1].style.display = "block";
}
window.plusSlides = plusSlides;

// ============================
// QUIZ JSON (Properly escaped)
// ============================
const quizJSON = `{
  "sessions": [
    {
      "id": 1,
      "title": "Introduction to JavaScript & Variables",
      "introPoints": [
        "JavaScript is a programming language used to make web pages interactive.",
        "It can update and change HTML & CSS.",
        "It can calculate, validate forms, and create animations.",
        "Variables are used to store data values. Example: let name = \\"John\\";"
      ],
      "questions": [
        {
          "q": "What is JavaScript mainly used for?",
          "options": ["Designing clothes","Making web pages interactive","Painting pictures"],
          "answer": 1
        },
        {
          "q": "How do you declare a variable in JavaScript?",
          "options": ["var name = \\"John\\";","let name = \\"John\\";","variable name = John"],
          "answer": 1
        },
        {
          "q": "Which keyword is NOT used for variables?",
          "options": ["let","make","const"],
          "answer": 1
        }
      ]
    },
    {
      "id": 2,
      "title": "Data Types",
      "introPoints": [
        "JavaScript has different types of data.",
        "String — text inside quotes (\\"Hello\\")",
        "Number — numbers (5, 3.14)",
        "Boolean — true or false",
        "Array — list of values",
        "Object — collection of key-value pairs"
      ],
      "questions": [
        {
          "q": "Which is a string?",
          "options": ["123","\\"Hello\\"","true"],
          "answer": 1
        },
        {
          "q": "Which is a boolean?",
          "options": ["\\"false\\"","false","0"],
          "answer": 1
        },
        {
          "q": "Which represents an array?",
          "options": ["{name: 'John'}","['apple', 'banana']","42"],
          "answer": 1
        }
      ]
    },
    {
      "id": 3,
      "title": "Functions",
      "introPoints": [
        "Functions are blocks of code that perform a task.",
        "They can be reused many times.",
        "Functions can have parameters and return values.",
        "Example: function greet() { console.log(\\"Hello!\\"); }"
      ],
      "questions": [
        {
          "q": "How do you define a function?",
          "options": ["define myFunc() {}","function myFunc() {}","func myFunc() {}"],
          "answer": 1
        },
        {
          "q": "How do you call a function named greet?",
          "options": ["greet;","greet();","call greet"],
          "answer": 1
        },
        {
          "q": "What keyword is used to give back a value?",
          "options": ["give","return","back"],
          "answer": 1
        }
      ]
    },
    {
      "id": 4,
      "title": "Loops",
      "introPoints": [
        "Loops run a block of code multiple times.",
        "for loop — runs a fixed number of times.",
        "while loop — runs until a condition is false.",
        "for...of loop — loops through items in an array."
      ],
      "questions": [
        {
          "q": "Which loop runs at least once?",
          "options": ["for","do...while","while"],
          "answer": 1
        },
        {
          "q": "Which loop is best for arrays?",
          "options": ["while","for...of","if...else"],
          "answer": 1
        },
        {
          "q": "How do you stop a loop?",
          "options": ["break","stop","exit"],
          "answer": 0
        }
      ]
    },
    {
      "id": 5,
      "title": "DOM Manipulation",
      "introPoints": [
        "DOM allows you to change HTML and CSS using JavaScript.",
        "Get elements with document.getElementById()",
        "Change content with .textContent",
        "Change style with .style"
      ],
      "questions": [
        {
          "q": "How to get an element by ID?",
          "options": ["document.getElementById(\\"id\\")","getElement.id(\\"id\\")","elementById(\\"id\\")"],
          "answer": 0
        },
        {
          "q": "How to change text in an element?",
          "options": ["element.textContent = \\"New Text\\"","element.changeText(\\"New Text\\")","element.value(\\"New Text\\")"],
          "answer": 0
        },
        {
          "q": "How to change background color?",
          "options": ["element.style.backgroundColor = \\"red\\"","element.bgColor(\\"red\\")","element.background(\\"red\\")"],
          "answer": 0
        }
      ]
    }
  ]
}`;

// Parse quiz JSON
let quizData;
try {
  quizData = JSON.parse(quizJSON);
} catch (err) {
  console.error("Invalid JSON:", err);
  quizData = { sessions: [] };
}

// ============================
// Build Accordion + Quiz
// ============================
const container = document.getElementById("accordionContainer");

(quizData.sessions || []).forEach((session, index) => {
  const accBtn = document.createElement("button");
  accBtn.className = "accordion";
  accBtn.textContent = session.title;
  if (index > 0) accBtn.classList.add("locked");

  const panel = document.createElement("div");
  panel.className = "panel";

  // Intro
  if (session.introPoints?.length) {
    const ul = document.createElement("ul");
    session.introPoints.forEach(point => {
      const li = document.createElement("li");
      li.textContent = point;
      ul.appendChild(li);
    });
    panel.appendChild(ul);
    panel.appendChild(document.createElement("hr"));
  }

  // Questions
  session.questions.forEach((q, qi) => {
    const p = document.createElement("p");
    p.textContent = `${qi + 1}. ${q.q}`;
    panel.appendChild(p);

    q.options.forEach((opt, oi) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `session${index}-q${qi}`;
      input.value = oi;
      label.appendChild(input);
      label.appendChild(document.createTextNode(opt));
      panel.appendChild(label);
      panel.appendChild(document.createElement("br"));
    });
  });

  // Submit button
  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Submit Quiz";
  submitBtn.addEventListener("click", () => {
    let score = 0, allAnswered = true;
    session.questions.forEach((q, qi) => {
      const sel = document.querySelector(`input[name="session${index}-q${qi}"]:checked`);
      if (!sel) allAnswered = false;
      else if (parseInt(sel.value) === q.answer) score++;
    });

    if (!allAnswered) {
      alert("⚠️ Please answer all questions!");
      return;
    }

    alert(`You scored ${score} / ${session.questions.length}`);

    // Unlock next session
    if (score >= 2) {
      const nextAcc = container.querySelectorAll(".accordion")[index + 1];
      if (nextAcc?.classList.contains("locked")) {
        nextAcc.classList.remove("locked");
        alert("🎉 Next session unlocked!");
      }
    }
  });

  panel.appendChild(submitBtn);
  container.appendChild(accBtn);
  container.appendChild(panel);
});

// Accordion toggle
container.addEventListener("click", (e) => {
  if (!e.target.classList.contains("accordion")) return;
  if (e.target.classList.contains("locked")) {
    alert("🔒 This session is locked!");
    return;
  }

  container.querySelectorAll(".accordion").forEach(btn => {
    if (btn !== e.target) {
      btn.classList.remove("active");
      btn.nextElementSibling.style.display = "none";
    }
  });

  const panel = e.target.nextElementSibling;
  e.target.classList.toggle("active");
  panel.style.display = panel.style.display === "block" ? "none" : "block";
});
