//$(function(){
// var shrinkHeader = 300;
 // $(window).scroll(function() {
//    var scroll = getCurrentScroll();
//      if ( scroll >= shrinkHeader ) {
//           $('.header').addClass('smaller');
//        }
//        else {
//            $('.header').removeClass('smaller');
//        }
//  });
//function getCurrentScroll() {
//    return window.pageYOffset || document.documentElement.scrollTop;
//    }
//});

(function () {
    function setMessage(container, type, text) {
        if (!container) {
            return;
        }

        container.className = 'application-response alert alert-' + (type === 'success' ? 'success' : 'danger');
        container.textContent = text;
    }

    function bindApplicationForms() {
        var forms = document.querySelectorAll('.application-form');

        for (var i = 0; i < forms.length; i++) {
            forms[i].addEventListener('submit', function (event) {
                event.preventDefault();

                var form = event.currentTarget;
                var response = form.querySelector('.application-response');
                var button = form.querySelector('button[type="submit"]');
                var originalText = button ? button.textContent : '';

                if (button) {
                    button.disabled = true;
                    button.textContent = 'Submitting...';
                }

                fetch(form.action, {
                    method: 'POST',
                    body: new FormData(form)
                })
                    .then(function (res) {
                        return res.json().then(function (data) {
                            if (!res.ok) {
                                throw data;
                            }
                            return data;
                        });
                    })
                    .then(function (data) {
                        setMessage(response, 'success', data.text || 'Application submitted successfully.');
                        form.reset();
                    })
                    .catch(function (error) {
                        setMessage(response, 'error', error.text || 'Unable to submit the application right now.');
                    })
                    .finally(function () {
                        if (button) {
                            button.disabled = false;
                            button.textContent = originalText;
                        }
                    });
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindApplicationForms);
    } else {
        bindApplicationForms();
    }
})();
