window.addEventListener('DOMContentLoaded', () => {
  const splash = document.getElementById('splash-screen');
  const main = document.getElementById('main-content');

  // Time should match your animation duration + delay
  setTimeout(() => {
    splash.style.opacity = '0';
    splash.style.transition = 'opacity 0.5s';
    
    setTimeout(() => {
      splash.style.display = 'none';
      main.style.display = 'block';
    }, 500);
  }, 3000); // Adjust based on how long you want the brand to show
});

//new js//
const splash = document.getElementById('splash-screen');
const main = document.getElementById('main-content');

// Calculate the total time: 
// (number of letters * delay increment) + last animation duration
const totalDuration = 2500; 

setTimeout(() => {
  splash.classList.add('hidden');
  
  // Wait for the fadeOut animation to finish before showing content
  setTimeout(() => {
    splash.style.display = 'none';
    main.style.display = 'block';
  }, 500);
}, totalDuration);


//Gemini//
const hamburger = document.getElementById("hamburger");

const menu = document.querySelector('.side-menu');
const closeBtn = document.getElementById("closeBtn");
const noscroll = document.querySelector('.noscroll')

const resumeBtn = document.getElementById("resumeBtn");
const resumeMenu = document.getElementById("resumeMenu");

/* HAMBURGER MENU */
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  menu.classList.toggle("active");
  noscroll.classList.add('active')
});

/* CLOSE MENU */
closeBtn.addEventListener("click", () => {
menu.classList.remove("active");
  hamburger.classList.remove("active");
  noscroll.classList.remove('active')
});

/*DISABLE SCROLL ON MENU*/



/* RESUME DROPDOWN */
resumeBtn.addEventListener("click", () => {
  resumeMenu.classList.toggle("active");
});

/* CLOSE DROPDOWN WHEN CLICK OUTSIDE */
window.addEventListener("click", (e) => {
  if (!resumeBtn.contains(e.target)) {
    resumeMenu.classList.remove("active");
  }
});

document.addEventListener('DOMContentLoaded', () => {
    const hireBtn = document.getElementById('hireBtn');

    // Simple interaction feedback
    hireBtn.addEventListener('mousedown', () => {
        hireBtn.style.transform = 'scale(0.95)';
    });

    hireBtn.addEventListener('mouseup', () => {
        hireBtn.style.transform = 'scale(1.05)'; // Slight bounce back
    });

    // Optional: Log when the component is ready
    console.log("Hero section initialized.");
});


//about
// Fade-in animation on scroll
const counters = document.querySelectorAll('.counter');

const startCounter = () => {
  counters.forEach(counter => {
    counter.innerText = '0';

    const updateCounter = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;

      const increment = target / 100;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCounter, 20);
      } else {
        counter.innerText = target + "+";
      }
    };

    updateCounter();
  });
};

// Trigger when section is visible
const aboutSection = document.querySelector('#about');

window.addEventListener('scroll', () => {
  const sectionTop = aboutSection.offsetTop - window.innerHeight + 100;

  if (window.scrollY > sectionTop) {
    startCounter();
  }
});


//JS for swiper
const card = document.getElementById('swipeCard');
        let startX = 0;
        let currentX = 0;
        let isDragging = false;

        // 1. Capture start position
        const startDrag = (e) => {
            isDragging = true;
            startX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
            card.style.transition = 'none'; // Instant response while dragging
        };

        // 2. Move card with cursor/finger
        const moveDrag = (e) => {
            if (!isDragging) return;
            
            const x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
            currentX = x - startX;

            // Tilt the card as it moves
            const rotation = currentX / 15; 
            card.style.transform = `translateX(${currentX}px) rotate(${rotation}deg)`;
            
            // Visual feedback: change opacity as it moves away
            card.style.opacity = 1 - Math.abs(currentX) / 1000;
        };

        // 3. Snap back or fly away
        const endDrag = () => {
            if (!isDragging) return;
            isDragging = false;
            
            card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.5s';

            // If dragged more than 120px, fly away
            if (Math.abs(currentX) > 120) {
                const direction = currentX > 0 ? 1 : -1;
                card.style.transform = `translateX(${direction * 1000}px) rotate(${direction * 45}deg)`;
                card.style.opacity = '0';
                
                // Remove card or trigger a "next" card event
                setTimeout(() => {
                    alert(direction > 0 ? "Saved!" : "Dismissed!");
                    resetCard(); // Just for demo purposes so it comes back
                }, 300);
            } else {
                // Reset card position
                card.style.transform = `translateX(0px) rotate(0deg)`;
                card.style.opacity = '1';
            }
            currentX = 0;
        };

        // For demo purposes: Bring card back
        function resetCard() {
            card.style.transition = 'none';
            card.style.transform = 'translateX(0) rotate(0)';
            card.style.opacity = '1';
        }

        // Listeners
        card.addEventListener('mousedown', startDrag);
        card.addEventListener('touchstart', startDrag);

        window.addEventListener('mousemove', moveDrag);
        window.addEventListener('touchmove', moveDrag);

        window.addEventListener('mouseup', endDrag);
        window.addEventListener('touchend', endDrag);