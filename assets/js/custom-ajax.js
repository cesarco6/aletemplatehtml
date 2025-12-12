// ==================== assets/js/custom-ajax.js (OPCIONAL) ====================
// Este archivo es opcional si quieres manejar AJAX personalizado

(function ($) {
  'use strict';

  // AJAX for custom contact form (without Contact Form 7)
  function alemthemeAjaxContactForm() {
    $('#alemtheme-contact-form').on('submit', function (e) {
      e.preventDefault();

      var $form = $(this);
      var $submitBtn = $form.find('button[type="submit"]');
      var originalText = $submitBtn.html();

      // Disable submit button
      $submitBtn.prop('disabled', true).html('<i class="bi bi-hourglass-split"></i> Enviando...');

      // Prepare form data
      var formData = new FormData(this);

      // Send AJAX request
      $.ajax({
        url: $form.attr('action'),
        type: 'POST',
        data: formData,
        processData: false,
        contentType: false,
        success: function (response) {
          if (response.success) {
            // Show success message
            $form.before('<div class="alert alert-success">¡Mensaje enviado correctamente! Te contactaremos pronto.</div>');
            $form[0].reset();
          } else {
            // Show error message
            $form.before('<div class="alert alert-danger">Hubo un error. Por favor intenta de nuevo.</div>');
          }
        },
        error: function () {
          $form.before('<div class="alert alert-danger">Error de conexión. Por favor intenta más tarde.</div>');
        },
        complete: function () {
          // Re-enable submit button
          $submitBtn.prop('disabled', false).html(originalText);

          // Remove alert after 5 seconds
          setTimeout(function () {
            $('.alert').fadeOut(function () {
              $(this).remove();
            });
          }, 5000);
        }
      });
    });
  }

  // Initialize on document ready
  $(document).ready(function () {
    alemthemeAjaxContactForm();
  });

})(jQuery);
