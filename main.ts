game.splash("Welcome to Mignonne's Pizza shop")
let diameter = game.askForNumber("How big do you want your pizza in inches")
let subtotal = 1 + 0.75
let diameter_price = 0.5 * diameter
subtotal = subtotal + diameter_price
let total = subtotal * 1.13
let round_total = Math.round(total * 100 / 100)
game.splash("Your total is : $" + ("" + round_total) + "For" + diameter + "Inches")
