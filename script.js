
/* ==========================================
   ARTVISTA - ART GALLERY MANAGEMENT SYSTEM
   ========================================== */


/* 1. INITIAL SAMPLE DATA */

const defaultArtworks = [

    {
        id: 1,
        title: "Whispers of Autumn",
        artist: "Meera Nair",
        category: "Landscape",
        price: 18500,
        status: "Available",
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80",
        description: "Acrylic on canvas depicting serene autumn colors reflecting over a quiet forest lake."
    },

    {
        id: 2,
        title: "Chromatic Symphony",
        artist: "Rohan Verma",
        category: "Abstract",
        price: 24000,
        status: "Available",
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=600&q=80",
        description: "Bold strokes of cobalt blue and burnt orange expressing modern urban energy."
    },

    {
        id: 3,
        title: "The Silent Observer",
        artist: "Ananya Das",
        category: "Portrait",
        price: 32000,
        status: "Sold",
        image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=600&q=80",
        description: "Classical oil portrait capturing deep emotion through subtle light and shadow."
    },

    {
        id: 4,
        title: "Geometric Solitude",
        artist: "Kabir Malhotra",
        category: "Modern",
        price: 14000,
        status: "Available",
        image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=600&q=80",
        description: "Minimalist modern composition exploring balance, symmetry, and pastel tones."
    }

];


/* 2. ADMIN AUTHENTICATION
   Demonstration login only.
*/

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "ArtVista@123";

let isAdmin =
    sessionStorage.getItem("artVistaAdmin") === "true";


function adminLogin() {

    const username = prompt("Enter Admin Username:");

    if (username === null) return;

    const password = prompt("Enter Admin Password:");

    if (password === null) return;

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {

        isAdmin = true;

        sessionStorage.setItem("artVistaAdmin", "true");

        updateAdminUI();

        renderGallery();

        alert("Welcome to ArtVista Admin Panel!");

    } else {

        alert("Invalid username or password!");

    }

}


function adminLogout() {

    isAdmin = false;

    sessionStorage.removeItem("artVistaAdmin");

    updateAdminUI();

    renderGallery();

    document.getElementById("art-modal").style.display = "none";

    alert("Admin logged out successfully!");

}


/* 3. UPDATE ADMIN INTERFACE */

function updateAdminUI() {

    document.getElementById("admin-login-btn").style.display =
        isAdmin ? "inline-block" : "inline-block";

    document.getElementById("admin-login-btn").style.display =
        isAdmin ? "none" : "inline-block";

    document.getElementById("admin-logout-btn").style.display =
        isAdmin ? "inline-block" : "none";

    document.getElementById("add-art-link").style.display =
        isAdmin ? "inline-block" : "none";

    document.getElementById("hero-add-link").style.display =
        isAdmin ? "inline-block" : "none";

    document.getElementById("add-art").style.display =
        isAdmin ? "block" : "none";

}


/* 4. LOAD ARTWORKS FROM LOCAL STORAGE */

let artworks;

try {

    const savedArtworks = localStorage.getItem("galleryArtworks");

    artworks = savedArtworks
        ? JSON.parse(savedArtworks)
        : defaultArtworks.map(art => ({ ...art }));

    if (!Array.isArray(artworks)) {
        artworks = defaultArtworks.map(art => ({ ...art }));
    }

} catch (error) {

    artworks = defaultArtworks.map(art => ({ ...art }));

}


/* 5. DOM ELEMENTS */

const galleryGrid = document.getElementById("gallery-grid");

const artForm = document.getElementById("art-form");

const searchInput = document.getElementById("search-input");

const categoryFilter = document.getElementById("category-filter");

const statusFilter = document.getElementById("status-filter");

const modal = document.getElementById("art-modal");

const closeModalBtn = document.getElementById("close-modal");


/* 6. SAVE DATA TO LOCAL STORAGE */

function saveToStorage() {

    try {

        localStorage.setItem(
            "galleryArtworks",
            JSON.stringify(artworks)
        );

    } catch (error) {

        alert(
            "Browser storage is full. Try using a smaller image or removing some artworks."
        );

        console.error(error);

        return false;

    }

    return true;

}


/* 7. HELPER FUNCTION FOR SAFE TEXT DISPLAY */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


/* 8. RENDER GALLERY CARDS */

function renderGallery() {

    const searchText = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const selectedStatus = statusFilter.value;


    // Search and filter artworks

    const filteredArtworks = artworks.filter(art => {

        const matchesSearch =
            art.title.toLowerCase().includes(searchText) ||
            art.artist.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            art.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "All" ||
            art.status === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;

    });


    galleryGrid.innerHTML = "";


    if (filteredArtworks.length === 0) {

        galleryGrid.innerHTML = `
            <p style="grid-column: 1/-1; text-align:center; color:#777;">
                No artworks found matching your criteria.
            </p>
        `;

    } else {

        filteredArtworks.forEach(art => {

            const card = document.createElement("div");

            card.className = "art-card";


            const title = escapeHTML(art.title);

            const artist = escapeHTML(art.artist);

            const category = escapeHTML(art.category);

            const status = art.status === "Sold" ? "Sold" : "Available";

            const image = escapeHTML(art.image);

            const price = Number(art.price).toLocaleString("en-IN");


            card.innerHTML = `

                <div class="art-img-wrapper"
                     onclick="openModal(${Number(art.id)})">

                    <img src="${image}"
                         alt="${title}"
                         onerror="this.src='https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80'">

                    <span class="badge ${status.toLowerCase()}">
                        ${status}
                    </span>

                </div>


                <div class="art-details">

                    <div>

                        <span class="art-category">
                            ${category}
                        </span>

                        <h3 class="art-title">
                            ${title}
                        </h3>

                        <p class="art-artist">
                            By ${artist}
                        </p>

                    </div>


                    <div>

                        <p class="art-price">
                            ₹${price}
                        </p>


                        <div class="card-actions">

                            <button class="btn btn-outline"
                                    onclick="openModal(${Number(art.id)})">
                                Details
                            </button>


                            ${isAdmin ? `

                                <button class="btn btn-primary"
                                        onclick="toggleStatus(${Number(art.id)})">
                                    ${status === "Available" ? "Mark Sold" : "Restock"}
                                </button>

                                <button class="btn btn-accent"
                                        onclick="editPrice(${Number(art.id)})">
                                    Edit Price
                                </button>

                                <button class="btn btn-danger"
                                        onclick="deleteArtwork(${Number(art.id)})">
                                    Delete
                                </button>

                            ` : ""}

                        </div>

                    </div>

                </div>

            `;


            galleryGrid.appendChild(card);

        });

    }


    updateDashboardStats();

}


/* 9. UPDATE DASHBOARD STATISTICS */

function updateDashboardStats() {

    const total = artworks.length;

    const available = artworks.filter(
        art => art.status === "Available"
    ).length;

    const sold = artworks.filter(
        art => art.status === "Sold"
    ).length;

    const totalValue = artworks.reduce(
        (sum, art) => sum + Number(art.price),
        0
    );


    document.getElementById("total-count").textContent = total;

    document.getElementById("available-count").textContent = available;

    document.getElementById("sold-count").textContent = sold;

    document.getElementById("total-value").textContent =
        "₹" + totalValue.toLocaleString("en-IN");

}


/* 10. IMAGE UPLOAD AND COMPRESSION */

function readImageFile(file) {

    return new Promise((resolve, reject) => {

        if (!file) {

            resolve(
                "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80"
            );

            return;

        }


        if (!file.type.startsWith("image/")) {

            reject("Please select a valid image.");

            return;

        }


        const reader = new FileReader();


        reader.onload = function(event) {

            const img = new Image();

            img.onload = function() {

                const canvas = document.createElement("canvas");

                const maxWidth = 700;

                const scale = Math.min(
                    1,
                    maxWidth / img.width
                );

                canvas.width = Math.round(img.width * scale);

                canvas.height = Math.round(img.height * scale);


                const context = canvas.getContext("2d");

                context.drawImage(
                    img,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );


                // Compress image to reduce browser storage usage

                const compressedImage = canvas.toDataURL(
                    "image/jpeg",
                    0.7
                );

                resolve(compressedImage);

            };


            img.onerror = function() {

                reject("Unable to process the selected image.");

            };


            img.src = event.target.result;

        };


        reader.onerror = function() {

            reject("Unable to read the selected file.");

        };


        reader.readAsDataURL(file);

    });

}


/* 11. ADD NEW ARTWORK */

artForm.addEventListener("submit", async function(e) {

    e.preventDefault();


    if (!isAdmin) {

        alert("Access denied! Only admins can add artworks.");

        return;

    }


    const title = document.getElementById("title").value.trim();

    const artist = document.getElementById("artist").value.trim();

    const category = document.getElementById("category").value;

    const price = Number(document.getElementById("price").value);

    const description =
        document.getElementById("description").value.trim() ||
        "Original artwork added to the gallery catalog.";

    const imageFile =
        document.getElementById("image-file").files[0];


    if (!title || !artist || !Number.isFinite(price) || price < 100) {

        alert("Please enter valid artwork details.");

        return;

    }


    try {

        const imageData = await readImageFile(imageFile);


        const newArt = {

            id: Date.now(),

            title: title,

            artist: artist,

            category: category,

            price: price,

            status: "Available",

            image: imageData,

            description: description

        };


        artworks.unshift(newArt);


        if (!saveToStorage()) {

            artworks.shift();

            return;

        }


        renderGallery();

        artForm.reset();

        alert(`"${title}" has been added to the gallery!`);

    } catch (error) {

        alert(error);

    }

});


/* 12. CHANGE ARTWORK STATUS */

function toggleStatus(id) {

    if (!isAdmin) {

        alert("Access denied! Admin privileges required.");

        return;

    }


    const art = artworks.find(item => item.id === id);

    if (!art) return;


    const oldStatus = art.status;

    art.status =
        art.status === "Available" ? "Sold" : "Available";


    if (!saveToStorage()) {

        art.status = oldStatus;

        return;

    }


    renderGallery();

}


/* 13. EDIT ARTWORK PRICE */

function editPrice(id) {

    if (!isAdmin) {

        alert("Access denied! Admin privileges required.");

        return;

    }


    const art = artworks.find(item => item.id === id);

    if (!art) return;


    const newPrice = prompt(
        "Enter new artwork price:",
        art.price
    );


    if (newPrice === null) return;


    const price = Number(newPrice);


    if (!Number.isFinite(price) || price < 100) {

        alert("Please enter a valid price of at least ₹100.");

        return;

    }


    const oldPrice = art.price;

    art.price = price;


    if (!saveToStorage()) {

        art.price = oldPrice;

        return;

    }


    renderGallery();

    alert("Artwork price updated successfully!");

}


/* 14. DELETE ARTWORK */

function deleteArtwork(id) {

    if (!isAdmin) {

        alert("Access denied! Admin privileges required.");

        return;

    }


    if (!confirm(
        "Are you sure you want to remove this artwork from the gallery?"
    )) {

        return;

    }


    const oldArtworks = artworks;

    artworks = artworks.filter(item => item.id !== id);


    if (!saveToStorage()) {

        artworks = oldArtworks;

        return;

    }


    renderGallery();

    alert("Artwork deleted successfully!");

}


/* 15. VIEW ARTWORK DETAILS */

function openModal(id) {

    const art = artworks.find(item => item.id === id);

    if (!art) return;


    document.getElementById("modal-img").src = art.image;

    document.getElementById("modal-category").textContent =
        art.category;

    document.getElementById("modal-title").textContent =
        art.title;

    document.getElementById("modal-artist").textContent =
        `Artist: ${art.artist} | Status: ${art.status}`;

    document.getElementById("modal-desc").textContent =
        art.description;

    document.getElementById("modal-price").textContent =
        `Price: ₹${Number(art.price).toLocaleString("en-IN")}`;


    // Hide purchase inquiry for sold artworks

    document.getElementById("inquiry-box").style.display =
        art.status === "Sold" ? "none" : "block";


    // Show modal

    modal.style.display = "flex";

}


/* 16. CLOSE MODAL */

closeModalBtn.onclick = function() {

    modal.style.display = "none";

};


window.onclick = function(e) {

    if (e.target === modal) {

        modal.style.display = "none";

    }

};


/* 17. BUYER INQUIRY */

function sendInquiry() {

    const buyerName =
        document.getElementById("buyer-name").value.trim();

    const artTitle =
        document.getElementById("modal-title").textContent;


    if (!buyerName) {

        alert("Please enter your name to send an inquiry.");

        return;

    }


    alert(
        `Thank you, ${buyerName}! Your purchase inquiry for "${artTitle}" has been recorded.`
    );


    document.getElementById("buyer-name").value = "";

    modal.style.display = "none";

}


/* 18. SEARCH AND FILTER EVENT LISTENERS */

searchInput.addEventListener("input", renderGallery);

categoryFilter.addEventListener("change", renderGallery);

statusFilter.addEventListener("change", renderGallery);


/* 19. INITIAL PAGE LOAD */

updateAdminUI();

renderGallery();
