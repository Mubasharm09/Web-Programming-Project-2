// shared helpers used across all pages

// ---- old helpers (kept exactly as before) ----

function showMessage() {
  alert("Welcome to UniFind!\n\nUse the menu to report lost or found items, or search the database.");
}

function validateForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var pass  = document.getElementById("password").value;

  if (name == "" || email == "" || pass == "") {
    alert("All fields are required");
    return false;
  }
  if (pass.length < 6) {
    alert("Password must be at least 6 characters");
    return false;
  }
  alert("Registration Successful! Welcome to UniFind.");
  return true;
}

function searchItem() {
  var input = document.getElementById("searchInput").value.toLowerCase();
  var cards = document.querySelectorAll(".item-card");
  for (var i = 0; i < cards.length; i++) {
    var cardText = cards[i].textContent.toLowerCase();
    if (cardText.includes(input)) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}

// ---- scroll-to-top button (shows on every page after scrolling down) ----
function initScrollTop() {
  var btn = document.createElement('button');
  btn.id = 'scrollTopBtn';
  btn.title = 'Back to top';
  btn.textContent = '↑';
  btn.style.cssText = [
    'position:fixed', 'bottom:28px', 'right:28px', 'z-index:9000',
    'width:42px', 'height:42px', 'border-radius:50%', 'border:none',
    'background:var(--yellow)', 'color:var(--bg1)', 'font-size:1.1rem',
    'font-weight:700', 'cursor:pointer', 'display:none',
    'box-shadow:0 4px 16px rgba(0,0,0,0.25)', 'transition:opacity 0.2s'
  ].join(';');
  document.body.appendChild(btn);

  window.addEventListener('scroll', function() {
    btn.style.display = window.scrollY > 320 ? 'block' : 'none';
  });

  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---- character counter for any textarea with data-maxchars ----
// Usage: <textarea data-maxchars="300"> → auto-appends "0 / 300" hint
function initCharCounters() {
  var areas = document.querySelectorAll('textarea[data-maxchars]');
  for (var i = 0; i < areas.length; i++) {
    (function(ta) {
      var max  = parseInt(ta.getAttribute('data-maxchars'), 10);
      var hint = document.createElement('small');
      hint.style.cssText = 'display:block;text-align:right;font-size:0.78rem;color:var(--gray1);margin-top:4px;';
      hint.textContent   = '0 / ' + max;
      ta.parentNode.appendChild(hint);

      ta.addEventListener('input', function() {
        var len = ta.value.length;
        if (len > max) ta.value = ta.value.slice(0, max);
        len = ta.value.length;
        hint.textContent = len + ' / ' + max;
        hint.style.color = len >= max ? 'var(--red)' : 'var(--gray1)';
      });
    })(areas[i]);
  }
}

// ---- auto-focus first visible input or select on form pages ----
function initAutoFocus() {
  var el = document.querySelector('.formbox input, .formbox select');
  if (el) {
    setTimeout(function() { el.focus(); }, 120);
  }
}

// ---- show total item count next to "Search" in nav ----
function initNavItemBadge() {
  var nav = document.getElementById('mainNav');
  if (!nav) return;
  var links = nav.querySelectorAll('a');
  for (var i = 0; i < links.length; i++) {
    if (links[i].href && links[i].href.indexOf('Search.html') !== -1) {
      var count = unifindGetAllData ? unifindGetAllData().length : 0;
      if (count > 0) {
        var badge = document.createElement('span');
        badge.textContent = count;
        badge.style.cssText = [
          'display:inline-block', 'background:var(--yellow)', 'color:var(--bg1)',
          'font-size:0.65rem', 'font-weight:700', 'border-radius:100px',
          'padding:1px 6px', 'margin-left:5px', 'vertical-align:middle',
          'line-height:1.6', 'letter-spacing:0.02em'
        ].join(';');
        links[i].appendChild(badge);
      }
      break;
    }
  }
}

// run everything once DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  initScrollTop();
  initCharCounters();
  initAutoFocus();
  initNavItemBadge();
});
