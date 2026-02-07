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
// let slideIndexManual = 1;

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
// function plusSlides(n) {
//   let slides = document.getElementsByClassName("mySlides");
//   if (slides.length === 0) return;
//   slideIndexManual += n;
//   if (slideIndexManual > slides.length) slideIndexManual = 1;
//   if (slideIndexManual < 1) slideIndexManual = slides.length;
//   for (let slide of slides) slide.style.display = "none";
//   slides[slideIndexManual - 1].style.display = "block";
// }
// window.plusSlides = plusSlides;


// ============================
// QUIZ JSON (Properly escaped)
// ============================
const quizJSON = `{
  "sessions": [
    {
      "id": 1,
      "title": "Introduction to CSS",
      "introPoints": [
        "CSS stands for Cascading Style Sheets.",
        "It controls the layout and design of HTML pages.",
        "CSS can be inline, internal, or external.",
        "Selectors target HTML elements to apply styles."
      ],
      "questions": [
        {
          "q": "CSS stands for?",
          "options": [
            "Creative Style System",
            "Cascading Style Sheets",
            "Computer Style Syntax"
          ],
          "answer": 1
        },
        {
          "q": "Which property changes text color?",
          "options": [
            "font-style",
            "color",
            "text-decoration"
          ],
          "answer": 1
        },
        {
          "q": "Which is NOT a type of CSS?",
          "options": [
            "Inline",
            "Internal",
            "Inbuilt"
          ],
          "answer": 2
        }
      ]
    },
    {
      "id": 2,
      "title": "CSS Selectors",
      "introPoints": [
        "Selectors define which elements to style.",
        "Types: element, class (.), id (#), attribute, pseudo-class.",
        "Specificity decides which rule applies when multiple match.",
        "Selectors can be combined for precision."
      ],
      "questions": [
        {
          "q": "Which selector targets by ID?",
          "options": [
            "#idName",
            ".idName",
            "idName"
          ],
          "answer": 0
        },
        {
          "q": "Which targets all paragraphs?",
          "options": [
            "p",
            "#p",
            ".p"
          ],
          "answer": 0
        },
        {
          "q": "Which targets by class?",
          "options": [
            "#className",
            ".className",
            "className"
          ],
          "answer": 1
        }
      ]
    },
    {
      "id": 3,
      "title": "CSS Colors",
      "introPoints": [
        "Colors: named, HEX (#RRGGBB), RGB, RGBA, HSL.",
        "Use rgba() for opacity or opacity property for whole element.",
        "Gradients provide smooth color transitions.",
        "Color contrast is important for accessibility."
      ],
      "questions": [
        {
          "q": "HEX for white?",
          "options": [
            "#FFFFFF",
            "#000000",
            "#FF0000"
          ],
          "answer": 0
        },
        {
          "q": "RGB for red?",
          "options": [
            "rgb(255,0,0)",
            "rgb(0,255,0)",
            "rgb(0,0,255)"
          ],
          "answer": 0
        },
        {
          "q": "Property for background color?",
          "options": [
            "background-color",
            "color",
            "border-color"
          ],
          "answer": 0
        }
      ]
    },
    {
      "id": 4,
      "title": "CSS Box Model",
      "introPoints": [
        "The box model: content → padding → border → margin.",
        "Padding is inside the border; margin is outside.",
        "Use box-sizing to include padding/border in width calculation.",
        "Understanding box model is key to layout control."
      ],
      "questions": [
        {
          "q": "Which is outside the border?",
          "options": [
            "Padding",
            "Margin",
            "Content"
          ],
          "answer": 1
        },
        {
          "q": "Padding lies between?",
          "options": [
            "Margin and Screen",
            "Content and Border",
            "Border and Margin"
          ],
          "answer": 1
        },
        {
          "q": "Which property changes how width is calculated?",
          "options": [
            "box-sizing",
            "display",
            "float"
          ],
          "answer": 0
        }
      ]
    },
    {
      "id": 5,
      "title": "CSS Flexbox",
      "introPoints": [
        "Flexbox is for one-dimensional, flexible layouts.",
        "Key properties: display:flex, justify-content, align-items.",
        "Flex-direction controls main axis (row/column).",
        "Great for alignment without floats or positioning hacks."
      ],
      "questions": [
        {
          "q": "Which property makes a container a flex container?",
          "options": [
            "display:flex",
            "float:left",
            "position:relative"
          ],
          "answer": 0
        },
        {
          "q": "Which aligns children along the main axis?",
          "options": [
            "justify-content",
            "align-items",
            "align-content"
          ],
          "answer": 0
        },
        {
          "q": "Which property sets the direction of the main axis?",
          "options": [
            "flex-direction",
            "flex-wrap",
            "order"
          ],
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