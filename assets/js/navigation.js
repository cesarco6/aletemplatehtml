// ==================== assets/js/navigation.js ====================

(function ($) {
	'use strict';

	// Smooth scrolling for anchor links
	$('a[href*="#"]:not([href="#"])').on('click', function (e) {
		if (location.pathname.replace(/^\//, '') === this.pathname.replace(/^\//, '') &&
			location.hostname === this.hostname) {

			var target = $(this.hash);
			target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');

			if (target.length) {
				e.preventDefault();
				$('html, body').animate({
					scrollTop: target.offset().top - 80
				}, 800);
			}
		}
	});

	// Navbar background on scroll
	$(window).on('scroll', function () {
		if ($(this).scrollTop() > 50) {
			$('.navbar').addClass('scrolled');
		} else {
			$('.navbar').removeClass('scrolled');
		}
	});

	// Mobile menu close on link click
	$('.navbar-nav>li>a').on('click', function () {
		$('.navbar-collapse').collapse('hide');
	});

})(jQuery);
