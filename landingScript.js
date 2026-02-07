// const courses = {
//       HTML: { fee: "₹5000", link: "http://127.0.0.1:5500/Learning%20platform/session1.html" },
//       CSS: { fee: "₹7000", link: "http://127.0.0.1:5500/Learning%20platform/session2.html" },
//       JavaScript: { fee: "₹10000", link: "http://127.0.0.1:5500/Learning%20platform/session3.html" }
//     };

//     // const radios = document.querySelectorAll('input[name="program"]');
//     // const courseDetails = document.getElementById("courseDetails");
//     // const feeText = document.getElementById("courseFee");
//     const button = document.getElementById("button");

//     let selectedLink = "";

//     radios.forEach(radio => {
//       radio.addEventListener("change", () => {
//         const course = courses[radio.value];
//         feeText.textContent = `Course Fee: ${course.fee}`;
//         selectedLink = course.link;
//         courseDetails.classList.remove("hidden");
//       });
//     });

//     button.addEventListener("click", () => {
//       if (selectedLink) {
//         window.open(selectedLink, "_blank");
//       }
//     });
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');
const dropdown = document.querySelector('.dropdown');

// Responsive menu toggle
menuIcon.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Mobile dropdown toggle
dropdown.addEventListener('click', (e) => {
  if (window.innerWidth <= 768) {
    e.preventDefault();
    dropdown.classList.toggle('open');
  }
});

// Popup functions
function showPopup() {
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

// Show popup first, then redirect after 2 seconds
document.querySelectorAll(".button").forEach(button => {
  button.addEventListener("click", function () {
    const page = this.dataset.course;  // Example: session1.html?course=HTML
    showPopup();

    // Redirect after 2.5 seconds
    setTimeout(() => {
      window.location.href = page;
    }, 2000);
  });
});

