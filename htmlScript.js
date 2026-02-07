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
// QUIZ JSON STRING
// ============================
const quizJSON = `{
  "sessions": [
    {
      "id": 1,
      "title": "HTML Basics",
      "introPoints": [
        "HTML elements are building blocks of HTML pages.",
        "They usually consist of a start tag, content, and an end tag.",

        "Elements can be nested inside other elements.",

        "Some elements are self-closing (e.g., <br>)."

      ],

      "questions": [

        {
          "q": "What does HTML stand for?",
          "options": [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Marking Language"
          ],
          "answer": 0
        },
        {
          "q": "What is the file extension for HTML files?",
          "options": [".html / .htm", ".css", ".js"],
          "answer": 0
        },
        {
          "q": "HTML is used for?",
          "options": ["Structuring content", "Styling content", "Running backend scripts"],
          "answer": 0
        }
      ]
    },
    {
      "id": 2,
      "title": "HTML Elements",
      "introPoints": [
        "HTML documents are structured with elements.",
        "Elements can contain attributes that provide additional information.",
        "Block-level elements take full width, inline elements do not.",
        "Some elements are semantic (e.g., <header>, <footer>)."
      ],
      "questions": [
        {
          "q": "Which tag is used for a line break?",
          "options": ["<br>", "<hr>", "<p>"],
          "answer": 0
        },
        {
          "q": "An HTML element usually consists of?",
          "options": ["start tag, content, end tag", "only content", "only start tag"],
          "answer": 0
        },
        {
          "q": "What do we call elements inside other elements?",
          "options": ["nested elements", "root elements", "childless elements"],
          "answer": 0
        }
      ]
    },
    {
      "id": 3,
      "title": "HTML Attributes",
      "introPoints": [
        "Attributes provide additional information about elements.",
        "Attributes are always included in the opening tag.",
        "Most attributes are written as name=value pairs.",
        "The 'id' and 'class' attributes are commonly used for styling and scripting."
      ],
      "questions": [
        {
          "q": "Which attribute is used to provide alternative text for an image?",
          "options": ["alt", "title", "src"],
          "answer": 0
        },
        {
          "q": "Which attribute specifies a unique identifier for an element?",
          "options": ["class", "id", "style"],
          "answer": 1
        },
        {
          "q": "Which attribute is used to add inline CSS styles?",
          "options": ["style", "css", "design"],
          "answer": 0
        }
      ]
    },
    {
      "id": 4,
      "title": "HTML Forms",
      "introPoints": [
        "Forms are used to collect user input.",
        "The <form> element wraps input controls.",
        "Form elements include input, textarea, select, button, etc.",
        "The 'action' attribute defines where form data is sent."
      ],
      "questions": [
        {
          "q": "Which element is used to create a text input field?",
          "options": ["<input type='text'>", "<textarea>", "<textfield>"],
          "answer": 0
        },
        {
          "q": "Which element creates a drop-down list?",
          "options": ["<select>", "<list>", "<dropdown>"],
          "answer": 0
        },
        {
          "q": "Which attribute specifies the URL to send form data?",
          "options": ["method", "action", "target"],
          "answer": 1
        }
      ]
    },
    {
      "id": 5,
      "title": "HTML Multimedia",
      "introPoints": [
        "HTML supports multimedia elements such as images, audio, and video.",
        "The <img> tag is used for images with 'src' and 'alt' attributes.",
        "The <audio> and <video> tags embed sound and video files.",
        "The 'controls' attribute adds play, pause, and volume controls."
      ],
      "questions": [
        {
          "q": "Which tag is used to display an image?",
          "options": ["<img>", "<image>", "<picture>"],
          "answer": 0
        },
        {
          "q": "Which tag is used to embed a video?",
          "options": ["<movie>", "<media>", "<video>"],
          "answer": 2
        },
        {
          "q": "Which attribute is needed to show audio controls?",
          "options": ["controls", "autoplay", "sound"],
          "answer": 0
        }
      ]
    }
  ]
}`;

let quizData;
try {
  quizData = JSON.parse(quizJSON);
} catch {
  quizData = { sessions: [] };
}

// ============================
// BUILD ACCORDIONS + QUIZZES
// ============================
const container = document.getElementById("accordionContainer");

(quizData.sessions || []).forEach((sessionData, index) => {
  // Accordion button
  const accordionBtn = document.createElement("button");
  accordionBtn.className = "accordion";
  accordionBtn.textContent = sessionData.title;

  if (index > 0) accordionBtn.classList.add("locked");

  // Panel
  const panel = document.createElement("div");
  panel.className = "panel";
  panel.style.display = "none";

  // Quiz container
  const quizContainer = document.createElement("div");

  // ✅ Add intro points
  if (sessionData.introPoints && sessionData.introPoints.length > 0) {
    const introList = document.createElement("ul");
    sessionData.introPoints.forEach(point => {
      const li = document.createElement("li");
      li.textContent = point;
      introList.appendChild(li);
    });
    quizContainer.appendChild(introList);
    quizContainer.appendChild(document.createElement("hr")); // optional separator
  }

 // Questions
  sessionData.questions.forEach((q, qi) => {
    const questionEl = document.createElement("p");
    questionEl.textContent = `${qi + 1}. ${q.q}`;
    quizContainer.appendChild(questionEl);

    q.options.forEach((opt, oi) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `session${index}-q${qi}`;
      input.value = oi;
      label.appendChild(input);
      label.appendChild(document.createTextNode(opt));
      quizContainer.appendChild(label);
      quizContainer.appendChild(document.createElement("br"));
    });
  });

  // Submit button
  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Submit Quiz";
  submitBtn.addEventListener("click", () => {
    let score = 0;
    let allAnswered = true;

    sessionData.questions.forEach((q, qi) => {
      const selected = document.querySelector(
        `input[name="session${index}-q${qi}"]:checked`
      );
      if (!selected) {
        allAnswered = false;
      } else if (parseInt(selected.value) === q.answer) {
        score++;
      }
    });

    if (!allAnswered) {
      alert("⚠️ Please answer all questions before submitting!");
      return;
    }

    alert(`You scored ${score} / ${sessionData.questions.length}`);

    // Unlock next session if score >= 2
    if (score >= 2) {
      const nextAccordion = container.querySelectorAll(".accordion")[index + 1];
      if (nextAccordion && nextAccordion.classList.contains("locked")) {
        nextAccordion.classList.remove("locked");
        alert("🎉 Next session unlocked!");
      }
    }
  });

  quizContainer.appendChild(submitBtn);
  panel.appendChild(quizContainer);

  container.appendChild(accordionBtn);
  container.appendChild(panel);
});

// ============================
// ACCORDION TOGGLE
// ============================
document.addEventListener("click", (e) => {
  if (!e.target.classList.contains("accordion")) return;
  if (e.target.classList.contains("locked")) {
    alert("🔒 This session is locked!");
    return;
  }

  document.querySelectorAll(".accordion").forEach(btn => {
    if (btn !== e.target) {
      btn.classList.remove("active");
      const p = btn.nextElementSibling;
      if (p) p.style.display = "none";
    }
  });

  const panel = e.target.nextElementSibling;
  e.target.classList.toggle("active");
  if (panel) panel.style.display = panel.style.display === "block" ? "none" : "block";
});