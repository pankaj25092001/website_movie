const slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) {
      slide.classList.add("active");
    }
  });
}

function nextSlide() {
  current = (current + 1) % slides.length;
  showSlide(current);
}

setInterval(nextSlide, 4000); 
// for the slide functionality


// for the faq part 
const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;

    // Collapse all other answers\
    document.querySelectorAll(".faq-answer").forEach((item) => {
      if (item !== answer) {
        item.style.maxHeight = null;
      }
    });

    // Toggle current answer
    if (answer.style.maxHeight) {
      answer.style.maxHeight = null;
    } else {
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// for subscription form 

    document.getElementById("subscribe-form").addEventListener("submit", function(e) {
  e.preventDefault(); // Stop the form from refreshing the page

  const email = document.getElementById("email").value;

  fetch("https://email-subscribe-app.vercel.app/api/subscribe", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email: email })
  })
  .then(response => response.json())
  .then(data => {
    alert("✅ Subscription successful!");
    console.log("Success:", data);
  })
  .catch(error => {
    console.error("Error:", error);
    alert("❌ Subscription failed. Please try again.");
  });
});


    // FOR movie section 
    fetch("https://www.omdbapi.com/?apikey=943946bf&s=comedy")
  .then(response => response.json())
  .then(data => {
    const movies = data.Search;
    const container = document.getElementById("movies-container");

    movies.forEach(movie => {
      const card = document.createElement("div");
      card.className = "movie-card";

      card.innerHTML = `
        <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/180x270?text=No+Image'}" alt="${movie.Title}">
        <div class="movie-title">${movie.Title}</div>
      `;

      container.appendChild(card);
    });
  })
  .catch(error => {
    console.error("Error fetching movies:", error);
  });
