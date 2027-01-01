(function($){ // closure
    $(function() { // document.ready()
        // Style dropdowns
        $('#downloads-container select').selectmenu();

        // Style 'find files' button'
        $('#find_files_button').button({
            buttonClass: "green-button"
        });

        // Style radio buttons
        $('#downloads-container input:radio').customInput();

        var $results = $('#downloads-results').loader();

        // Search form ajax request
        var $form = $('#downloads-container form').bind('submit', function(event, url, data) {
            var $form = $(this);

            url = url || $form.prop('action');

            data = data || $form.serializeArray();

            event.preventDefault();

            if ( $form.data('loading') ) return false;

            $form.data('loading', true);

            $results.load(url + ' table.downloads', data, function(){ // on complete...
                $form.data('loading', false);

                $(this).trigger('complete');
            }); // END load()
        });

        // TODO: delegate pagination links to perform same request
        // delegate on pagination links
        $results.delegate('.pagination a', 'click', function(event) {
            var $link = $(this), href = $link.prop('href');

            event.preventDefault();

            $form.trigger('submit', href);
        }).delegate('.sortables a', 'click', function(event){
            var $link = $(this), href = $link.prop('href');

            event.preventDefault();

            $form.trigger('submit', href );
        });
    }); // END document.ready

    $.fn.loader = function(){
        var collection = this;

        var $loader = $(
            '<div class="loader">' +
                '<img src="images/loader.gif" />' +
            '</div>'
        ).bind({
            reveal: function(){
                $(this).fadeIn('fast');
            },
            conceal: function(){
                $(this).fadeOut('fast');
            }
        }); // END $loader

        return collection.each(function(){
            $(this).data('loader', $loader.clone(true));

            $(this).bind({
                ajaxStart: function(){
                    $(this).data('loader').appendTo(this).trigger('reveal');
                },
                ajaxComplete: function(){
                    $(this).data('loader').trigger('conceal');
                }
            }).css('position', function(){
                var position = $(this).css('position');

                if ( position in [ 'relative', 'absolute' ] )
                    return position;

                return 'relative';
            });
        }); // END collection.each
    }; // END loader
})(jQuery); // END closure
