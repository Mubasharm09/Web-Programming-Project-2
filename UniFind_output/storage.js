
var UNIFIND_STORAGE_KEY = 'unifind-reports';

// Original sample records (same data the project already shipped with)
var UNIFIND_SEED_DATA = [
  { id:1,  name:"Black Leather Wallet",        type:"found", category:"wallet",     location:"Main Library",        date:"2026-05-07", description:"Found near the reference section on the 2nd floor. Contains some cash and cards. Owner can claim by providing details.", contact:"sec.office@uol.edu.pk",     status:"pending",  storedAt:"Security Office" },
  { id:2,  name:"HP Laptop (Grey)",            type:"lost",  category:"electronics",location:"Computer Lab C2",     date:"2026-05-06", description:"HP Pavilion, grey color, has a UniFind sticker on the back. Lost during evening session. Has charger with it.",          contact:"ali.raza@uol.edu.pk",       status:"pending",  storedAt:"" },
  { id:3,  name:"Student ID Card",             type:"found", category:"id card",    location:"Main Cafeteria",      date:"2026-05-08", description:"Found on a cafeteria table. Name on card is partially visible. Deposited at department reception for safe keeping.",     contact:"dept.reception@uol.edu.pk", status:"resolved", storedAt:"Department Reception" },
  { id:4,  name:"Samsung Galaxy A35",          type:"lost",  category:"electronics",location:"Sports Ground",       date:"2026-05-05", description:"Black Samsung Galaxy A35, cracked screen protector, lost during cricket practice session at the sports ground area.",   contact:"sara.malik@uol.edu.pk",     status:"pending",  storedAt:"" },
  { id:5,  name:"Data Structures Textbook",    type:"found", category:"books",      location:"Block B Staircase",   date:"2026-05-07", description:"Found a Data Structures & Algorithms textbook with handwritten notes inside. Name written on first page is illegible.", contact:"hamza.ch@uol.edu.pk",       status:"pending",  storedAt:"Library Front Desk" },
  { id:6,  name:"Keys + Brown Wallet",         type:"lost",  category:"wallet",     location:"Parking Area",        date:"2026-05-08", description:"Lost a bunch of keys attached to a brown leather wallet somewhere near the main parking area, possibly dropped.",        contact:"usman.q@uol.edu.pk",        status:"pending",  storedAt:"" },
  { id:7,  name:"Prescription Glasses",        type:"found", category:"glasses",    location:"University Garden",   date:"2026-05-06", description:"Found a pair of black-framed prescription glasses near the garden benches. Kept safely at security office.",             contact:"security@uol.edu.pk",       status:"resolved", storedAt:"Security Office" },
  { id:8,  name:"Apple AirPods (White)",       type:"lost",  category:"electronics",location:"Library Reading Hall",date:"2026-05-04", description:"White Apple AirPods Pro with white charging case, name sticker on case. Lost during afternoon study session.",          contact:"farah.n@uol.edu.pk",        status:"pending",  storedAt:"" },
  { id:9,  name:"Blue Backpack",               type:"lost",  category:"bag",        location:"Block A Corridor",    date:"2026-05-09", description:"Blue backpack with a few books and a water bottle inside, left behind in the Block A corridor after class.",             contact:"asad.m@uol.edu.pk",         status:"resolved", storedAt:"" },
  { id:10, name:"USB Flash Drive (32GB)",      type:"found", category:"electronics",location:"Computer Lab A1",     date:"2026-05-10", description:"Found a black 32GB USB flash drive plugged into a lab PC. Submitted to the lab assistant for safekeeping.",              contact:"lab.assistant@uol.edu.pk",  status:"pending",  storedAt:"Lab Office" },
  { id:11, name:"Organic Chemistry Book",      type:"lost",  category:"books",      location:"Science Block",       date:"2026-05-09", description:"Organic Chemistry textbook with yellow highlighter marks, lost somewhere around the Science Block.",                    contact:"bilal.s@uol.edu.pk",        status:"pending",  storedAt:"" },
  { id:12, name:"Faculty ID Card",             type:"found", category:"id card",    location:"Admin Block",         date:"2026-05-10", description:"Found a faculty ID card near the Admin Block reception. Handed over to the admin office.",                              contact:"admin@uol.edu.pk",          status:"resolved", storedAt:"Admin Office" },
  { id:13, name:"Calculator (Casio FX-991)",   type:"lost",  category:"electronics",location:"Math Hall",           date:"2026-05-03", description:"Casio FX-991 scientific calculator with a name written on the back cover, lost during a math class.",                   contact:"nida.k@uol.edu.pk",         status:"resolved", storedAt:"" },
  { id:14, name:"Umbrella (Black)",            type:"found", category:"clothing",   location:"Main Cafeteria",      date:"2026-05-11", description:"A plain black umbrella left behind in the main cafeteria after the rain.",                                              contact:"parking.office@uol.edu.pk", status:"pending",  storedAt:"Cafeteria Counter" },
  { id:15, name:"Car Keys (Toyota)",           type:"lost",  category:"keys",       location:"Parking Area",        date:"2026-05-11", description:"Toyota car keys with a small keychain attached, lost near the parking area.",                                           contact:"tariq.h@uol.edu.pk",        status:"resolved", storedAt:"" }
];



function unifindGetReports() {
  try {
    var raw = localStorage.getItem(UNIFIND_STORAGE_KEY);
    if (!raw) return [];
    var parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('UniFind: could not read stored reports', e);
    return [];
  }
}

// Seed data (sample items) + everything the user has submitted so far.
// Newest submissions are placed first so they show up at the top of lists.
function unifindGetAllData() {
  var stored = unifindGetReports().slice().reverse();
  return stored.concat(UNIFIND_SEED_DATA);
}

function unifindNextId() {
  var all = UNIFIND_SEED_DATA.concat(unifindGetReports());
  var maxId = 0;
  all.forEach(function (r) {
    if (r.id > maxId) maxId = r.id;
  });
  return maxId + 1;
}

// ---- write helpers ----

// Saves one new report (lost or found) into localStorage.
// Returns the saved report object (with its generated id) or null on failure.
function unifindSaveReport(report) {
  var reports = unifindGetReports();
  report.id = unifindNextId();
  if (!report.status) report.status = 'pending';
  reports.push(report);
  try {
    localStorage.setItem(UNIFIND_STORAGE_KEY, JSON.stringify(reports));
    return report;
  } catch (e) {
    console.error('UniFind: could not save report', e);
    return null;
  }
}

// Maps the text shown in the Category <select> to the lowercase
// category key used everywhere else (filters, charts, report table).
function unifindNormalizeCategory(text) {
  var map = {
    'electronics': 'electronics',
    'id card / documents': 'id card',
    'books / notes': 'books',
    'wallet / bag': 'wallet',
    'keys': 'keys',
    'clothing': 'clothing',
    'glasses / accessories': 'glasses',
    'other': 'other'
  };
  var key = (text || '').trim().toLowerCase();
  return map[key] || key;
}

// Builds the lowercase tag string used by the Search page for matching.
function unifindBuildTags(item) {
  return [item.name, item.location, item.category, item.type]
    .join(' ')
    .toLowerCase();
}

// Lets a user clear only their own submitted reports (keeps the
// original sample data untouched). Handy for testing/demo resets.
function unifindClearMyReports() {
  try {
    localStorage.removeItem(UNIFIND_STORAGE_KEY);
    return true;
  } catch (e) {
    return false;
  }
}

// Delete a single report by id.
// Sirf user-submitted reports delete ho sakti hain (seed data nahi).
// Returns true if deleted, false if not found or is seed data.
function unifindDeleteReport(id) {
  var reports = unifindGetReports();
  var newList = [];
  var found = false;
  for (var i = 0; i < reports.length; i++) {
    if (reports[i].id == id) {
      found = true;
    } else {
      newList.push(reports[i]);
    }
  }
  if (!found) return false;
  try {
    localStorage.setItem(UNIFIND_STORAGE_KEY, JSON.stringify(newList));
    return true;
  } catch (e) {
    return false;
  }
}

// Check karo kya yeh report user ki submitted hai ya seed data
function unifindIsUserReport(id) {
  var reports = unifindGetReports();
  for (var i = 0; i < reports.length; i++) {
    if (reports[i].id == id) return true;
  }
  return false;
}

// =========================================================
// ---- USER ACCOUNTS (Registration / Login) ----
// Stores every registered user in localStorage so that Login
// can check the *same* email + password the user signed up
// with. NOTE: this is a front-end-only demo (no real server),
// so passwords are kept in localStorage as plain text — fine
// for a student project, but never do this in production.
// =========================================================

var UNIFIND_USERS_KEY   = 'unifind-users';
var UNIFIND_SESSION_KEY = 'unifind-current-user';

function unifindGetUsers() {
  try {
    var raw = localStorage.getItem(UNIFIND_USERS_KEY);
    var parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('UniFind: could not read users', e);
    return [];
  }
}

function unifindFindUserByEmail(email) {
  email = (email || '').trim().toLowerCase();
  var users = unifindGetUsers();
  for (var i = 0; i < users.length; i++) {
    if ((users[i].email || '').trim().toLowerCase() === email) return users[i];
  }
  return null;
}

// Registers a new user. Returns { ok:true, user } or { ok:false, error }.
function unifindRegisterUser(user) {
  if (unifindFindUserByEmail(user.email)) {
    return { ok: false, error: 'An account with this email already exists. Please login instead.' };
  }
  var users = unifindGetUsers();
  var newUser = {
    id: Date.now(),
    name: (user.name || '').trim(),
    email: (user.email || '').trim(),
    roll: (user.roll || '').trim(),
    password: user.password // demo-only plain text, see note above
  };
  users.push(newUser);
  try {
    localStorage.setItem(UNIFIND_USERS_KEY, JSON.stringify(users));
    return { ok: true, user: newUser };
  } catch (e) {
    console.error('UniFind: could not save user', e);
    return { ok: false, error: 'Could not save your account. Please try again.' };
  }
}

// Checks email + password against the stored users.
// Returns the matched user object, or null if no match.
function unifindLoginUser(email, password) {
  var user = unifindFindUserByEmail(email);
  if (!user || user.password !== password) return null;
  try {
    localStorage.setItem(UNIFIND_SESSION_KEY, JSON.stringify({
      name: user.name, email: user.email, roll: user.roll
    }));
  } catch (e) {
    console.error('UniFind: could not save session', e);
  }
  return user;
}

function unifindGetCurrentUser() {
  try {
    var raw = localStorage.getItem(UNIFIND_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function unifindLogout() {
  try { localStorage.removeItem(UNIFIND_SESSION_KEY); } catch (e) {}
}

// Swaps the "Login" nav link for "Hi, <name> (Logout)" on every page
// that includes storage.js, whenever someone is logged in.
function unifindUpdateNavAuthUI() {
  var nav = document.getElementById('mainNav');
  if (!nav) return;
  var current = unifindGetCurrentUser();
  var loginLink = nav.querySelector('a[href="login.html"]');
  if (!current || !loginLink) return;

  var li = loginLink.parentElement;
  var firstName = (current.name || 'Account').split(' ')[0];
  li.innerHTML = '<a href="#" id="navLogoutLink" title="Logout of UniFind"> Hi, ' + firstName + ' (Logout)</a>';
  document.getElementById('navLogoutLink').addEventListener('click', function (e) {
    e.preventDefault();
    unifindLogout();
    window.location.href = 'SE.html';
  });
}

document.addEventListener('DOMContentLoaded', unifindUpdateNavAuthUI);

// =========================================================
// ---- ITEM IMAGES ----
// Lets Report Lost / Report Found pages attach a photo. The
// file is resized + compressed on the client and saved as a
// base64 data URL inside the report object, so it persists in
// localStorage and shows up again on the Search page.
// =========================================================

// Reads `file`, shrinks it to at most maxDim px on the longest side,
// compresses to JPEG, and calls callback(dataUrl) — or callback(null)
// if there's no file / it can't be read.
function unifindFileToDataURL(file, callback, maxDim, quality) {
  maxDim = maxDim || 700;
  quality = quality || 0.72;

  if (!file) { callback(null); return; }

  var reader = new FileReader();
  reader.onload = function (e) {
    var img = new Image();
    img.onload = function () {
      var w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w >= h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
        else { w = Math.round(w * (maxDim / h)); h = maxDim; }
      }
      var canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      try {
        callback(canvas.toDataURL('image/jpeg', quality));
      } catch (err) {
        console.error('UniFind: could not compress image', err);
        callback(null);
      }
    };
    img.onerror = function () { callback(null); };
    img.src = e.target.result;
  };
  reader.onerror = function () { callback(null); };
  reader.readAsDataURL(file);
}
