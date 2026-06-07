
//for spinner buttons  

$(function ($) {
       $('#handleCounter1').handleCounter({
    minimum: 1,
    maximize: 100,
   
           
    })
          
        $('#handleCounter2').handleCounter({
    minimum: 1,
    maximize: 100,
             
           })
       
     
       
       });
      
   

//for datepicker

addEventListener('DOMContentLoaded', function () {
	

   
    
	pickmeup('.range', {
		mode : 'range',
        separator: '    to   ',
        position :'bottom',
//        hide_on_select : true,
        format: 'd b-y',
      
	});
//pickmeup('.range').show();


    
});


// map
function initMap() {
        var uluru = {lat:  19.735121, lng: -155.014044};  
        var map = new google.maps.Map(document.getElementById('map'), {
          zoom: 14,
          center: uluru
        });
        var marker = new google.maps.Marker({
          position: uluru,
          map: map
        });
      }


















// image slider main
$(document).ready(function(){
    
 
                $('.single').slick({
                autoplay : true,
                  pauseOnFocus : false,
                    pauseOnHover : false,
                 arrows : false,
                    draggable : false,
                         });
              
                $('.left').click(function(){
                  $('.single').slick('slickPrev');
                })

                $('.right').click(function(){
                  $('.single').slick('slickNext');
                })
                
                
                
                 
                $('.room').slick({
                autoplay : false,
                  slidesToShow :3,
                  pauseOnFocus : true,
                
                 arrows : false,
                    draggable : true,
                 swipeToSlide : true,
                  });
    
                
                $('.review').slick({
                    
                autoplay : true,
                    autoplaySpeed : 6000,
                  pauseOnFocus : true,
                 pauseOnHover : false,
                 arrows : false,
                    draggable : true,
             
                    
                         });
    
    
    
    
   
        });



//scrolltotop
 
   $(function () {
  $.scrollUp({
    scrollName: 'scrollUp', // Element ID
    topDistance: '600' , // Distance from top before showing element (px)
    topSpeed: 300 , // Speed back to top (ms)
    animation: 'fade', // Fade, slide, none
    animationInSpeed: 500, // Animation in speed (ms)
    animationOutSpeed: 500, // Animation out speed (ms)
  scrollText: '^',
    activeOverlay: false, // Set CSS color to display scrollUp active point, e.g '#00FFFF'
  });
});

(function () {
  var style = document.createElement('style');
  style.innerHTML = "\
.tm-header.sticky { position: fixed; top: 0; left: 0; width: 100%; z-index: 999; background: rgba(0,0,0,0.84); transition: background 0.3s ease, box-shadow 0.3s ease; }\
.tm-header.sticky .tm-logo, .tm-header.sticky .tm-nav a { color: #fff !important; }\
.tm-nav a.active { color: #d4af37 !important; font-weight: 700; }\
.reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s ease; }\
.reveal.visible { opacity: 1; transform: translateY(0); }\
.tm-room1:hover, .tm-service:hover, .tm-exp1:hover, .tm-exp2:hover, .tm-resbutton:hover, .tm-bookroom:hover { transform: translateY(-4px); box-shadow: 0 16px 28px rgba(0,0,0,0.16); }\
";
  document.head.appendChild(style);

  function setActiveNav() {
    var current = window.location.pathname.split('/').pop() || 'index.html';
    $('.tm-nav a').each(function () {
      var href = $(this).attr('href');
      if (href === current || (href === 'index.html' && current === '')) {
        $(this).addClass('active');
      }
    });
  }

  function revealOnScroll() {
    $('.tm-main, .tm-room1, .tm-service, .tm-exp1, .tm-exp2, .tm-rooms, .tm-review, .tm-booking, .tm-makeres').each(function () {
      var elementTop = $(this).offset() ? $(this).offset().top : 0;
      if ($(window).scrollTop() + $(window).height() > elementTop + 100) {
        $(this).addClass('visible reveal');
      }
    });
  }

  function toggleStickyNav() {
    if ($(window).scrollTop() > 20) {
      $('.tm-header').addClass('sticky');
    } else {
      $('.tm-header').removeClass('sticky');
    }
  }

  $(document).ready(function () {
    setActiveNav();
    revealOnScroll();
    toggleStickyNav();

    $(window).on('scroll', function () {
      revealOnScroll();
      toggleStickyNav();
    });

    $('a[href^="#"]').on('click', function (event) {
      var target = $(this.getAttribute('href'));
      if (target.length) {
        event.preventDefault();
        $('html, body').stop().animate({ scrollTop: target.offset().top - 90 }, 600);
      }
    });
  });
})();
