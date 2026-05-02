// Custom Scripts for Label Template //

jQuery(function ($) {
	"use strict";

	// get the value of the bottom of the #main element by adding the offset of that element plus its height, set it as a variable
	var mainbottom = $('#main').offset().top;

	// on scroll,
	$(window).on('scroll', function () {

		// we round here to reduce a little workload
		stop = Math.round($(window).scrollTop());
		if (stop > mainbottom) {
			$('.navbar').addClass('past-main');
			$('.navbar').addClass('effect-main')
		} else {
			$('.navbar').removeClass('past-main');
		}

	});


	// Collapse navbar on click

	$(document).on('click.nav', '.navbar-collapse.in', function (e) {
		if ($(e.target).is('a')) {
			$(this).removeClass('in').addClass('collapse');
		}
	});


	/*-----------------------------------
	----------- Scroll To Top -----------
	------------------------------------*/

	$(window).on('scroll', function () {
		if ($(this).scrollTop() > 1000) {
			$('#back-top').fadeIn();
		} else {
			$('#back-top').fadeOut();
		}
	});
	// scroll body to 0px on click
	$('#back-top').on('click', function () {
		$('#back-top').tooltip('hide');
		$('body,html').animate({
			scrollTop: 0
		}, 1500);
		return false;
	});


	/*-------- Owl Carousel ---------- */

	$(".reviews").owlCarousel({
		slideSpeed: 900,
		items: 1,
		singleItem: true,
		//				nav: true,
		autoplay: true,
		autoplayTimeout: 6000,
		autoplayHoverPause: true,
		pagination: false,
		loop: true
	});


	/* ------ Clients Section Owl Carousel ----- */

	$(".customers").owlCarousel({
		slideSpeed: 1000,
		autoplaySpeed: 700,
		singleItem: false,
		autoplay: true,
		responsiveClass: true,
		loop: true,
		scrollPerPage: true,
		slideBy: 1,
		responsive: {
			0: {
				items: 1,
				slideBy: 2
			},
			320: {
				items: 2,
				slideBy: 2,
				slideSpeed: 700
			},
			600: {
				items: 3,
			},
			1000: {
				items: 6,
				slideSpeed: 1,
				// singleItem: true,
				// autoplay: true,
				responsiveClass: true,
				loop: true,
				scrollPerPage: true,
				slideBy: 2,
			}
		}
	});
	$(".clients").owlCarousel({
		slideSpeed: 1000,
		autoplaySpeed: 700,
		singleItem: false,
		autoplay: true,
		responsiveClass: true,
		loop: true,
		scrollPerPage: true,
		slideBy: 1,
		responsive: {
			0: {
				items: 1,
				slideBy: 2
			},
			320: {
				items: 2,
				slideBy: 2,
				slideSpeed: 700
			},
			600: {
				items: 3,
			},
			1000: {
				items: 4,
				slideSpeed: 1,
				// singleItem: true,
				autoplay: false,
				responsiveClass: true,
				loop: true,
				scrollPerPage: true,
				slideBy: 2,
			}
		}
	});



	/* ------ jQuery for Easing min -- */

	// Smooth scrolling using jQuery easing
	$('a.js-scroll-trigger[href*="#"]:not([href="#"])').on('click', function () {
		if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
			var target = $(this.hash);
			target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
			if (target.length) {
				$('html, body').animate({
					scrollTop: (target.offset().top - 60)
				}, 1000, "easeInOutExpo");
				return false;
			}
		}
	});

	// Closes responsive menu when a scroll trigger link is clicked
	$('.js-scroll-trigger').on('click', function () {
		$('.navbar-collapse').collapse('hide');
	});

	// Activate scrollspy to add active class to navbar items on scroll
	$('body').scrollspy(
		{
		target: '#main',
		offset: 600
		},
	);


	/* --------- Wow Init ------ */

	new WOW().init();


	/* ----- Counter Up ----- */

	$('.counter').counterUp({
		delay: 10,
		time: 1000
	});


	/*----- Subscription Form ----- */

	$(document).ready(function () {
		// jQuery Validation
		$("#signup").validate({
			// if valid, post data via AJAX
			submitHandler: function (form) {
				$.post("assets/php/subscribe.php", {
					email: $("#email").val()
				}, function (data) {
					$('#response').html(data);
				});
			},
			// all fields are required
			rules: {
				email: {
					required: true,
					email: true
				}
			}
		});
	});

	/*-------- Video PLay button ---- */

	$('.vid-icon').on('click', function () {
		$('.vid-icon').addClass('active');
		$('.vid-cover').addClass('active');
		$('.vid-holder').addClass('active');
	});

	/*-------- Accordion  ---- */

	$('.accordion').accordion({
		"transitionSpeed": 400
	});


	AOS.init();

});

/*--------- Init Popper -----------*/
$(function () {
	$('[data-toggle="tooltip"]').tooltip()
})