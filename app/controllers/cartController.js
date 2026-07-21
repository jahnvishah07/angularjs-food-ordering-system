app.controller("cartController", function($scope, foodService) {

    $scope.cart = foodService.getCart();

    $scope.total = function() {
        var sum = 0;
        for (var i = 0; i < $scope.cart.length; i++) {
            sum += $scope.cart[i].price;
        }
        return sum;
    };

    $scope.removeItem = function(index) {
        foodService.removeFromCart(index);
    };

});
