const destinations = [
    {
        name: "Goa",
        country: "India",
        price: 5999,
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600"
    },
    {
        name: "Bali",
        country: "Indonesia",
        price: 15999,
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600"
    },
    {
        name: "Paris",
        country: "France",
        price: 45999,
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600"
    },
    {
        name: "Switzerland",
        country: "Europe",
        price: 55999,
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600"
    },
    {
        name: "Maldives",
        country: "Indian Ocean",
        price: 25999,
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600"
    },
    {
        name: "Dubai",
        country: "UAE",
        price: 29999,
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600"
    }
];

const destinationList =
    document.getElementById("destinationList");

// Create destination cards

destinations.forEach(function(place) {

    const card = document.createElement("div");
    card.className = "destination-card";

    card.innerHTML = `
        <img src="${place.image}" alt="${place.name}">

        <div class="card-content">
            <h3>${place.name}</h3>

            <p>${place.country}</p>

            <h4>Starting from ₹${place.price}</h4>

            <button class="book-place">
                Book Now
            </button>
        </div>
        <div class="destination-container" id="destinationList">
</div>
    `;

    card.querySelector(".book-place")
        .addEventListener("click", function() {

            document.getElementById("destination").value =
                place.name;

            document.getElementById("booking")
                .scrollIntoView({ behavior: "smooth" });
        });

    destinationList.appendChild(card);
});
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const destination = document.getElementById("destination").value;
    const travelDate = document.getElementById("travelDate").value;
    const travellers = document.getElementById("travellers").value;

    const message = document.getElementById("bookingMessage");

    if (destination === "" || travelDate === "" || travellers === "") {
        message.textContent = "Please fill all details!";
        return;
    }

    message.textContent =
        "🎉 Your booking request for " + destination +
        " has been submitted successfully!";

    bookingForm.reset();
});

