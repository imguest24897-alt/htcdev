$.fn.styledFileInput = function(){
	//apply events and styles for file input element
	var fileInput = $(this)
		.focus(function(){
			fileInput.data('val', fileInput.val());
		})
		.blur(function(){ 
			$(this).trigger('checkChange');
		 })
		 .bind('disable',function(){
		 	fileInput.attr('disabled',true);
			upload.addClass('customfile-disabled');
		})
		.bind('enable',function(){
			fileInput.removeAttr('disabled');
			upload.removeClass('customfile-disabled');
		})
		.bind('checkChange', function(){
			if(fileInput.val() && fileInput.val() != fileInput.data('val')){
				fileInput.trigger('change');
			}
		})
		.bind('change',function(){
			//get file name
			$(this).next().val($(this).val().split(/\\/).pop());
			uploadButton.text('Change');	
		})
		.click(function(){ //for IE and Opera, make sure change fires after choosing a file, using an async callback
			fileInput.data('val', fileInput.val());
			setTimeout(function(){
				fileInput.trigger('checkChange');
			},100);
		});
	
	var fauxMarkup = $('<input type="text" class="faux-input-file-name customfile-input" style="float:left"/><div class="green-button-big" style="float:right"><span>Attach File</span></div>');
	
	//reference to container 'window' for mouse movements
	var upload = fileInput.parent();
	
	//match disabled state
	if(fileInput.is('[disabled]')){
		fileInput.trigger('disable');
	}
	
	fileInput.css({'opacity':0.0,'position':'absolute', 'width':'100px'});
	fileInput.addClass('customfile-focus');
	
	//on mousemove, keep file input under the cursor to steal click
	upload.mousemove(function(e){
			fileInput.css({
				'left': e.pageX - upload.offset().left - fileInput.outerWidth() + 20, //position right side 20px right of cursor X)
				'top': e.pageY - upload.offset().top 
			});	
		})

	fauxMarkup.insertAfter(fileInput);

	//return jQuery
	return $(this);
};