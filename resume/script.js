$(function () {
  // Highlight the current page in the menu
  var page = location.pathname.split('/').pop() || 'index.html';
  $('nav a[href="' + page + '"]').addClass('active');

  // Click a heading to show or hide its list
  $('.toggle').on('click', function () { $(this).next().slideToggle(); });

  // Contact form opens the visitor's email app
  $('#msg').on('submit', function (e) {
    e.preventDefault();
    location.href = 'mailto:shreyashreya7971@gmail.com?subject=' +
      encodeURIComponent('Message from ' + $('#name').val()) +
      '&body=' + encodeURIComponent($('#text').val());
  });
});
