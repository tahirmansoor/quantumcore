$('.Responsive_Slider').slick({
  dots: false,
  autoplay:true,
  centerMode: false,
  centerPadding: '20px',
  infinite: true,
  dots: true,
  speed: 300,
  slidesToShow: 3,
  slidesToScroll: 3,
  centerMode:true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
          centerPadding: '10px',
        infinite: true,
        dots: true
      }
    },
     {
      breakpoint: 996,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
          centerPadding: '10px',
      }
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
          centerPadding: '10px',
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
          centerPadding: '10px',
      }
    }
    // You can unslick at a given breakpoint now by adding:
    // settings: "unslick"
    // instead of a settings object
  ]
});

// Testimonials start

$('.testimonial_slider').slick({
  centerMode: true,
  centerPadding: '250px',
  slidesToShow: 1,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        arrows: false,
        centerMode: true,
        centerPadding: '40px',
        slidesToShow: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        arrows: false,
        centerMode: true,
        centerPadding: '40px',
        slidesToShow: 1
      }
    }
  ]
});



$('.Book_Slider').slick({
  dots: false,
  autoplay:true,
  centerMode: false,
  centerPadding: '20px',
  infinite: true,
  speed: 200,
  slidesToShow: 3,
  slidesToScroll: 3,
  centerMode:true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
          centerPadding: '10px',
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
          centerPadding: '10px',
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
          centerPadding: '10px',
      }
    }
    // You can unslick at a given breakpoint now by adding:
    // settings: "unslick"
    // instead of a settings object
  ]
});

// Counter Js Start Here

	$.fn.jQuerySimpleCounter = function( options ) {
	    var settings = $.extend({
	        start:  0,
	        end:    100,
	        easing: 'swing',
	        duration: 400,
	        complete: ''
	    }, options );

	    var thisElement = $(this);

	    $({count: settings.start}).animate({count: settings.end}, {
			duration: settings.duration,
			easing: settings.easing,
			step: function() {
				var mathCount = Math.ceil(this.count);
				thisElement.text(mathCount);
			},
			complete: settings.complete
		});
	};


// $('#number1').jQuerySimpleCounter({end: 2100,duration: 3000});
// $('#number2').jQuerySimpleCounter({end: 1000,duration: 3000});
// $('#number3').jQuerySimpleCounter({end: 120,duration: 2000});
// $('#number4').jQuerySimpleCounter({end: 75000,duration: 2500});

$('#number1').jQuerySimpleCounter({
  end: 2100,
  duration: 3000,
  complete: function() {
    $('#number1').text($('#number1').text() + '+');
  }
});
$('#number2').jQuerySimpleCounter({
  end: 1000,
  duration: 3000,
  complete: function() {
    $('#number2').text($('#number2').text() + '+');
  }
});
$('#number3').jQuerySimpleCounter({
  end: 120,
  duration: 2000,
  complete: function() {
    $('#number3').text($('#number3').text() + '+');
  }
});
$('#number4').jQuerySimpleCounter({
  end: 750,
  duration: 2500,
  complete: function() {
    $('#number4').text($('#number4').text() + '+');
  }
});



// Email js 


// document.querySelector(".Submit_Form").addEventListener("submit", function (e) {
//   e.preventDefault();

//   const name = document.getElementById("name").value.trim();
//   const phone = document.getElementById("phone").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const message = document.getElementById("message").value.trim();

//   const nameError = document.getElementById("nameError");
//   const phoneError = document.getElementById("phoneError");
//   const emailError = document.getElementById("emailError");
//   const messageError = document.getElementById("messageError");

//   nameError.textContent = "";
//   phoneError.textContent = "";
//   emailError.textContent = "";
//   messageError.textContent = "";

//   const nameRegex = /^[A-Za-z\s]+$/;
//   const phoneRegex = /^\d{10,14}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   const messageRegex = /^[\w\s.,!?'-]{5,500}$/;

//   let isValid = true;

//   if (!nameRegex.test(name)) {
//     nameError.textContent = "Please enter a valid name.";
//     isValid = false;
//   }

//   if (!phoneRegex.test(phone)) {
//     phoneError.textContent = "Enter a valid phone number.";
//     isValid = false;
//   }

//   if (!emailRegex.test(email)) {
//     emailError.textContent = "Enter a valid email address.";
//     isValid = false;
//   }

//   if (!messageRegex.test(message)) {
//     messageError.textContent = "Enter a message between 5–500 characters.";
//     isValid = false;
//   }

//   if (isValid) {
//     this.submit(); // allow form to submit to PHP
//   }
// });


// Logo Slide bar

$('.testimonial-slider').slick({
  slidesToShow: 6,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0,            // No delay between scrolls
  speed: 3000,                 // Control how fast it scrolls (higher = slower)
  cssEase: 'linear',          // Smooth continuous movement
  infinite: true,
  arrows: false,
  dots: false,

  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
});
