app.controller("menuController", function($scope, foodService) {

    $scope.items = foodService.getFood();

    $scope.addToCart = function(item) {
        foodService.addCart(item);
        $scope.addedMsg = item.name + " added to cart!";
        setTimeout(function() {
            $scope.$apply(function() {
                $scope.addedMsg = "";
            });
        }, 2000);
    };

});
