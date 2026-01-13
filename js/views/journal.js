function journal() {
    const baseHTML = home();
    const destinationContent = `
  <section class="journal-hero">
            <div class="hero-container">
                <h1>Your Journal</h1>
                <p>This is where your list of destination go.</p>
                
                
            </div>
        </section>


    <div class="bot-travel-dashboard">
    <div class="bot-section-header">
        <h2 class="bot-section-title">MY TRIPS</h2>
         <p class="note"><strong>Note:</strong> This section is still in progress.</p>
    </div>

    <div class="bot-tab-control">
        <button class="bot-tab-btn bot-active" onclick="botSwitchTab('upcoming')">Upcoming (4)</button>
        <button class="bot-tab-btn" onclick="botSwitchTab('completed')">Completed (2)</button>
    </div>

    <div id="bot-upcoming-list" class="bot-trip-list">
        <div class="bot-trip-card">
            <div class="bot-card-content">
                <h3 class="bot-trip-name">Siargao Island</h3>
                <p class="bot-trip-desc">Cloud 9 Surfing & Island Hopping</p>
                <div class="bot-trip-footer">
                    <span class="bot-date">📅 Oct 12 - 15, 2026</span>
                    <button class="bot-view-btn">Manage Trip</button>
                </div>
            </div>
        </div>
        <div class="bot-trip-card">
            <div class="bot-card-content">
                <h3 class="bot-trip-name">El Nido, Palawan</h3>
                <p class="bot-trip-desc">Big Lagoon & Secret Beach Tour</p>
                <div class="bot-trip-footer">
                    <span class="bot-date">📅 Nov 05 - 09, 2026</span>
                    <button class="bot-view-btn">Manage Trip</button>
                </div>
            </div>
        </div>
        <div class="bot-trip-card">
            <div class="bot-card-content">
                <h3 class="bot-trip-name">Vigan Heritage Site</h3>
                <p class="bot-trip-desc">Calle Crisologo Spanish Street Walk</p>
                <div class="bot-trip-footer">
                    <span class="bot-date">📅 Dec 20 - 22, 2026</span>
                    <button class="bot-view-btn">Manage Trip</button>
                </div>
            </div>
        </div>
        <div class="bot-trip-card">
            <div class="bot-card-content">
                <h3 class="bot-trip-name">Boracay White Beach</h3>
                <p class="bot-trip-desc">Sunset Sailing & Station 1 Relaxing</p>
                <div class="bot-trip-footer">
                    <span class="bot-date">📅 Jan 15 - 18, 2027</span>
                    <button class="bot-view-btn">Manage Trip</button>
                </div>
            </div>
        </div>
    </div>

    <div id="bot-completed-list" class="bot-trip-list" style="display: none;">
        <div class="bot-trip-card bot-done">
            <div class="bot-card-content">
                <h3 class="bot-trip-name">Mt. Pulag Hike</h3>
                <p class="bot-trip-desc">Sea of Clouds Expedition</p>
                <div class="bot-trip-footer">
                    <span class="bot-date">✅ Finished Aug 2025</span>
                    <button class="bot-view-btn bot-btn-outline">View Memories</button>
                </div>
            </div>
        </div>
        <div class="bot-trip-card bot-done">
            <div class="bot-card-content">
                <h3 class="bot-trip-name">Bohol Chocolate Hills</h3>
                <p class="bot-trip-desc">Countryside Tour & Loboc River</p>
                <div class="bot-trip-footer">
                    <span class="bot-date">✅ Finished June 2025</span>
                    <button class="bot-view-btn bot-btn-outline">View Memories</button>
                </div>
            </div>
        </div>
    </div>
</div>

    `;


    // This inserts our new content right before the footer tag
    return baseHTML.replace('<footer>', destinationContent + '<footer>');

}





    
function initJournal() {
    initHeroCarousel(); 

    const hero = document.querySelector('.hero-carousel');
    
    if (hero) {
        if (window.fromDestination === true) {
            // 1. REMOVE THE ANIMATION: Disable transitions temporarily
            hero.style.transition = 'none'; 
            
            // 2. KEEP REDUCED SIZE: Add the class immediately
            hero.classList.add('shrunk');

            // 3. CLEAN UP: Reset marker and force a "re-flow" so 
            // future animations work normally
            window.fromDestination = false;
            
            // Optional: Put the transition back after a tiny delay 
            // so if you leave the page later, it still looks good
            setTimeout(() => {
                hero.style.transition = ''; 
            }, 50);

            console.log("From destination: Jumped directly to reduced size.");
            
        } else {
            // NORMAL BEHAVIOR: Slide from large to small
            setTimeout(() => {
                hero.classList.add('shrunk');
            }, 100);
        }
    }
}


function botSwitchTab(tabName) {
    const upcoming = document.getElementById('bot-upcoming-list');
    const completed = document.getElementById('bot-completed-list');
    const buttons = document.querySelectorAll('.bot-tab-btn');

    // Remove active class from all buttons
    buttons.forEach(btn => btn.classList.remove('bot-active'));

    if (tabName === 'upcoming') {
        upcoming.style.display = 'flex';
        completed.style.display = 'none';
        buttons[0].classList.add('bot-active');
    } else {
        upcoming.style.display = 'none';
        completed.style.display = 'flex';
        buttons[1].classList.add('bot-active');
    }
}