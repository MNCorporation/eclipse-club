document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("explosion-canvas");
    const context = canvas.getContext("2d");

    const frameCount = 240;
    
    // Construct the path for the image based on its index
    const currentFrame = (index) => {
        // Pads index to 3 digits (e.g., 1 -> '001', 24 -> '024')
        const paddedIndex = index.toString().padStart(3, '0');
        return `Explosion/ezgif-frame-${paddedIndex}.jpg`;
    };

    const images = [];
    const glassContainer = document.querySelector(".glass-container");
    const heroSection = document.getElementById("hero");
    
    // Default canvas size
    canvas.width = 1200;
    canvas.height = 1600;

    // Load first image and draw it immediately
    const firstImage = new Image();
    firstImage.src = currentFrame(1);
    firstImage.onload = () => {
        context.drawImage(firstImage, 0, 0, canvas.width, canvas.height);
    };

    // Preload all remaining images to ensure smooth animation
    const preloadImages = () => {
        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            images.push(img);
        }
    };

    preloadImages();

    // Calculate which frame to show based on scroll position
    const updateImage = (index) => {
        // Only draw if the image has successfully loaded
        if (images[index] && images[index].complete) {
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(images[index], 0, 0, canvas.width, canvas.height);
        }
    };

    window.addEventListener("scroll", () => {
        const heroHeight = heroSection ? heroSection.offsetHeight : window.innerHeight;
        // The scrollable distance of the hero section until the next section begins to appear
        const scrollableDistance = heroHeight - window.innerHeight;
        // We want the animation to complete at ~90% of the sticky scrolling phase
        const maxScroll = Math.max(scrollableDistance * 0.9, 1);
        
        let scrollFraction = window.scrollY / maxScroll;

        let frameIndex = Math.floor(scrollFraction * frameCount);
        
        // Clamp the index between 0 and 239 (frameCount - 1)
        if (frameIndex < 0) {
            frameIndex = 0;
        } else if (frameIndex >= frameCount) {
            frameIndex = frameCount - 1;
        }
        
        // Request animation frame for smooth rendering
        requestAnimationFrame(() => updateImage(frameIndex));
        
        // Global Nav Scrolled State
        const nav = document.querySelector(".global-nav");
        if (nav) {
            // Keep the navbar perpetually transparent
            nav.style.background = "transparent";
            nav.style.backdropFilter = "none";
        }
    });

    // --- Signature Sips Slider Logic ---
    const drinks = [
        {
            title: "Midnight<br>Eclipse",
            desc: "A bold fusion of dark rum, citrus sparks, and midnight spice.",
            type: "🍸 COCKTAIL",
            name: "Midnight Eclipse",
            bg: "assets/images/midnight-eclipse-bg.jpg",
            card: "assets/images/midnight-eclipse-card.jpg"
        },
        {
            title: "Crimson<br>Velvet",
            desc: "Deep red velvet textures mixed with wild berries and a premium vodka bite.",
            type: "🍸 COCKTAIL",
            name: "Crimson Velvet",
            bg: "assets/images/crimson-velvet-bg.jpg",
            card: "assets/images/crimson-velvet-card.jpg"
        },
        {
            title: "Electric<br>Sunset",
            desc: "Vibrant citrus burst elevated by fiery ginger and neon glowing zest.",
            type: "🍹 MOCKTAIL",
            name: "Electric Sunset",
            bg: "assets/images/electric-sunset-bg.jpg",
            card: "assets/images/electric-sunset-card.jpg"
        },
        {
            title: "Golden<br>Pulse",
            desc: "A sparkling surge of golden honey, crisp mint, and electric lime.",
            type: "🍹 MOCKTAIL",
            name: "Golden Pulse",
            bg: "assets/images/golden-pulse-bg.jpg",
            card: "assets/images/golden-pulse-card.jpg"
        }
    ];

    const cardSlider = document.getElementById("sips-card-slider");
    const titleEl = document.getElementById("sip-title");
    const descEl = document.getElementById("sip-desc");
    const btnPrev = document.getElementById("sip-prev");
    const btnNext = document.getElementById("sip-next");
    const actionRow = document.querySelector(".sips-action-row");

    if (cardSlider) {
        let currentIndex = 0;
        
        // Initialize DOM dynamically
        drinks.forEach((drink, i) => {
            // Setup Cards
            const cardDiv = document.createElement("div");
            cardDiv.className = "sip-card";
            cardDiv.style.backgroundImage = `url('${drink.card}')`;
            cardDiv.innerHTML = `
                <div class="card-overlay">
                    <h4>${drink.name}</h4>
                    <span class="drink-type">${drink.type}</span>
                </div>
            `;
            cardSlider.appendChild(cardDiv);
        });

        const cardElements = document.querySelectorAll(".sip-card");

        const updateSlider = () => {
            // Soft hide text before swapping
            titleEl.classList.remove("show");
            descEl.classList.remove("show");
            if (actionRow) actionRow.classList.remove("show");

            setTimeout(() => {
                titleEl.innerHTML = drinks[currentIndex].title;
                descEl.innerHTML = drinks[currentIndex].desc;
                
                titleEl.classList.add("show");
                descEl.classList.add("show");
                if (actionRow) actionRow.classList.add("show");
            }, 400);

            // Update Cards 3D Position
            cardElements.forEach((card, i) => {
                card.className = "sip-card"; // Reset classes
                let posIndex = (i - currentIndex + drinks.length) % drinks.length;

                if (posIndex === 0) {
                    card.classList.add("pos-0"); // active top card
                } else if (posIndex === 1) {
                    card.classList.add("pos-1"); // second card
                } else if (posIndex === 2) {
                    card.classList.add("pos-2"); // third card
                } else {
                    card.classList.add("pos-hidden"); // any rest hidden behind
                }
            });
        };

        // Event Listeners for Slider Buttons
        if (btnNext) {
            btnNext.addEventListener("click", () => {
                currentIndex = (currentIndex + 1) % drinks.length;
                updateSlider();
            });
        }
        
        if (btnPrev) {
            btnPrev.addEventListener("click", () => {
                currentIndex = (currentIndex - 1 + drinks.length) % drinks.length;
                updateSlider();
            });
        }

        // Initialize Slider
        updateSlider();
    }

// === VENUE VIDEO PLAY LOGIC ===
const venueVideo = document.getElementById('venue-video');
const venueOverlay = document.getElementById('venue-overlay');
const playVenueBtn = document.getElementById('play-venue-video');

if (venueVideo && venueOverlay && playVenueBtn) {
    playVenueBtn.addEventListener('click', () => {
        venueVideo.play();
        venueOverlay.classList.add('hidden');
    });

    // Pause video when clicking the video itself and show overlay again
    venueVideo.addEventListener('click', () => {
        if (!venueVideo.paused) {
            venueVideo.pause();
            venueOverlay.classList.remove('hidden');
        }
    });
}

    // Smooth scroll for nav links (if any are added later)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for scroll animations (e.g., About Us Glass Card)
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.2 // Trigger when 20% of element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animated to keep it visible
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Observe elements
    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // Menu Tab Switching Logic
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuCards = document.querySelectorAll('.menu-item-card');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            menuTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            const selectedCategory = tab.getAttribute('data-category');

            // Hide/Show cards based on category
            menuCards.forEach(card => {
                if (card.getAttribute('data-category') === selectedCategory || selectedCategory === 'all') {
                    card.style.display = 'flex';
                    // Small timeout to allow display:flex to apply before animating opacity/transform if needed
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                }
            });
            
            // Re-trigger scroll reveal for newly visible cards
            setTimeout(() => {
                const visibleCards = document.querySelectorAll('.menu-item-card[style*="display: flex"]');
                visibleCards.forEach(c => c.classList.add('visible'));
            }, 50);
        });
    });

});
