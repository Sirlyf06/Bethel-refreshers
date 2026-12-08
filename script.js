document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    // =========================================
    // 1. MOBILE NAVIGATION
    // =========================================

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("show");

            menuToggle.setAttribute(
                "aria-expanded",
                navbar.classList.contains("show")
            );
        });
    }

    // =========================================
    // 2. COMPLETE RESTAURANT FOOD MENU
    // =========================================

    const foodMenu = {
        "Snacks": [
            { name: "2 Beef Sausages", price: 100 },
            { name: "2 Beef Samosas", price: 100 },
            { name: "2 Scrambled Eggs", price: 120 },
            { name: "Spanish Omelette", price: 150 },
            { name: "Plain Omelette", price: 120 },
            { name: "Mandazi (3)", price: 50 },
            { name: "Egg Sandwich", price: 200 },
            { name: "Fried Eggs (2)", price: 100 },
            { name: "Plain Toast", price: 50 },
            { name: "Pancakes (2)", price: 100 },
            { name: "Sweet Potatoes", price: 100 },
            { name: "Arrow Roots", price: 100 },
            { name: "French Toast", price: 100 },
            { name: "Cup Cake", price: 50 }
        ],

        "Accompaniments": [
            { name: "Plain Chips", price: 150 },
            { name: "Maru Bhajia", price: 200 },
            { name: "Poussin / Chips Masala", price: 200 },
            { name: "Ugali Plain", price: 100 },
            { name: "Rice Plain", price: 100 },
            { name: "Chapati", price: 50 },
            { name: "Smocha", price: 130 },
            { name: "Mashed Matoke", price: 100 }
        ],

        "Main Dishes": [
            { name: "Beef with Accompaniment", price: 450 },
            { name: "1/4 Chicken with Accompaniment", price: 850 },
            { name: "Chicken Kienyeji", price: 1000 },
            { name: "Drumsticks", price: 550 },
            { name: "Pilau Plain", price: 500 },
            { name: "Pilau Beef", price: 750 },
            { name: "Fillet Rice", price: 1000 },
            { name: "Tilapia Fish Dry/Wet", price: 600 },
            { name: "Tilapia Plain", price: 500 },
            { name: "Chips / Tartar Sauce", price: 350 },
            { name: "Githeri", price: 250 },
            { name: "Matoke Fried", price: 250 },
            { name: "Matoke Katogo", price: 300 },
            { name: "Ugandan Rolex", price: 300 },
            { name: "Plantain Plain", price: 500 },
            { name: "Yellow Beans / Ndengu Plain", price: 200 },
            { name: "Fried Omema", price: 300 },
            { name: "Beef Wet Fry", price: 550 }
        ],

        "Pizza": [
            { name: "Margherita Medium", price: 700 },
            { name: "Margherita Big", price: 800 },
            { name: "Pepperoni Medium", price: 950 },
            { name: "Pepperoni Big", price: 1050 },
            { name: "Chicken Medium", price: 800 },
            { name: "Chicken Big", price: 900 },
            { name: "Hawaii Medium", price: 950 },
            { name: "Hawaii Big", price: 1050 },
            { name: "Vegetable Medium", price: 850 },
            { name: "Vegetable Big", price: 900 },
            { name: "Family Pizza", price: 1800 }
        ],

        "Pasta": [
            { name: "Spaghetti Bolognese", price: 900 },
            { name: "Spaghetti Minced Meat", price: 600 },
            { name: "Carbonara Mushroom", price: 1200 },
            { name: "Alfredo Chicken Cream", price: 1300 },
            { name: "Vegetable Spaghetti", price: 800 }
        ],

        "Hot Beverages": [
            { name: "African Tea", price: 100 },
            { name: "Black Coffee", price: 100 },
            { name: "White Coffee", price: 120 },
            { name: "White Chocolate", price: 120 },
            { name: "Black Chocolate", price: 100 },
            { name: "Milk Plain", price: 150 },
            { name: "Masala Tea", price: 120 },
            { name: "Sour Porridge", price: 150 },
            { name: "Dawa", price: 200 },
            { name: "Lemon Grass Tea", price: 150 },
            { name: "Hot Water", price: 50 }
        ],

        "Cold Beverages": [
            { name: "Mala", price: 150 },
            { name: "Milk Shake", price: 300 },
            { name: "Mango Juice", price: 250 },
            { name: "Passion Juice", price: 250 },
            { name: "Ukwaju Juice", price: 250 },
            { name: "Cocktail Juice", price: 250 },
            { name: "Smoothie", price: 350 },
            { name: "Mineral Water 500ml", price: 100 },
            { name: "Mineral Water 1L", price: 200 }
        ]
    };

    // =========================================
    // 3. GET RESERVATION AND ORDER ELEMENTS
    // =========================================

    const bookingForm = document.getElementById("bookingForm");
    const requestType = document.getElementById("requestType");

    const reservationDetails =
        document.getElementById("reservationDetails");

    const foodOrderSection =
        document.getElementById("foodOrderSection");

    const foodCategory =
        document.getElementById("foodCategory");

    const foodItem =
        document.getElementById("foodItem");

    const foodControls =
        document.getElementById("foodControls");

    const selectedFoodPrice =
        document.getElementById("selectedFoodPrice");

    const foodQuantity =
        document.getElementById("foodQuantity");

    const addFoodButton =
        document.getElementById("addFoodButton");

    const orderList =
        document.getElementById("orderList");

    const orderTotal =
        document.getElementById("orderTotal");

    const paymentMethod =
        document.getElementById("paymentMethod");

    const mpesaDetails =
        document.getElementById("mpesaDetails");

    // =========================================
    // 4. SHOW AND HIDE REQUEST SECTIONS
    // =========================================

    function updateRequestSections() {

        if (!requestType) return;

        const choice = requestType.value;

        if (reservationDetails) {
            reservationDetails.hidden =
                choice !== "Table Reservation" &&
                choice !== "Both";
        }

        if (foodOrderSection) {
            foodOrderSection.hidden =
                choice !== "Food Order" &&
                choice !== "Both";
        }

        if (paymentMethod) {
            paymentMethod.required =
                choice === "Food Order" ||
                choice === "Both";
        }
    }

    if (requestType) {
        requestType.addEventListener(
            "change",
            updateRequestSections
        );

        updateRequestSections();
    }

    // =========================================
    // 5. LOAD FOOD ITEMS BY CATEGORY
    // =========================================

    function loadFoodItems() {

        if (!foodCategory || !foodItem) return;

        const category = foodCategory.value;

        foodItem.innerHTML = "";

        const defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = "Select a food item";

        foodItem.appendChild(defaultOption);

        if (foodControls) {
            foodControls.hidden = true;
        }

        if (selectedFoodPrice) {
            selectedFoodPrice.textContent = "";
        }

        const items = foodMenu[category];

        if (!items) {
            foodItem.disabled = true;
            return;
        }

        items.forEach(function (food, index) {

            const option = document.createElement("option");

            option.value = String(index);

            option.textContent =
                food.name + " - KSh " + food.price;

            foodItem.appendChild(option);
        });

        foodItem.disabled = false;
    }

    if (foodCategory) {
        foodCategory.addEventListener(
            "change",
            loadFoodItems
        );
    }

    // =========================================
    // 6. SHOW SELECTED FOOD PRICE AND QUANTITY
    // =========================================

    function showSelectedFood() {

        if (!foodCategory || !foodItem) return;

        const category = foodCategory.value;
        const index = foodItem.value;

        const items = foodMenu[category];

        if (
            !items ||
            index === "" ||
            !items[Number(index)]
        ) {
            if (foodControls) {
                foodControls.hidden = true;
            }
            return;
        }

        const food = items[Number(index)];

        if (selectedFoodPrice) {
            selectedFoodPrice.textContent =
                food.name + " - KSh " + food.price;
        }

        if (foodControls) {
            foodControls.hidden = false;
        }

        if (foodQuantity) {
            foodQuantity.value = 1;
        }
    }

    if (foodItem) {
        foodItem.addEventListener(
            "change",
            showSelectedFood
        );
    }

    // =========================================
    // 7. ADD FOOD TO ORDER
    // =========================================

    let orderedFoods = [];

    function calculateTotal() {

        return orderedFoods.reduce(function (total, food) {
            return total + food.price * food.quantity;
        }, 0);
    }

    function displayOrder() {

        if (!orderList || !orderTotal) return;

        orderList.innerHTML = "";

        if (orderedFoods.length === 0) {
            orderList.textContent =
                "No food items added yet.";
        }

        orderedFoods.forEach(function (food, index) {

            const item = document.createElement("div");
            item.className = "order-item";

            const details = document.createElement("span");

            details.textContent =
                food.name +
                " × " + food.quantity +
                " = KSh " +
                (food.price * food.quantity);

            const removeButton = document.createElement("button");

            removeButton.type = "button";
            removeButton.textContent = "Remove";
            removeButton.className = "remove-item";

            removeButton.addEventListener(
                "click",
                function () {
                    orderedFoods.splice(index, 1);
                    displayOrder();
                }
            );

            item.appendChild(details);
            item.appendChild(removeButton);

            orderList.appendChild(item);
        });

        orderTotal.textContent = calculateTotal();
    }

    if (addFoodButton) {

        addFoodButton.addEventListener(
            "click",
            function () {

                const category = foodCategory.value;
                const index = foodItem.value;
                const quantity = Number(foodQuantity.value);

                const items = foodMenu[category];

                if (
                    !items ||
                    index === "" ||
                    !items[Number(index)]
                ) {
                    alert("Please select a food item.");
                    return;
                }

                if (
                    !Number.isInteger(quantity) ||
                    quantity < 1
                ) {
                    alert("Please enter a valid quantity.");
                    return;
                }

                const food = items[Number(index)];

                orderedFoods.push({
                    name: food.name,
                    price: food.price,
                    quantity: quantity
                });

                displayOrder();

                foodQuantity.value = 1;

                alert("Food successfully added to your order.");
            }
        );
    }

    // =========================================
    // 8. M-PESA PAYMENT DETAILS
    // =========================================

    function updatePaymentDetails() {

        if (!paymentMethod || !mpesaDetails) return;

        mpesaDetails.hidden =
            paymentMethod.value !== "M-Pesa Pay bill";
    }

    if (paymentMethod) {

        paymentMethod.addEventListener(
            "change",
            updatePaymentDetails
        );

        updatePaymentDetails();
    }

    // =========================================
    // 9. SUBMIT RESERVATION OR FOOD ORDER
    // =========================================

    if (bookingForm) {

        bookingForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const customerName =
                    document.getElementById("customerName").value.trim();

                const customerPhone =
                    document.getElementById("customerPhone").value.trim();

                const choice = requestType.value;

                if (
                    !customerName ||
                    !customerPhone ||
                    !choice
                ) {
                    alert("Please complete customer information.");
                    return;
                }

                const needsFood =
                    choice === "Food Order" ||
                    choice === "Both";

                const needsReservation =
                    choice === "Table Reservation" ||
                    choice === "Both";

                if (
                    needsFood &&
                    orderedFoods.length === 0
                ) {
                    alert("Please add food to your order.");
                    return;
                }

                let message =
                    "BETHEL REFRESHERS REQUEST\n\n" +
                    "Customer: " + customerName + "\n" +
                    "Phone: " + customerPhone + "\n" +
                    "Request: " + choice + "\n";

                if (needsReservation) {

                    const date =
                        document.getElementById("bookingDate").value;

                    const time =
                        document.getElementById("bookingTime").value;

                    const guests =
                        document.getElementById("guests").value;

                    const specialRequest =
                        document.getElementById("specialRequest").value;

                    if (!date || !time || !guests) {
                        alert("Complete your table reservation details.");
                        return;
                    }

                    message +=
                        "\nRESERVATION DETAILS\n" +
                        "Date: " + date + "\n" +
                        "Time: " + time + "\n" +
                        "Guests: " + guests + "\n" +
                        "Special Request: " + specialRequest + "\n";
                }

                if (needsFood) {

                    if (!paymentMethod.value) {
                        alert("Please select a payment method.");
                        return;
                    }

                    message += "\nFOOD ORDER\n";

                    orderedFoods.forEach(function (food) {

                        message +=
                            food.name +
                            " × " + food.quantity +
                            " = KSh " +
                            (food.price * food.quantity) +
                            "\n";
                    });

                    message +=
                        "\nTotal: KSh " + calculateTotal() +
                        "\nPayment Method: " +
                        paymentMethod.value + "\n";

                    if (paymentMethod.value === "M-Pesa Pay bill") {

                        const paymentCode =
                            document.getElementById("paymentCode").value;

                        message +=
                            "Paybill: 400200\n" +
                            "Account: 20875969\n" +
                            "Account Name: BETHEL REFRESHERS\n" +
                            "Transaction Code: " + paymentCode + "\n";
                    }
                }

                console.log(message);

                alert(
                    "Your request has been prepared. " +
                    "WhatsApp submission needs the restaurant number."
                );
            }
        );
    }

    // =========================================
    // 10. CONTACT FORM
    // =========================================

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const fields = [
                    "contactName",
                    "contactEmail",
                    "contactPhone",
                    "contactMessage"
                ];

                const valid = fields.every(function (id) {
                    const field = document.getElementById(id);
                    return field && field.value.trim() !== "";
                });

                if (!valid) {
                    alert("Please complete all contact form fields.");
                    return;
                }

                alert(
                    "Thank you for contacting Bethel Refreshers."
                );

                contactForm.reset();
            }
        );
    }

    // =========================================
    // 11. BACK TO BOTTOM BUTTON
    // =========================================

    const scrollBottomBtn =
        document.getElementById("scrollBottomBtn");

    if (scrollBottomBtn) {

        scrollBottomBtn.addEventListener(
            "click",
            function () {

                window.scrollTo({
                    top: document.documentElement.scrollHeight,
                    behavior: "smooth"
                });
            }
        );
    }

    // =========================================
    // 12. BACK TO HOME BUTTON
    // =========================================

    const homeButtons =
        document.querySelectorAll(".scroll-buttons a");

    homeButtons.forEach(function (button) {
        button.href = "index.html";
    });

});