/**
 * Calculates the total bill for the cake order
 * Based on fixed prices:
 * Color Cake: 300
 * Brown Cake: 200
 * Milky Cake: 250
 * Black Forest Cake: 350
 */
function calculateBill() {
    // Get quantities from inputs
    const colorQty = parseInt(document.getElementById('color-qty').value) || 0;
    const brownQty = parseInt(document.getElementById('brown-qty').value) || 0;
    const milkyQty = parseInt(document.getElementById('milky-qty').value) || 0;
    const blackForestQty = parseInt(document.getElementById('black-forest-qty').value) || 0;

    // Define prices
    const prices = {
        color: 300,
        brown: 200,
        milky: 250,
        blackForest: 350
    };

    // Calculate total
    const total = (colorQty * prices.color) +
                  (brownQty * prices.brown) +
                  (milkyQty * prices.milky) +
                  (blackForestQty * prices.blackForest);

    // Display the bill section
    const billDisplay = document.getElementById('bill-display');
    const totalPriceElement = document.getElementById('total-price');

    if (total > 0) {
        totalPriceElement.innerText = `Rs.${total}`;
        billDisplay.style.display = 'block';
        
        // Quick animation for the bill appearing
        billDisplay.style.opacity = "0";
        setTimeout(() => {
            billDisplay.style.transition = "opacity 0.5s ease";
            billDisplay.style.opacity = "1";
        }, 10);
    } else {
        alert("Please enter a quantity for at least one cake.");
        billDisplay.style.display = 'none';
    }
}