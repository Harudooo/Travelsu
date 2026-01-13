// js/views/home.js

function home(showHero = true) { // Added 'showHero' parameter
    const user = JSON.parse(localStorage.getItem('currentUser'));

    // This takes the first two characters exactly as they are in the string
    const initial = user ? user.email.substring(0, 2) : '';

    const authLink = user 
    ? `<li>
        <div class="user-profile">
            <div class="user-avatar">${initial}</div>
           
        </div>
       </li>
       <li><a href="javascript:void(0)" onclick="handleLogout()" class="login-btn">Logout</a></li>`
    : `<li><a href="#login" class="login-btn">Login</a></li>`;


    // Only create the hero HTML if showHero is true
    const heroSection = showHero ? `
       <section class="hero-carousel">
        <div class="carousel-wrapper" id="heroWrapper">
            <div class="hero-slide" style="background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('carousel1.jpeg')"></div>
            <div class="hero-slide" style="background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('carousle.jpg')"></div>
            <div class="hero-slide" style="background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('carousel3.jpg')"></div>
            <div class="hero-slide" style="background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('carousel4.jpg')"></div>
        </div>

        <div class="carousel-dots" id="heroDots">
            <span class="dot active" data-index="0"></span>
            <span class="dot" data-index="1"></span>
            <span class="dot" data-index="2"></span>
            <span class="dot" data-index="3"></span>
        </div>

        <div class="hero-content">
            <h1>Your Journey in the Philippines</h1>
            <p>Find your next adventure in the Philippines and capture the beauty of every journey.</p>
        </div>
    </section>
    ` : ''; // Empty string if showHero is false

    return `
    <header class="navbar">
        <div class="logo">Travelsu</div>
        <div class="search-container">
            <input type="text" placeholder="Search destinations...">
            <button type="submit"><i class="fas fa-search"></i></button>
        </div>
        <nav>
            <ul class="nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#destination">Destination</a></li>
                <li><a href="#journal">MyTrips</a></li>
                <li><a href="#about">About</a></li>
                ${authLink}
            </ul>
        </nav>
    </header>
    <main>
       ${heroSection} <div class="page-wrapper">
            <main class="content"></main>
            <footer>
                <p>&copy; 2025 Travelsu | Designed by <a href="mailto:harudo@email.com" class="designer-link"><strong>Harudo</strong></a></p>
            </footer>
        </div>
    </main>
    `;
}

// Change this part:
function initHeroCarousel() {
    const wrapper = document.getElementById('heroWrapper');
    const dots = document.querySelectorAll('.dot');
    
    // Safety check: If the elements aren't on the page yet, stop here
    if (!wrapper || dots.length === 0) return;

    const totalSlides = dots.length;
    let currentIndex = 0;
    let slideInterval;

    function updateCarousel(index) {
        const offset = index * 25;
        wrapper.style.transform = `translateX(-${offset}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        currentIndex = index;
    }

    function nextSlide() {
        let nextIndex = (currentIndex + 1) % totalSlides;
        updateCarousel(nextIndex);
    }

    function startAutoPlay() {
        if (slideInterval) clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateCarousel(index);
            startAutoPlay(); 
        });
    });

    startAutoPlay();
}