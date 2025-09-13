

// form repeater
$(document).ready(function () {
  $('.repeater').repeater({
    initEmpty: false,
    show: function () {
      $(this).slideDown();
      generateCV(); // update CV when new item added
    },
    hide: function (deleteElement) {
      $(this).slideUp(200, function () {
        deleteElement();
        generateCV(); // update CV after delete
      });
    },
    isFirstItemUndeletable: true
  });
});