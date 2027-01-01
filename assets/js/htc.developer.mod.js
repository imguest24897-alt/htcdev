/**
 * HTC Developer Center
 * 
 * 
 * @author Andreas Zecher (Fantasy Interactive)
 * @version 0.1
 * 
 * @uses js/jquery-1.5.js
 * @uses js/plugins/jquery.fi.ui.button.js
 * @uses js/plugins/jquery.fi.checkbox.js
 * @uses js/plugins/jquery.cycle.lite.js
 * 
 * @method
 * init()
 * - Initializes the component 
 * 
 */

$(function() {
  
    // Style checkboxes  

    $('input[type="checkbox"]:not(.nostyle)').checkbox();
    
    // Style buttons
    
    $('#user_login').button({
        buttonClass: "green-button-small"
    });
    
    $('.large_form input[type="submit"]').button({
        buttonClass: "green-button-big"
    });
    
    $('#bootloader_accept_terms_submit').button({
        buttonClass: "green-button"
    });
	
    // Handle default values and focus state for input fields and textareas

	$('.large_form input:text, #feedback_form textarea, #bootloader_form textarea, .small_form input:text, #nav form input:text' ).placeholder();

      
    // Show success popup in large forms
        
    /*$('#feedback_form, #registration_form, #login_form, #user_tool_bar, #bootloader_form, #bootloader_accept_terms').validate( {"showConfirmationPopup": true} );    
	
	$('.trigger-modal').live('click', function(e) {
		e.preventDefault();
		$(this).modal();
	});
	
    $('#feedback_form, #registration_form, #bootloader_form').submit( function(e) {
      e.preventDefault();
      $('#feedback_form, #registration_form').confirmationPopup();            
    });
	*/

              
    // Handle thumbnail navigation in homepage marquee
    
    $('#homepage_marquee_nav li').click(function(e) {
      e.preventDefault();
      $('.homepage_marquee').fadeOut(200);
      var classname = $(this).attr('class');
      $('.homepage_marquee.' + classname).delay(100).fadeIn(200); 
      
      $(this).siblings().removeClass('active');    
     $(this).addClass('active');     
    });                          
    
    // Handle cycling of events panel
    
    $('.events').cycle({ 
        fx:    'fade', 
        timeout: 6000,
        speed:  900,
        sync:   0,
        pause:  0
     });
     
     // Style country select dropdown in user registration form

     $('#registration_country').paginateDropDown();
});