app.config(function($routeProvider) {

    $routeProvider

        .when("/home", {
            templateUrl: "home.html",
            controller: "homeController"
        })

        .when("/menu", {
            templateUrl: "menu.html",
            controller: "menuController"
        })

        .when("/cart", {
            templateUrl: "cart.html",
            controller: "cartController"
        })

        .otherwise({
            redirectTo: "/home"
        });

});
