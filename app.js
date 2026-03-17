var app = angular.module('taskApp', []);

app.controller('TaskController', function($scope, $http) {
  var API = 'http://localhost:3000/api/tasks';

  // Load all tasks
  $scope.loadTasks = function() {
    $http.get(API).then(function(res) {
      $scope.tasks = res.data;
    });
  };

  // Add new task
  $scope.newTask = {};
  $scope.addTask = function() {
    if (!$scope.newTask.title) return;
    $http.post(API, $scope.newTask).then(function() {
      $scope.newTask = {};
      $scope.loadTasks();
    });
  };

  // Toggle complete
  $scope.toggleComplete = function(task) {
    $http.put(API + '/' + task._id, { completed: !task.completed })
      .then($scope.loadTasks);
  };

  // Delete task
  $scope.deleteTask = function(id) {
    $http.delete(API + '/' + id).then($scope.loadTasks);
  };

  $scope.loadTasks();
});