function destination() {
    // We call home() but we use .replace to insert our content before the footer 
    // This ensures the footer stays at the very bottom of the page
    window.fromDestination = true;
    const baseHTML = home();
    
    const destinationContent = `
        <section class="destination-hero">
    <div class="hero-container">
        <h3 style="font-family: Arial, sans-serif; font-size: 28px; letter-spacing: 1px;">Explore the Philippines</h3>
        <p style="font-size: 0.9rem;">
    Select your next destination to uncover the beautiful places of the Philippines.
</p>
    </div>
</section>

<section class="category-section">
    <h2 class="category-title">Hiking Spots</h2>
    <div class="card-row">
        <div class="place-card">
            <img src="pulag.jpg" alt="Mt. Pulag">
            <div class="card-body">
                <h3>Mt. Pulag</h3>
                <p>Experience the famous "Sea of Clouds" in Benguet.</p>
                <button class="view-btn" data-destination="mt-pulag">View Place</button>
                <button class="book-btn" data-destination="mt-pulag">+</button>
            </div>
        </div>
        <div class="place-card">
            <img src="carousel4.jpg" alt="Chocolate Hills">
            <div class="card-body">
                <h3>Chocolate Hills</h3>
                <p>Over 1,200 symmetrical brown hills in Bohol.</p>
                <button class="view-btn" data-destination="chocolate-hills">View Place</button>
                <button class="book-btn" data-destination="chocolate-hills">+</button>
            </div>
        </div>
        <div class="place-card">
            <img src="apo.jpg" alt="Mt. Apo">
            <div class="card-body">
                <h3>Mt. Apo</h3>
                <p>The highest peak in the Philippines, Davao.</p>
                <button class="view-btn" data-destination="mt-apo">View Place</button>
                <button class="book-btn" data-destination="mt-pulag">+</button>
            </div>
        </div>
    </div>
    <div class="row-nav">
        <button class="arrow-btn">←</button>
        <button class="arrow-btn">→</button>
    </div>
</section>

<section class="category-section">
    <h2 class="category-title">Beach Spots</h2>
    <div class="card-row">
        <div class="place-card">
            <img src="beach.jpg" alt="Boracay">
            <div class="card-body">
                <h3>Boracay</h3>
                <p>Famous for its powder-soft white sand.</p>
                <button class="view-btn" data-destination="boracay">View Place</button>
                <button class="book-btn" data-destination="mt-pulag">+</button>
            </div>
        </div>
        <div class="place-card">
            <img src="beach2.jpg" alt="El Nido">
            <div class="card-body">
                <h3>El Nido</h3>
                <p>Limestone cliffs and hidden lagoons.</p>
                <button class="view-btn" data-destination="el-nido">View Place</button>
                <button class="book-btn" data-destination="mt-pulag">+</button>
            </div>
        </div>
        <div class="place-card">
            <img src="beach1.jpg" alt="Siargao">
            <div class="card-body">
                <h3>Siargao</h3>
                <p>The surfing capital with beautiful shorelines.</p>
                <button class="view-btn" data-destination="siargao">View Place</button>
                <button class="book-btn" data-destination="mt-pulag">+</button>
            </div>
        </div>
    </div>
    <div class="row-nav">
        <button class="arrow-btn">←</button>
        <button class="arrow-btn">→</button>
    </div>
</section>

    `;

    // This inserts our new content right before the footer tag
    return baseHTML.replace('<footer>', destinationContent + '<footer>');
}




function initDestinationEffects() {
    initHeroCarousel(); 

    const hero = document.querySelector('.hero-carousel');
    if (hero) {
        setTimeout(() => {
            hero.classList.add('shrunk');
        }, 100);
    }
}

