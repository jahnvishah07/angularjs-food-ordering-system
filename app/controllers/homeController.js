app.controller("homeController", function($scope, foodService) {

    $scope.message = "Welcome to FoodHub!";
    $scope.subMessage = "Order your favourite food online — fresh, fast and delicious.";

    $scope.popular = foodService.getFood().slice(0, 4);

});
