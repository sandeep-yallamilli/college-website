window.onscroll = function() {
    toggleNavbar();
};

function toggleNavbar() {
    var navbar = document.getElementById("navbar");
    var logo = document.querySelector(".logo img"); // Select the logo image

    if (window.pageYOffset > 100) {
        navbar.classList.add("scrolled");
        logo.src = "siet logo.png"; // Change to the new logo
    } else {
        navbar.classList.remove("scrolled");
        logo.src = "siet logo1.png"; // Revert to the original logo
    }
}

// Search Functionality
const searchContainer = document.getElementById('searchContainer');
const searchBtn = document.getElementById('search-btn');
const closeBtn = document.getElementById('closeBtn');

searchBtn.addEventListener('click', function() {
    searchContainer.classList.add('open');
});

closeBtn.addEventListener('click', function() {
    searchContainer.classList.remove('open');
});

// Fading Text on Scroll
window.addEventListener('scroll', function() {
    const fadeText = document.querySelector('.fade-text');
    const scrollY = window.scrollY;
    
    // Adjust the opacity based on the scroll position
    if (scrollY < 300) {
        fadeText.style.opacity = 1 - (scrollY / 300);
    } else {
        fadeText.style.opacity = 0;
    }
});

/*-- notification bar --*/

let index = 0;
const newsItems = document.querySelectorAll('.news-item');
const newsTicker = document.querySelector('.news-ticker');
let autoScrollInterval;

// Manual scrolling - Next
document.getElementById('next').addEventListener('click', () => {
  if (index < newsItems.length - 1) {
    index++;
  } else {
    index = 0;  // Loop back to the first news item
  }
  updateNews();
  resetAutoScroll(); // Reset auto-scroll timer
});

// Manual scrolling - Previous
document.getElementById('prev').addEventListener('click', () => {
  if (index > 0) {
    index--;
  } else {
    index = newsItems.length - 1;  // Loop back to the last news item
  }
  updateNews();
  resetAutoScroll(); // Reset auto-scroll timer
});

// Function to update the scroll position
function updateNews() {
  const offset = index * -100; // Each news item takes 100% width
  newsTicker.style.transform =`translateX(${offset}%)`;
}

// Auto-scroll function
function autoScrollNews() {
  if (index < newsItems.length - 1) {
    index++;
  } else {
    index = 0; // Loop back to the first news item
  }
  updateNews();
}

// Start auto-scroll every 5 seconds
function startAutoScroll() {
  autoScrollInterval = setInterval(autoScrollNews, 3000); // Change every 5 seconds
}

// Reset the auto-scroll timer (useful after manual scrolling)
function resetAutoScroll() {
  clearInterval(autoScrollInterval);
  startAutoScroll();
}

// Initialize the auto-scrolling
startAutoScroll();

/*-- section about srin grades --*/

// Function to animate numbers
function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    let startTime = null;

    const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        obj.innerText = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Animate all the numbers in the stats
window.onload = function () {
    animateValue("stat-campus", 0, 15, 2000);      // 15 acres
    animateValue("stat-ug", 0, 15, 2000);          // 15 UG Programs
    animateValue("stat-pg", 0, 8, 2000);           // 8 PG Programs
    animateValue("stat-research", 0, 8, 2000);     // 8 Research Centers
    animateValue("stat-alumni", 0, 26000, 3000);   // 26,000+ Alumni
};