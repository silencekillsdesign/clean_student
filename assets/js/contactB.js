//Contact Form
$(document).on('submit', 'form#contact-form', function (e) {
        
  e.preventDefault();

  $('form#contact-form .error').remove();

  var hasError = false;

  $('.requiredField').each(function () {

      if ($.trim($(this).val()) == '') {

          var labelText = $(this).prev('label').text();

          $(this).parent().append('<span class="error">Please complete the required fields.</span>');

          $(this).addClass('inputError');

          hasError = true;

      } else if ($(this).hasClass('email')) {

          var emailReg = /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/;

          if (!emailReg.test($.trim($(this).val()))) {

              var labelText = $(this).prev('label').text();

  $(this).parent().append('<span class="error">You entered an invalid email</span>');
       
              $(this).addClass('inputError');
       
              hasError = true;
       
          }
      
      }
  
  });
  
  if (!hasError) {
  
      $('form#contact-form input.submit').fadeOut('normal', function () {
  
          $(this).parent().append('');
  
      });
  
      var formInput = $(this).serialize();
  
      $.post($(this).attr('action'), formInput, function (data) {
  
          $('form#contact-form').slideUp("fast", function () {
  
              $(this).before('<p class="success">Thank you! Your email was successfully sent. We will be in touch soon.</p>');
  
          });
  
      });
  
  }

  return false;

});