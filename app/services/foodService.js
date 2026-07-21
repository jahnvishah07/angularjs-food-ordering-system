app.service("foodService", function() {

    var foodItems = [
        {
            id: 1,
            name: "Margherita Pizza",
            price: 299,
            category: "Fast Food",
            image: "app/images/pizza.jpg",
            description: "Classic tomato base with mozzarella cheese"
        },
        {
            id: 2,
            name: "Cheese Burger",
            price: 199,
            category: "Fast Food",
            image: "app/images/burger.jpg",
            description: "Juicy beef patty with cheddar cheese"
        },
        {
            id: 3,
            name: "Hot Coffee",
            price: 99,
            category: "Beverages",
            image: "app/images/coffee.jpg",
            description: "Freshly brewed aromatic coffee"
        },
        {
            id: 4,
            name: "Fruit Punch",
            price: 79,
            category: "Beverages",
            image: "app/images/drink.jpg",
            description: "Refreshing mix of tropical fruits"
        },
        {
            id: 5,
            name: "Chocolate Dessert",
            price: 149,
            category: "Desserts",
            image: "app/images/dessert.jpg",
            description: "Rich chocolate mousse with cream"
        },
        {
            id: 6,
            name: "Pepperoni Pizza",
            price: 349,
            category: "Fast Food",
            image: "app/images/pizza.jpg",
            description: "Loaded with pepperoni and extra cheese"
        },
        {
            id: 7,
            name: "Veggie Burger",
            price: 169,
            category: "Fast Food",
            image: "app/images/burger.jpg",
            description: "Crispy veggie patty with fresh veggies"
        },
        {
            id: 8,
            name: "Cold Coffee",
            price: 119,
            category: "Beverages",
            image: "app/images/coffee.jpg",
            description: "Chilled blended coffee with ice cream"
        }
    ];

    var cart = [];

    this.getFood = function() {
        return foodItems;
    };

    this.addCart = function(item) {
        cart.push(item);
    };

    this.getCart = function() {
        return cart;
    };

    this.removeFromCart = function(index) {
        cart.splice(index, 1);
    };

    this.getCartCount = function() {
        return cart.length;
    };

});
