// ============================================
// DON - WORDS THAT INSPIRE YOUR LIFE
// COMPLETE JAVASCRIPT
// ============================================

const quotes = [

    // MOTIVATION
    {text:"Believe in yourself. Every great journey begins with a single step.",category:"Motivation"},
    {text:"Your dreams are valid. Never stop chasing them.",category:"Motivation"},
    {text:"Work hard in silence. Let success make the noise.",category:"Motivation"},
    {text:"You are stronger than your excuses.",category:"Motivation"},
    {text:"Every day is another chance to become better.",category:"Motivation"},

    // LOVE
    {text:"Real love brings peace, not constant confusion.",category:"Love"},
    {text:"True love is shown through actions, not promises.",category:"Love"},
    {text:"The right person will never make you question your worth.",category:"Love"},

    // UNLOVE
    {text:"I stopped loving the idea of someone and started seeing who they really were.",category:"Unlove"},
    {text:"Sometimes the best love story is the one you end.",category:"Unlove"},
    {text:"I can miss you and still know I am better without you.",category:"Unlove"},

    // UNCHASE
    {text:"I don't chase attention. I attract what matches my energy.",category:"Unchase"},
    {text:"If I have to beg for your presence, your absence is welcome.",category:"Unchase"},
    {text:"I stopped chasing people and started chasing purpose.",category:"Unchase"},

    // UNGIRL
    {text:"Never lose your identity trying to become somebody's perfect girl.",category:"Ungirl"},
    {text:"A woman with standards is not difficult. She knows her worth.",category:"Ungirl"},
    {text:"Be your own priority, not somebody's temporary option.",category:"Ungirl"},

    // WISDOM
    {text:"Silence is sometimes the most powerful answer.",category:"Wisdom"},
    {text:"Not everything deserves your reaction.",category:"Wisdom"},
    {text:"Knowledge speaks, but wisdom listens.",category:"Wisdom"},

    // LIFE
    {text:"Life is too short to live for other people's approval.",category:"Life"},
    {text:"Sometimes losing something is how you find yourself.",category:"Life"},
    {text:"Your journey is yours. Stop comparing it with others.",category:"Life"},

    // SAVAGE
    {text:"I don't compete for a place in anyone's life. My peace is worth more.",category:"Savage"},
    {text:"I know my worth. Discounts are not available.",category:"Savage"},
    {text:"You lost access, not because I changed, but because I learned.",category:"Savage"},
    {text:"Fake nails, fake hair, fake eyebrows, fake everything. But you want a real man?",category:"Savage"},
    {text:"I don't chase. I attract what belongs in my life.",category:"Savage"},

    // NONCHALANT
    {text:"I saw it. I understood it. I moved on.",category:"Nonchalant"},
    {text:"I watched it happen without making it a scene. My calm is intentional.",category:"Nonchalant"},
    {text:"No explanation, no argument, just distance.",category:"Nonchalant"},
    {text:"Not everything needs a response.",category:"Nonchalant"},

    // MONEY
    {text:"Make money your employee, not your master.",category:"Money"},
    {text:"Build wealth quietly. Let your lifestyle speak.",category:"Money"},
    {text:"Your future needs financial discipline, not just dreams.",category:"Money"},

    // MONEY MINDSET
    {text:"Think long term. Wealth is built one decision at a time.",category:"Money Mindset"},
    {text:"Stop spending to impress people who don't pay your bills.",category:"Money Mindset"},
    {text:"Invest in skills before you invest in appearances.",category:"Money Mindset"},

    // SUCCESS
    {text:"Success begins when excuses end.",category:"Success"},
    {text:"Stay focused. Your future is watching.",category:"Success"},
    {text:"Small progress is still progress.",category:"Success"},

    // PRAYER
    {text:"God, guide my steps and protect my heart.",category:"Prayer"},
    {text:"May my prayers become my testimony.",category:"Prayer"},
    {text:"Lord, give me strength when life gets difficult.",category:"Prayer"},

    // FAITH
    {text:"Faith makes you strong when everything feels uncertain.",category:"Faith"},
    {text:"Trust God even when the road is unclear.",category:"Faith"},
    {text:"Keep praying, keep believing, keep going.",category:"Faith"},

    // SELF-RESPECT
    {text:"Never lose yourself trying to keep someone else.",category:"Self-Respect"},
    {text:"Respect yourself enough to walk away from disrespect.",category:"Self-Respect"},
    {text:"Your boundaries teach people how to treat you.",category:"Self-Respect"},

    // SELF-LOVE
    {text:"Become the person you always needed.",category:"Self-Love"},
    {text:"You deserve the same love you give to others.",category:"Self-Love"},
    {text:"Choosing yourself is not selfish.",category:"Self-Love"},

    // HEALING
    {text:"Healing means choosing yourself even on difficult days.",category:"Healing"},
    {text:"Your past explains you, but it does not define you.",category:"Healing"},
    {text:"Give yourself permission to start again.",category:"Healing"},

    // HEARTBREAK
    {text:"A broken heart can still build a beautiful life.",category:"Heartbreak"},
    {text:"Sometimes goodbye is the beginning of peace.",category:"Heartbreak"},

    // TRUST
    {text:"Trust takes years to build and seconds to break.",category:"Trust"},
    {text:"Believe actions more than beautiful promises.",category:"Trust"},

    // LOYALTY
    {text:"Loyalty is a choice, not just a word.",category:"Loyalty"},
    {text:"Stay loyal to people who stay real with you.",category:"Loyalty"},

    // SILENT MOVES
    {text:"Move in silence. Let your results introduce you.",category:"Silent Moves"},
    {text:"Not every plan needs an audience.",category:"Silent Moves"},
    {text:"Private progress is still progress.",category:"Silent Moves"},

    // UNBOTHERED
    {text:"I protect my peace more than I protect my image.",category:"Unbothered"},
    {text:"Your opinion does not determine my value.",category:"Unbothered"},
    {text:"I am not available for unnecessary drama.",category:"Unbothered"},

    // NO ATTACHMENT
    {text:"Love deeply, but never forget yourself.",category:"No Attachment"},
    {text:"Attachment should never cost you your peace.",category:"No Attachment"},
    {text:"Enjoy people without making them your entire world.",category:"No Attachment"},

    // BOSS MINDSET
    {text:"Be focused enough to build what you once prayed for.",category:"Boss Mindset"},
    {text:"A boss creates opportunities instead of waiting for them.",category:"Boss Mindset"},
    {text:"Your discipline must be stronger than your mood.",category:"Boss Mindset"},

    // RICH MINDSET
    {text:"Think beyond what you can buy today.",category:"Rich Mindset"},
    {text:"Build assets, develop skills and protect your future.",category:"Rich Mindset"},

    // FAKE PEOPLE
    {text:"Time reveals what beautiful words try to hide.",category:"Fake People"},
    {text:"Not everyone smiling with you is happy for you.",category:"Fake People"},
    {text:"Trust actions more than sweet promises.",category:"Fake People"},

    // NEVER BEG
    {text:"Never beg for respect, love or basic attention.",category:"Never Beg"},
    {text:"Your dignity is more valuable than temporary attention.",category:"Never Beg"},

    // GOD'S TIMING
    {text:"God's timing is worth trusting, even when waiting feels difficult.",category:"God's Timing"},
    {text:"Keep praying while you keep working.",category:"God's Timing"},

    // QUIET LUXURY
    {text:"Real luxury is peace, freedom and financial security.",category:"Quiet Luxury"},
    {text:"Elegance is not always loud.",category:"Quiet Luxury"},

    // DISCIPLINE
    {text:"Discipline is doing what needs to be done even when you don't feel like it.",category:"Discipline"},
    {text:"Your habits are building your future.",category:"Discipline"},

    // AMBITION
    {text:"Let your ambition be louder than your fear.",category:"Ambition"},
    {text:"Dreams need action, not just imagination.",category:"Ambition"},

    // CONFIDENCE
    {text:"Walk into every room knowing your value.",category:"Confidence"},
    {text:"Confidence is quiet. Insecurity is loud.",category:"Confidence"},

    // FAKE LOVE
    {text:"Attention is not always affection.",category:"Fake Love"},
    {text:"Some people love what you do for them, not who you are.",category:"Fake Love"},

    // RED FLAGS
    {text:"Never ignore repeated disrespect because of occasional affection.",category:"Red Flags"},
    {text:"Confusion is not the foundation of a healthy relationship.",category:"Red Flags"},

    // BOUNDARIES
    {text:"You can say no without explaining your entire life.",category:"Boundaries"},
    {text:"Protecting your peace is a valid reason to walk away.",category:"Boundaries"},

    // INDEPENDENT
    {text:"Learn to stand alone without feeling incomplete.",category:"Independent"},
    {text:"Your happiness should not depend on somebody else's attention.",category:"Independent"},

    // HUSTLE
    {text:"Stay hungry for growth, not hungry for attention.",category:"Hustle"},
    {text:"Work for the life you keep imagining.",category:"Hustle"},

    // FOCUS
    {text:"Focus on your goals, not everybody's opinions.",category:"Focus"},
    {text:"Energy spent on distractions is energy taken from your dreams.",category:"Focus"},

    // PEACE
    {text:"Peace is expensive. Stop giving it away for free.",category:"Peace"},
    {text:"Choose peace even when your ego wants a fight.",category:"Peace"},

    // MOVING ON
    {text:"Moving on is not forgetting. It is choosing to live again.",category:"Moving On"},
    {text:"Some chapters must end for better stories to begin.",category:"Moving On"},

    // STANDARDS
    {text:"High standards protect the future you are building.",category:"Standards"},
    {text:"Never lower your standards just to avoid being alone.",category:"Standards"},

    // NO VALIDATION
    {text:"You don't need applause to know you are doing well.",category:"No Validation"},
    {text:"Stop asking the world to approve your existence.",category:"No Validation"},

    // DARK TRUTH
    {text:"Not everyone who knows your story deserves your trust.",category:"Dark Truth"},
    {text:"Sometimes people show you exactly who they are. Believe them.",category:"Dark Truth"}

];

// ============================================
// CATEGORY LIST
// ============================================

const categories = [
    "All",
    ...new Set(quotes.map(q => q.category))
];

// ============================================
// WEBSITE STATE
// ============================================

let currentCategory = "All";
let currentQuote = null;
let favorites = [];

try {
    favorites = JSON.parse(
        localStorage.getItem("DON_Favorites") || "[]"
    );

    if (!Array.isArray(favorites)) favorites = [];
} catch (error) {
    favorites = [];
}

// ============================================
// SAVE FAVORITES
// ============================================

function saveFavoritesToStorage() {
    try {
        localStorage.setItem(
            "DON_Favorites",
            JSON.stringify(favorites)
        );
    } catch (error) {
        alert("Unable to save favorites in this browser.");
    }
}

// ============================================
// DISPLAY RANDOM QUOTE
// ============================================

function newQuote() {
    let available = quotes.filter(q =>
        currentCategory === "All" ||
        q.category === currentCategory
    );

    if (available.length === 0) return;

    if (available.length > 1 && currentQuote) {
        const alternatives = available.filter(
            q => q.text !== currentQuote.text
        );

        available = alternatives.length ? alternatives : available;
    }

    currentQuote = available[
        Math.floor(Math.random() * available.length)
    ];

    document.getElementById("quoteText").textContent =
        '"' + currentQuote.text + '"';

    document.getElementById("quoteCategory").textContent =
        currentQuote.category.toUpperCase();

    updateFavoriteButton();
}

// ============================================
// COPY TEXT
// ============================================

async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text + " — DON");
        alert("Quote copied successfully!");
    } catch (error) {
        alert("Copy failed. Try using a secure browser connection.");
    }
}

function copyQuote() {
    if (!currentQuote) return;
    copyText(currentQuote.text);
}

// ============================================
// FAVORITE BUTTON
// ============================================

function saveFavorite() {
    if (!currentQuote) return;

    const exists = favorites.some(
        q => q.text === currentQuote.text
    );

    if (exists) {
        favorites = favorites.filter(
            q => q.text !== currentQuote.text
        );
        alert("Removed from favorites.");
    } else {
        favorites.push(currentQuote);
        alert("Added to favorites!");
    }

    saveFavoritesToStorage();
    displayFavorites();
    updateFavoriteButton();
}

function updateFavoriteButton() {
    const button = document.getElementById("favoriteBtn");

    if (!button || !currentQuote) return;

    const exists = favorites.some(
        q => q.text === currentQuote.text
    );

    button.textContent = exists ? "♥ Saved" : "♥ Save";
}

// ============================================
// DISPLAY CATEGORIES
// ============================================

function displayCategories() {
    const container = document.getElementById("categoryButtons");

    if (!container) return;

    container.innerHTML = "";

    categories.forEach(category => {
        const button = document.createElement("button");

        button.textContent = category;

        if (category === currentCategory) {
            button.classList.add("active");
        }

        button.onclick = () => {
            currentCategory = category;

            displayCategories();
            displayQuotes();

            const title = document.getElementById("collectionTitle");

            if (title) {
                title.textContent =
                    category === "All"
                        ? "All Quotes"
                        : category + " Quotes";
            }

            newQuote();
        };

        container.appendChild(button);
    });
}

// ============================================
// CREATE QUOTE CARD
// ============================================

function createQuoteCard(quote) {
    const card = document.createElement("article");
    card.className = "quote-card";

    const text = document.createElement("p");
    text.textContent = '"' + quote.text + '"';

    const category = document.createElement("span");
    category.className = "card-category";
    category.textContent = quote.category.toUpperCase();

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const copyButton = document.createElement("button");
    copyButton.textContent = "Copy";
    copyButton.className = "secondary";
    copyButton.onclick = () => copyText(quote.text);

    const favoriteButton = document.createElement("button");
    const saved = favorites.some(q => q.text === quote.text);

    favoriteButton.textContent = saved ? "♥ Saved" : "♥ Favorite";
    favoriteButton.className = "secondary";

    favoriteButton.onclick = () => {
        const exists = favorites.some(
            q => q.text === quote.text
        );

        if (exists) {
            favorites = favorites.filter(
                q => q.text !== quote.text
            );
        } else {
            favorites.push(quote);
        }

        saveFavoritesToStorage();
        displayFavorites();
        displayQuotes();
        updateFavoriteButton();
    };

    actions.append(copyButton, favoriteButton);
    card.append(text, category, actions);

    return card;
}

// ============================================
// DISPLAY ALL QUOTES
// ============================================

function displayQuotes() {
    const container = document.getElementById("quotesList");

    if (!container) return;

    container.innerHTML = "";

    const searchInput = document.getElementById("searchInput");
    const search = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const results = quotes.filter(q => {
        const matchesCategory =
            currentCategory === "All" ||
            q.category === currentCategory;

        const matchesSearch =
            q.text.toLowerCase().includes(search) ||
            q.category.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;
    });

    const count = document.getElementById("quoteCount");

    if (count) {
        count.textContent = results.length + " quotes found";
    }

    if (results.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-message";
        empty.textContent = "No quotes found. Try another search.";
        container.appendChild(empty);
        return;
    }

    results.forEach(quote => {
        container.appendChild(createQuoteCard(quote));
    });
}

// ============================================
// SEARCH
// ============================================

function searchQuotes() {
    displayQuotes();
}

// ============================================
// DISPLAY FAVORITES
// ============================================

function displayFavorites() {
    const container = document.getElementById("favoritesList");

    if (!container) return;

    container.innerHTML = "";

    if (favorites.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-message";
        empty.textContent =
            "You haven't saved any favorite quotes yet ♥";

        container.appendChild(empty);
        return;
    }

    favorites.forEach(quote => {
        container.appendChild(createQuoteCard(quote));
    });
}

// ============================================
// CONNECT BUTTONS
// ============================================

const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyQuoteBtn = document.getElementById("copyQuoteBtn");
const favoriteBtn = document.getElementById("favoriteBtn");
const searchInput = document.getElementById("searchInput");

if (newQuoteBtn) {
    newQuoteBtn.addEventListener("click", newQuote);
}

if (copyQuoteBtn) {
    copyQuoteBtn.addEventListener("click", copyQuote);
}

if (favoriteBtn) {
    favoriteBtn.addEventListener("click", saveFavorite);
}

if (searchInput) {
    searchInput.addEventListener("input", searchQuotes);
}

// ============================================
// START WEBSITE
// ============================================

displayCategories();
displayQuotes();
displayFavorites();
newQuote();

console.log("DON WEBSITE STARTED SUCCESSFULLY!");
console.log("Total quotes:", quotes.length);
console.log("Total categories:", categories.length);