jQuery(document).ready(function($){

  // alertbar later
  $(document).scroll(function () {
      var y = $(this).scrollTop();
      if (y > 280) {
          $('.alertbar').fadeIn();
      } else {
          $('.alertbar').fadeOut();
      }
  });


  // Smooth on external page
  $(function() {
    setTimeout(function() {
      if (location.hash) {
        /* we need to scroll to the top of the window first, because the browser will always jump to the anchor first before JavaScript is ready, thanks Stack Overflow: http://stackoverflow.com/a/3659116 */
        window.scrollTo(0, 0);
        target = location.hash.split('#');
        smoothScrollTo($('#'+target[1]));
      }
    }, 1);

    // taken from: https://css-tricks.com/snippets/jquery/smooth-scrolling/
    $('a[href*=\\#]:not([href=\\#])').click(function() {
      if (location.pathname.replace(/^\//,'') == this.pathname.replace(/^\//,'') && location.hostname == this.hostname) {
        smoothScrollTo($(this.hash));
        return false;
      }
    });

    function smoothScrollTo(target) {
      target = target.length ? target : $('[name=' + this.hash.slice(1) +']');

      if (target.length) {
        $('html,body').animate({
          scrollTop: target.offset().top
        }, 1000);
      }
    }
  });

  $('.site-content').css('margin-top', $('header').outerHeight() + 'px');

  // Spoilers
  $(document).on('click', '.spoiler', function() {
    $(this).removeClass('spoiler');
  });

  // Active Link Highlighter (moved from an inline <script> in
  // _layouts/default.html <head>)
  $('a').each(function() {
    if ($(this).prop('href') == window.location.href) {
      $(this).addClass('active');
    }
  });

  // Teaching dropdown: replace the inline onmouseleave / onmouseenter
  // handlers that used to live in _layouts/default.html.
  var dropdown = document.getElementById('teaching-dropdown');
  var dropdownToggle = document.getElementById('teaching-dropdown-toggle');
  var dotsText = document.getElementById('dots-text');
  if (dropdown) {
    dropdown.addEventListener('mouseleave', closingExpandedMenu);
    if (dropdownToggle) {
      dropdown.addEventListener('mouseenter', function () {
        dropdownToggle.setAttribute('aria-expanded', 'true');
      });
      dropdown.addEventListener('mouseleave', function () {
        dropdownToggle.setAttribute('aria-expanded', 'false');
      });
    }
  }
  if (dotsText) {
    dotsText.addEventListener('mouseenter', expandingMenu);
    dotsText.addEventListener('click', expandingMenu);
    dotsText.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        expandingMenu();
      }
    });
  }

  // Get the element with default id and click on it
  if (window.location.href.indexOf('teaching/sp21-400/#default-Travis') > 0) {
    window.localStorage.setItem('activeTab', 'Travis');
  } else if (window.location.href.indexOf('teaching/sp21-400/#default-Zhuoli') > 0) {
    window.localStorage.setItem('activeTab', 'Zhuoli');
  }

  var activeTab = window.localStorage.getItem('activeTab');
  if (activeTab) {
      openPage("For-" + activeTab, document.getElementById("default-" + activeTab));
  }

});

// Footer copyright year (moved from an inline document.write script in
// _layouts/default.html)
var copyrightYearEl = document.getElementById('copyright-year');
if (copyrightYearEl) {
  copyrightYearEl.textContent = new Date().getFullYear();
}

// full page tab
function openPage(pageName, elmnt) {
  // Hide all elements with class="tabcontent" by default
  var i, tabcontent, tablinks;
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    if (tabcontent[i].classList.contains("selected")) {
      tabcontent[i].classList.remove("selected"); // remove all tabcontents with active class
    }
  }

  // Remove the background color of all tablinks/buttons
  tablinks = document.getElementsByClassName("tablink");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].style.backgroundColor = "";
    if (tablinks[i].classList.contains("active")) {
      tablinks[i].classList.remove("active"); // remove all other links with active class
    }
  }

  // Add the specific color to the button used to open the tab content
  elmnt.classList.add("active");

  // Change tabcontent to selected
  document.getElementById(pageName).classList.add("selected");
}

// Save state of active tab
$(function() {
  $('button[data-toggle="tab"]').on('click', function(e) {
    window.localStorage.setItem('activeTab', $(e.target).attr('href'));
  });
});

// Expand menu
function expandingMenu() {
  var dots = document.getElementById("dots");
  var moreText = document.getElementById("more");

  if (dots) {
    dots.style.display = "none";
  }
  if (moreText) {
    moreText.style.display = "inline";
  }
}

// Close menu
function closingExpandedMenu() {
  var dots = document.getElementById("dots");
  var moreText = document.getElementById("more");

  if (dots) {
    dots.style.display = "block";
  }
  if (moreText) {
    moreText.style.display = "none";
  }
}
