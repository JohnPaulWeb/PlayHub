(function () {
  var COLS = 7, ROWS = 5, X0 = 48, Y0 = 48, DX = 64, DY = 64, W = 480, H = 352;
  var px = function (c) { return X0 + c * DX; }, py = function (r) { return Y0 + r * DY; };
  var CELL_KM = 0.3, KMH = 20;

  /* Place names come from public pages (Wikipedia) and are drafts for each town to confirm.
     Positions on the grid are schematic, not surveyed. Cells are shared by all towns. */
  var CELLS = [[3, 1], [1, 0], [5, 0], [0, 2], [6, 2], [1, 3], [4, 3], [2, 4], [5, 4]];
  function mk(list) { return list.map(function (p, i) { return { id: 'p' + i, name: p[0], short: p[1], c: CELLS[i][0], r: CELLS[i][1] }; }); }
  var TOWNS = {
    mangaldan: {
      name: 'Mangaldan', places: mk([
        ['Poblacion (St. Thomas Aquinas Church)', 'Simbahan'], ['Mangaldan Public Market', 'Palengke'], ['Mangaldan National High School', 'MNHS'],
        ['Mangaldan Technical Institute', 'Tech Inst.'], ['Metro-Dagupan Colleges', 'Metro-Dgp'], ['Santo Tomas Catholic School', 'Sto. Tomas'],
        ['Brgy. David (David National High School)', 'Brgy. David'], ['Brgy. Buenlag', 'Buenlag'], ['Brgy. Embarcadero', 'Embarcadero']])
    },
    sanfabian: {
      name: 'San Fabian', places: mk([
        ['Municipal Hall (Sangguniang Bayan)', 'Munisipyo'], ['Poblacion', 'Poblacion'], ['San Fabian National High School', 'SFNHS'],
        ['San Fabian West Central School', 'West Central'], ['Archdiocesan School of San Fabian', 'Archdiocesan'], ['Mabilao National High School', 'Mabilao NHS'],
        ['White Beach', 'White Beach'], ['Blue Beach', 'Blue Beach'], ['Mutya ng Pilipinas Park', 'Mutya Park']])
    },
    manaoag: {
      name: 'Manaoag', places: mk([
        ['Minor Basilica of Our Lady of the Rosary of Manaoag', 'Basilica'], ['Manaoag Town Hall', 'Town Hall'], ['Our Lady of Manaoag College', 'OLM College'],
        ['St. Camillus College and Polyclinic', 'St. Camillus'], ['Manaoag National High School', 'Manaoag NHS'], ['Hotel Manaoag (Soriano St.)', 'Hotel'],
        ['Aloragat Bridge', 'Aloragat'], ['Baguinay National High School', 'Baguinay'], ['Lipit National High School', 'Lipit']])
    },
    dagupan: {
      name: 'Dagupan City', places: mk([
        ['Metropolitan Cathedral of St. John the Evangelist', 'Cathedral'], ['Dagupan Malimgas Market', 'Malimgas'], ['McAdore Market', 'McAdore'],
        ['Magsaysay Fish Market', 'Fish Market'], ['Tondaligan Beach', 'Tondaligan'], ['University of Pangasinan', 'UPang'],
        ['Region 1 Medical Center', 'R1 Medical'], ['SM City Dagupan', 'SM Dagupan'], ['Dagupan City Plaza', 'City Plaza']])
    },
    mapandan: {
      name: 'Mapandan', places: mk([
        ['Municipal Hall (Poblacion)', 'Munisipyo'], ['Poblacion Catholic Church', 'Simbahan'], ['Mapandan National High School', 'MNHS'],
        ['Mapandan Catholic School', 'Catholic Sch.'], ['Mapandan Academy', 'Academy'], ['Baloling National High School', 'Baloling'],
        ['Primicias National High School', 'Primicias'], ['Torres National High School', 'Torres'], ['Brgy. Luyan', 'Luyan']])
    }
  };
  var TOWN_KEY = 'habalhabal.town.v1';
  var TOWN = load(TOWN_KEY, 'mangaldan');
  if (!TOWNS[TOWN]) TOWN = 'mangaldan';
  var PLACES = TOWNS[TOWN].places, RIDERS;
  function freshRiders() {
    return [
      { id: 'r1', name: 'Mang Ruben D.', ini: 'R', plate: 'NDC 4821', bike: 'Honda TMX 155 tricycle', rating: 4.9, trips: 812, franchise: '0017', c: 1, r: 2 },
      { id: 'r2', name: 'Jomar A.', ini: 'J', plate: 'KAB 7306', bike: 'Kawasaki Barako tricycle', rating: 4.8, trips: 540, franchise: '0042', c: 3, r: 0 },
      { id: 'r3', name: 'Marites Q.', ini: 'M', plate: 'ZXP 1159', bike: 'Honda XRM 125 tricycle', rating: 4.9, trips: 377, franchise: '0063', c: 5, r: 3 },
      { id: 'r4', name: 'Efren C.', ini: 'E', plate: 'MCT 2284', bike: 'Suzuki Raider 150 tricycle', rating: 4.7, trips: 1204, franchise: '0088', c: 2, r: 4 }
    ];
  }
  RIDERS = freshRiders();
  var SAMPLE_COMMUTERS = ['Ana L.', 'Paolo R.', 'Lorna S.', 'Dennis M.', 'Grace T.', 'Ben C.'];

  var ACC_KEY = 'habalhabal.accounts.v1', SES_KEY = 'habalhabal.session.v1', TRIP_KEY = 'habalhabal.trips.v2', JOB_KEY = 'habalhabal.jobs.v1';
  function load(k, def) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  var ACC = load(ACC_KEY, []), TRIPS = load(TRIP_KEY, []), JOBS = load(JOB_KEY, []);

  function place(id) { for (var i = 0; i < PLACES.length; i++) if (PLACES[i].id === id) return PLACES[i]; }
  function rider(id) { for (var i = 0; i < RIDERS.length; i++) if (RIDERS[i].id === id) return RIDERS[i]; }
  function dist(a, b) { return (Math.abs(a.c - b.c) + Math.abs(a.r - b.r)) * CELL_KM; }
  function mins(k) { return Math.max(1, Math.ceil(k / KMH * 60)); }
  function fareFor(k, pax) { return 20 + Math.ceil(Math.max(0, k - 1) / 0.5 - 1e-9) * 5 + (pax - 1) * 10; }
  function kmTxt(k) { return k.toFixed(1) + ' km'; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function normMobile(s) {
    var d = String(s || '').replace(/[\s-]/g, '');
    if (/^\+639\d{9}$/.test(d)) return '0' + d.slice(3);
    if (/^09\d{9}$/.test(d)) return d;
    return '';
  }
  function route(a, b) {
    var p = [{ x: px(a.c), y: py(a.r) }];
    if (a.c !== b.c) p.push({ x: px(b.c), y: py(a.r) });
    if (a.r !== b.r) p.push({ x: px(b.c), y: py(b.r) });
    if (p.length === 1) p.push({ x: p[0].x, y: p[0].y });
    return p;
  }
  function plen(p) { var t = 0; for (var i = 1; i < p.length; i++) t += Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y); return t; }
  function pointAt(p, t) {
    var target = plen(p) * t, acc = 0;
    for (var i = 1; i < p.length; i++) {
      var seg = Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y);
      if (acc + seg >= target) { var f = seg ? (target - acc) / seg : 0; return { x: p[i - 1].x + (p[i].x - p[i - 1].x) * f, y: p[i - 1].y + (p[i].y - p[i - 1].y) * f }; }
      acc += seg;
    }
    return { x: p[p.length - 1].x, y: p[p.length - 1].y };
  }
  function pts(p) { return p.map(function (q) { return q.x + ',' + q.y; }).join(' '); }
  function $(id) { return document.getElementById(id); }
  var toastT;
  function toast(msg) { var t = $('toast'); t.textContent = tr(msg); t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 3000); }

  /* ---------- language (English / Tagalog) ----------
     Text is built in English, then localize() swaps it for Tagalog after each render.
     Names of people and places stay as they are. Pangasinan and Ilocano need native speakers to review. */
  var LANG_KEY = 'habalhabal.lang.v1';
  var LANG = load(LANG_KEY, /^(fil|tl)/i.test(navigator.language || '') ? 'tl' : 'en');
  var TL = {
    "Tricycle rides in Pangasinan, tracked end to end": "Mga sakay ng tricycle sa Pangasinan, nasusubaybayan hanggang dulo",
    "Live map": "Live na mapa",
    "Street map of a barangay with pickup spots and riders": "Mapa ng barangay na may mga sakayan at mga drayber",
    "Schematic map, not to scale. Place names are drafts for each town to confirm.": "Hindi eksaktong sukat ang mapa. Mga draft ang pangalan ng lugar na kukumpirmahin ng bawat bayan.",
    "MAIN ROAD": "PANGUNAHING DAAN",
    "Choose where to go": "Piliin kung saan pupunta",
    "Finding a rider": "Naghahanap ng drayber",
    "Rider on the way": "Papunta na ang drayber",
    "Rider has arrived": "Dumating na ang drayber",
    "Trip in progress": "Nasa biyahe",
    "Trip complete": "Tapos na ang biyahe",
    "You are offline": "Offline ka",
    "Online, waiting for requests": "Online, naghihintay ng request",
    "New ride request": "Bagong request ng sakay",
    "Heading to pickup": "Papunta sa sakayan",
    "At pickup": "Nasa sakayan",
    "Collect payment": "Singilin ang bayad",
    "Pickup": "Sakayan",
    "Drop-off": "Babaan",
    "You": "Ikaw",
    "Tricycle (sample drivers for this demo)": "Tricycle (mga sample na drayber para sa demo)",
    "Ride": "Sakay", "My trips": "Mga biyahe ko", "Work": "Trabaho", "Earnings": "Kita",
    "Log out": "Mag-log out", "Town": "Bayan", "Sections": "Mga seksyon", "Language": "Wika",
    "Commuter": "Pasahero", "Rider": "Drayber",
    "Create an account to start taking rides.": "Gumawa ng account para makapagsimulang tumanggap ng sakay.",
    "Create an account to book your first ride.": "Gumawa ng account para makapag-book ng unang sakay.",
    "Log in to continue.": "Mag-log in para magpatuloy.",
    "Check the plate, share your PIN": "Tingnan ang plaka, ibigay ang PIN",
    "Pay the fixed fare": "Bayaran ang takdang pamasahe",
    "Book rides and track your rider on the map.": "Mag-book ng sakay at subaybayan ang drayber sa mapa.",
    "Tricycle drivers accept requests and keep their earnings.": "Tumatanggap ng request ang mga tricycle driver at sila ang nagkakaroon ng kita.",
    "I am a": "Ako ay isang",
    "Continue with Google": "Magpatuloy gamit ang Google",
    "Continue with Facebook": "Magpatuloy gamit ang Facebook",
    "Google and Facebook sign-in are simulated here. No real account is contacted.": "Simulation lang ang Google at Facebook sign-in dito. Walang totoong account na kinokontak.",
    "or use your mobile number": "o gamitin ang mobile number mo",
    "Full name": "Buong pangalan", "Plate number": "Numero ng plaka",
    "Franchise or TODA body number": "Franchise o body number sa TODA",
    "At least 6 characters": "Hindi bababa sa 6 na karakter",
    "Issued by your town": "Inilabas ng inyong bayan",
    "Demo only: passwords are not saved or checked.": "Para sa demo lang: hindi sine-save o chine-check ang password.",
    "Needed to take rides in your town.": "Kailangan para makatanggap ng sakay sa inyong bayan.",
    "Create account": "Gumawa ng account", "Log in": "Mag-log in",
    "Already have an account?": "May account ka na?", "New here?": "Bago ka rito?", "Register": "Mag-register",
    "Never share a GCash PIN or an OTP with anyone, including drivers. This app never asks for them.": "Huwag ibigay ang GCash PIN o OTP kaninuman, kasama ang mga drayber. Hindi ito hinihingi ng app na ito.",
    "Enter a valid mobile number, like 0917 123 4567.": "Maglagay ng tamang mobile number, tulad ng 0917 123 4567.",
    "Enter your full name.": "Ilagay ang buong pangalan mo.",
    "Password needs at least 6 characters.": "Kailangan ng hindi bababa sa 6 na karakter ang password.",
    "Drivers need a tricycle model, a plate number and a franchise or TODA body number.": "Kailangan ng mga drayber ang modelo ng tricycle, numero ng plaka at franchise o body number sa TODA.",
    "That number is already registered. Log in instead.": "Nakarehistro na ang numerong iyan. Mag-log in na lang.",
    "No account with that number. Register first.": "Walang account sa numerong iyan. Mag-register muna.",
    "Enter your password.": "Ilagay ang password mo.",
    "Where to? Pick a pickup spot and a drop-off.": "Saan ang punta? Pumili ng sakayan at babaan.",
    "Riding at night?": "Bibiyahe sa gabi?",
    "Share your trip with someone you trust and wait in a lit, busy place.": "I-share ang biyahe mo sa pinagkakatiwalaan mo at maghintay sa maliwanag at maraming taong lugar.",
    "Tap a place on the map or pick below": "Mag-tap ng lugar sa mapa o pumili sa ibaba",
    "Places": "Mga lugar", "Passengers": "Mga pasahero", "Pay with": "Bayad gamit ang",
    "You approve the payment in GCash after the ride.": "I-aapprove mo ang bayad sa GCash pagkatapos ng biyahe.",
    "Enter the 11-digit mobile number linked to your GCash.": "Ilagay ang 11-digit na mobile number na naka-link sa GCash mo.",
    "Pay the rider in cash at drop-off": "Magbayad ng cash sa drayber pagbaba",
    "Pay with GCash after the ride": "Magbayad gamit ang GCash pagkatapos ng biyahe",
    "Pickup and drop-off are the same place.": "Pareho ang sakayan at babaan.",
    "Set both stops to see distance and fare.": "Itakda ang dalawang stop para makita ang layo at pamasahe.",
    "Sample fare for the demo. Each town's approved fare matrix replaces it.": "Sample na pamasahe para sa demo. Papalitan ito ng aprubadong fare matrix ng bawat bayan.",
    "Request ride": "Mag-request ng sakay",
    "Safety and trusted contact": "Kaligtasan at pinagkakatiwalaang contact",
    "Riders nearby": "Mga drayber sa malapit",
    "Set a pickup to see rider distances.": "Itakda ang sakayan para makita ang layo ng mga drayber.",
    "Nearest": "Pinakamalapit", "At stop": "Nasa stop",
    "You chose a rider. Tap again to switch back to the nearest.": "Pumili ka ng drayber. I-tap ulit para bumalik sa pinakamalapit.",
    "Tap a rider to choose one, or we match the nearest. Riders shown are samples.": "Mag-tap ng drayber para pumili, o ibibigay namin ang pinakamalapit. Mga sample ang mga drayber.",
    "Cancel": "Kanselahin", "Cancel ride": "Kanselahin ang sakay", "Tap again to cancel": "I-tap ulit para kanselahin",
    "Ride progress": "Takbo ng biyahe",
    "Finding": "", "On the way": "", "Riding": "", "Arrived": "",
    "Distance left": "Natitirang layo", "Arriving": "Padating na",
    "Your ride PIN. Share it only after you check the plate.": "Ang ride PIN mo. Ibigay lang pagkatapos mong tingnan ang plaka.",
    "Share trip": "I-share ang biyahe",
    "The plate reads": "Ang plaka ay",
    "The driver matches the name and franchise shown": "Tugma ang drayber sa pangalan at franchise na nakalagay",
    "Only then, tell the driver your PIN": "Saka lang sabihin sa drayber ang PIN mo",
    "Your ride PIN. Keep it private until the plate matches.": "Ang ride PIN mo. Ilihim hanggang tumugma ang plaka.",
    "I am on board": "Nakasakay na ako",
    "Fare to pay": "Babayaran",
    "Salamat po! You have arrived.": "Salamat po! Nakarating na kayo.",
    "Waiting for GCash approval…": "Naghihintay ng approval sa GCash…",
    "No real GCash charge is made.": "Walang totoong singil sa GCash.",
    "Distance": "Layo", "Payment": "Bayad",
    "Rate your rider": "I-rate ang drayber", "Rating": "Rating",
    "Book another ride": "Mag-book ulit",
    "Report a problem or get help": "Mag-report ng problema o humingi ng tulong",
    "Saved in this browser.": "Naka-save sa browser na ito.",
    "Trips": "Mga biyahe",
    "No trips yet. Complete a ride and it shows up here.": "Wala pang biyahe. Kapag natapos mo ang isang sakay, lalabas ito rito.",
    "Clear my history": "Burahin ang history ko",
    "You are online. Requests near you show up here.": "Online ka. Dito lalabas ang mga request sa malapit.",
    "Go online to receive ride requests.": "Mag-online para makatanggap ng request ng sakay.",
    "Rides today": "Sakay ngayon", "Earned today": "Kita ngayon",
    "Waiting for ride requests…": "Naghihintay ng request ng sakay…",
    "Go offline": "Mag-offline", "Go online": "Mag-online",
    "Requests in this demo come from sample commuters. Check the commuter's PIN before you start.": "Mga sample na pasahero ang pinanggagalingan ng request sa demo. Tingnan ang PIN ng pasahero bago magsimula.",
    "Fare": "Pamasahe", "To pickup": "Papuntang sakayan", "Here": "Narito",
    "The commuter's phone number stays private.": "Pribado ang phone number ng pasahero.",
    "Decline": "Tanggihan", "Accept": "Tanggapin", "Cancel job": "Kanselahin ang trabaho",
    "4 digits": "4 na numero",
    "That PIN does not match. Ask the commuter again.": "Hindi tugma ang PIN. Itanong ulit sa pasahero.",
    "Never start the trip without the PIN. It confirms this is the right commuter.": "Huwag magsimula ng biyahe nang walang PIN. Ito ang nagpapatunay na tamang pasahero.",
    "Start trip": "Simulan ang biyahe",
    "Count the cash, then confirm below.": "Bilangin ang cash, saka kumpirmahin sa ibaba.",
    "Cash received": "Natanggap ang cash",
    "Waiting for GCash payment…": "Naghihintay ng GCash payment…",
    "Finish job": "Tapusin ang trabaho",
    "GCash payment received": "Natanggap ang GCash payment",
    "Rides": "Mga sakay", "Total earned": "Kabuuang kita", "Cash collected": "Nakolektang cash", "Paid by GCash": "Binayad sa GCash",
    "No rides yet. Go online and accept a request.": "Wala pang sakay. Mag-online at tumanggap ng request.",
    "Clear my earnings": "Burahin ang kita ko",
    "Safety and help": "Kaligtasan at tulong", "Close": "Isara",
    "Safety and emergency help": "Kaligtasan at tulong sa emergency",
    "In danger? Dial 911": "Nasa panganib? I-dial ang 911",
    "The national emergency number in the Philippines.": "Ang pambansang emergency number sa Pilipinas.",
    "Call 911": "Tawagan ang 911",
    "Share this trip": "I-share ang biyaheng ito", "Copy trip details": "Kopyahin ang detalye ng biyahe",
    "Includes your tricycle, plate and route. It leaves out your ride PIN.": "Kasama ang tricycle, plaka at ruta. Hindi kasama ang ride PIN mo.",
    "Trusted contact": "Pinagkakatiwalaang contact",
    "Name, like Nanay": "Pangalan, tulad ng Nanay",
    "Trusted contact name": "Pangalan ng pinagkakatiwalaang contact",
    "Trusted contact mobile number": "Mobile number ng pinagkakatiwalaang contact",
    "Save contact": "I-save ang contact",
    "Someone you trust to receive your trip details. Saved on this device only.": "Taong pinagkakatiwalaan mong tatanggap ng detalye ng biyahe mo. Sa device na ito lang naka-save.",
    "Report a problem": "Mag-report ng problema", "Reason": "Dahilan", "Save report": "I-save ang report",
    "Unsafe driving": "Mapanganib na pagmamaneho",
    "Asked for more than the fare": "Humingi ng higit sa pamasahe",
    "Rude or threatening": "Bastos o nananakot",
    "Plate or driver did not match": "Hindi tugma ang plaka o drayber",
    "Lost item": "Nawawalang gamit", "Other": "Iba pa",
    "Commuter was rude or threatening": "Bastos o nananakot ang pasahero",
    "Commuter refused to pay": "Tumangging magbayad ang pasahero",
    "Wrong pickup details": "Maling detalye ng sakayan",
    "Nothing here is sent to anyone yet. In the live app, reports go to your town's support team.": "Wala pang ipinapadala kaninuman dito. Sa totoong app, mapupunta ang mga report sa support team ng inyong bayan.",
    "Trip details to copy": "Detalye ng biyahe na kokopyahin",
    "Trusted contact removed": "Naalis ang pinagkakatiwalaang contact",
    "Add a name for your trusted contact.": "Maglagay ng pangalan para sa pinagkakatiwalaang contact.",
    "Pick a reason first.": "Pumili muna ng dahilan.",
    "Report saved on this device. In the live app it goes to your town's support team.": "Na-save ang report sa device na ito. Sa totoong app, mapupunta ito sa support team ng inyong bayan.",
    "You are at the pickup spot.": "Nasa sakayan ka na.",
    "Ride cancelled. No charge.": "Kinansela ang sakay. Walang bayad.",
    "GCash payment confirmed (demo)": "Kumpirmado ang GCash payment (demo)",
    "Trip details copied": "Nakopya ang detalye ng biyahe",
    "Copy was blocked. Select the text to copy it.": "Na-block ang pagkopya. I-select ang text para kopyahin.",
    "GCash payment received (demo)": "Natanggap ang GCash payment (demo)",
    "Job cancelled.": "Kinansela ang trabaho.",
    "Create your account": "Gumawa ng account mo", "Welcome back": "Welcome po ulit",
    "Safe, fixed-fare tricycle rides in Pangasinan.": "Ligtas na tricycle na may takdang pamasahe sa Pangasinan.",
    "Check the plate": "Tingnan ang plaka", "Share your PIN": "Ibigay ang PIN", "Pay cash or GCash": "Cash o GCash ang bayad",
    "Mobile number": "Numero ng mobile", "Password": "Password", "Show": "Ipakita", "Hide": "Itago",
    "Log in or register": "Mag-log in o mag-register", "English": "English", "Tagalog": "Tagalog",
    "just looking?": "titingin lang?", "Try as commuter": "Subukan bilang pasahero", "Try as rider": "Subukan bilang drayber",
    "Weak. Add more characters.": "Mahina. Dagdagan pa ang mga character.",
    "Okay. A few more characters or capitals make it stronger.": "Puwede na. Dagdagan ng character o malaking titik para lumakas.",
    "Strong password.": "Matibay na password.", "Use at least 6 characters.": "Gumamit ng hindi bababa sa 6 na character.",
    "Tricycle": "Tricycle", "Enter your tricycle model.": "Ilagay ang modelo ng tricycle mo.", "Enter your plate number.": "Ilagay ang numero ng plaka mo.",
    "Enter your franchise or TODA body number.": "Ilagay ang franchise o body number mo sa TODA.",
    "Demo account. Nothing here is real.": "Demo account. Walang totoo rito.",
    "Search a place, school, church or barangay": "Maghanap ng lugar, paaralan, simbahan o barangay",
    "Search places": "Maghanap ng lugar", "Clear search": "I-clear ang hanap", "Other towns": "Ibang bayan",
    "Set as pickup": "Gawing sakayan", "Set as drop-off": "Gawing babaan",
    "No places match. Try a barangay, school, market or church.": "Walang tugma. Subukan ang barangay, paaralan, palengke o simbahan.",
    "Recent drop-offs": "Mga huling babaan", "All places": "Lahat ng lugar", "Average fare": "Karaniwang pamasahe", "Spent": "Nagastos",
    "You are online": "Online ka", "You are offline": "Offline ka", "Commuters cannot see you.": "Hindi ka makikita ng mga pasahero.",
    "Waiting for ride requests…": "Naghihintay ng request ng sakay…", "Last 7 days": "Nakaraang 7 araw", "Earnings, last 7 days": "Kita, nakaraang 7 araw",
    "Pickup spots": "Mga sakayan", "Starting fare": "Panimulang pamasahe", "Fare guide": "Gabay sa pamasahe",
    "Pilot area. Place names are drafts for the town to confirm.": "Pilot na lugar. Mga draft ang pangalan ng lugar na kukumpirmahin ng bayan.",
    "Each extra passenger": "Bawat dagdag na pasahero", "Sample fares for the demo. The approved fare matrix replaces them.": "Sample na pamasahe para sa demo. Papalitan ito ng aprubadong fare matrix.",
    "Rider checklist": "Checklist ng drayber", "Ride safely": "Sumakay nang ligtas",
    "Show your plate and franchise number.": "Ipakita ang plaka at franchise number mo.", "Ask for the ride PIN before you start.": "Hingin ang PIN ng sakay bago magsimula.",
    "Keep small change ready for cash fares.": "Maghanda ng barya para sa cash na bayad.", "Never ask for a GCash PIN or an OTP.": "Huwag kailanman humingi ng GCash PIN o OTP.",
    "Check the plate matches the app.": "Tiyaking tugma ang plaka sa app.", "Share the PIN only after checking the plate.": "Ibigay lang ang PIN pagkatapos tingnan ang plaka.",
    "Share your trip with someone you trust.": "I-share ang biyahe sa taong pinagkakatiwalaan mo.", "The fare is fixed. Do not pay more.": "Takda ang pamasahe. Huwag magbayad nang higit.",
    "In an emergency": "Sa oras ng emergency", "Call 911 for police, fire or medical help.": "Tumawag sa 911 para sa pulis, bumbero o medikal na tulong.",
    "Open safety and contacts": "Buksan ang kaligtasan at contacts",
    "Know your rider": "Kilalanin ang drayber", "See the name, plate and rating before you ride.": "Makita ang pangalan, plaka at rating bago sumakay.",
    "Fixed, fair fares": "Takda at patas na pamasahe", "You see the fare before you book. No haggling.": "Makikita mo ang pamasahe bago mag-book. Walang tawaran.",
    "Made for Pangasinan": "Para sa Pangasinan", "Franchised tricycles from your local TODA.": "Mga tricycle na may franchise mula sa TODA ng bayan mo.",
    "Pangasinan pilot · Demo version": "Pilot sa Pangasinan · Demo na bersyon",
    "Fares, places and sign-in are samples. Not a real booking service yet.": "Sample lang ang pamasahe, lugar at sign-in. Hindi pa ito totoong booking service.",
    "Simple": "Simple", "Street": "Kalye", "Map view": "Uri ng mapa", "Show my location": "Ipakita ang lokasyon ko",
    "Street map needs an internet connection.": "Kailangan ng internet para sa mapa ng kalye.", "Location is not available here.": "Hindi available ang lokasyon dito.",
    "Street tiles cannot load in this preview. Download the project and open it on a web host to see real streets.": "Hindi ma-load ang mapa ng kalye sa preview na ito. I-download ang project at buksan sa web host para makita ang totoong kalye.",
    "Finish or cancel the ride to change town": "Tapusin o kanselahin muna ang sakay para magpalit ng bayan"
  };
  var TLX = [
    [/^(.+) · Switch town and (set as pickup|set as drop-off)$/, function (m) { return m[1] + ' · Magpalit ng bayan at ' + (m[2] === 'set as pickup' ? 'gawing sakayan' : 'gawing babaan'); }],
    [/^Daily earnings for the last 7 days, total ₱(\d+)$/, function (m) { return 'Kita kada araw sa nakaraang 7 araw, kabuuang ₱' + m[1]; }],
    [/^Welcome back, (.+)!$/, function (m) { return 'Welcome po ulit, ' + m[1] + '!'; }],
    [/^Welcome, (.+)!$/, function (m) { return 'Maligayang pagdating, ' + m[1] + '!'; }],
    [/^Signed in with (.+) \(demo, no real account contacted\)$/, function (m) { return 'Naka-sign in gamit ang ' + m[1] + ' (demo, walang totoong account na kinontak)'; }],
    [/^Showing (.+) \(draft place list\)$/, function (m) { return 'Ipinapakita ang ' + m[1] + ' (draft na listahan ng lugar)'; }],
    [/^(.+) is at your pickup\.$/, function (m) { return 'Nasa sakayan mo na si ' + m[1] + '.'; }],
    [/^Copied\. Send it to (.+) in your messaging app\.$/, function (m) { return 'Nakopya. Ipadala ito kay ' + m[1] + ' sa messaging app mo.'; }],
    [/^Job saved\. You earned ₱(\d+)\.$/, function (m) { return 'Na-save ang trabaho. Kumita ka ng ₱' + m[1] + '.'; }],
    [/^Thanks for rating (.+)$/, function (m) { return 'Salamat sa pag-rate kay ' + m[1]; }],
    [/^Trusted contact saved: (.+)$/, function (m) { return 'Na-save ang pinagkakatiwalaang contact: ' + m[1]; }],
    [/^Looking for a rider near (.+)$/, function (m) { return 'Naghahanap ng drayber malapit sa ' + m[1]; }],
    [/^On the way to (.+)$/, function (m) { return 'Papunta sa ' + m[1]; }],
    [/^Ask (.+) for the ride PIN$/, function (m) { return 'Hingin kay ' + m[1] + ' ang ride PIN'; }],
    [/^· about (\d+) min$/, function (m) { return '· mga ' + m[1] + ' min'; }],
    [/^Spent · (.+)$/, function (m) { return 'Nagastos · ' + m[1]; }],
    [/^(.+) · ([\d.]+ km) · (.+) · (Cash|GCash)( \(paid\))?(?: · (★+))?$/, function (m) { return m[1] + ' · ' + m[2] + ' · ' + m[3] + ' · ' + m[4] + (m[5] ? ' (bayad na)' : '') + (m[6] ? ' · ' + m[6] : ''); }],
    [/^(.+) · ([\d.]+) ★ · (\d+) trips$/, function (m) { return m[1] + ' · ' + m[2] + ' ★ · ' + m[3] + ' biyahe'; }],
    [/^([\d.]+) ★ · (\d+) trips · (.+)$/, function (m) { return m[1] + ' ★ · ' + m[2] + ' biyahe · ' + m[3]; }],
    [/^Franchise no\. (\S+) \(sample\)$/, function (m) { return 'Franchise no. ' + m[1] + ' (sample lang)'; }],
    [/^(Commuter|Rider) · (.+)$/, function (m) { return tr(m[1]) + ' · ' + m[2]; }],
    [/^Pay ₱(\d+) in cash$/, function (m) { return 'Magbayad ng ₱' + m[1] + ' cash'; }],
    [/^Hand exactly this amount to (.+)\. The fare was fixed before the ride\.$/, function (m) { return 'Iabot ang eksaktong halagang ito kay ' + m[1] + '. Takda na ang pamasahe bago ang biyahe.'; }],
    [/^Paid ₱(\d+) with GCash$/, function (m) { return 'Nabayaran na ang ₱' + m[1] + ' sa GCash'; }],
    [/^Ref (\S+) · demo, no real money moved$/, function (m) { return 'Ref ' + m[1] + ' · demo, walang totoong pera na nailipat'; }],
    [/^Approve ₱(\d+) in your GCash app \(simulated\)\.$/, function (m) { return 'I-approve ang ₱' + m[1] + ' sa GCash app mo (simulation).'; }],
    [/^Pay ₱(\d+) with GCash$/, function (m) { return 'Bayaran ang ₱' + m[1] + ' gamit ang GCash'; }],
    [/^(\d) stars?$/, function (m) { return m[1] + ' bituin'; }],
    [/^The fare was fixed before the ride\. Never pay more than ₱(\d+)\.$/, function (m) { return 'Takda na ang pamasahe bago ang biyahe. Huwag magbayad ng higit sa ₱' + m[1] + '.'; }],
    [/^([\d.]+ km) trip · (\d+) passengers?( · collect cash on arrival| · paid through GCash)$/, function (m) { return m[1] + ' na biyahe · ' + m[2] + ' pasahero' + (/cash/.test(m[3]) ? ' · kolektahin ang cash pagdating' : ' · bayad sa GCash'); }],
    [/^Collect ₱(\d+) in cash$/, function (m) { return 'Kolektahin ang ₱' + m[1] + ' cash'; }],
    [/^(.+) is approving ₱(\d+) \(simulated\)\.$/, function (m) { return 'Ina-approve ni ' + m[1] + ' ang ₱' + m[2] + ' (simulation).'; }],
    [/^₱(\d+) from (.+) · demo, no real money moved$/, function (m) { return '₱' + m[1] + ' mula kay ' + m[2] + ' · demo, walang totoong pera na nailipat'; }],
    [/^(.+) · Franchise (\S+)$/, function (m) { return m[1] + ' · Franchise ' + m[2]; }]
  ];
  function tr(s) {
    if (LANG !== 'tl' || !s) return s;
    var k = s.trim(); if (!k) return s;
    var at = s.indexOf(k), lead = s.slice(0, at), trail = s.slice(at + k.length);
    if (Object.prototype.hasOwnProperty.call(TL, k)) return lead + TL[k] + trail;
    for (var i = 0; i < TLX.length; i++) { var m = k.match(TLX[i][0]); if (m) return lead + TLX[i][1](m) + trail; }
    return s;
  }
  function localize() {
    document.documentElement.lang = LANG === 'tl' ? 'fil' : 'en';
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName; return (p === 'SCRIPT' || p === 'STYLE') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    }), n, nodes = [];
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (n) {
      var src = n.__en !== undefined ? n.__en : n.nodeValue, v = tr(src);
      if (v !== src) { if (n.__en === undefined) n.__en = src; if (n.nodeValue !== v) n.nodeValue = v; }
      else if (n.__en !== undefined && n.nodeValue !== n.__en) n.nodeValue = n.__en;
    });
    Array.prototype.forEach.call(document.body.querySelectorAll('[placeholder],[aria-label],[title]'), function (el) {
      ['placeholder', 'aria-label', 'title'].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var key = '__en_' + a, cur = el.getAttribute(a), src = el[key] !== undefined ? el[key] : cur, v = tr(src);
        if (v !== src) { if (el[key] === undefined) el[key] = src; if (cur !== v) el.setAttribute(a, v); }
        else if (el[key] !== undefined && cur !== el[key]) el.setAttribute(a, el[key]);
      });
    });
  }

  /* ---------- state ---------- */
  var user = null, tab = 'ride';
  var A = { mode: 'login', role: 'commuter', err: '', errs: {}, showPw: false, vals: { name: '', mobile: '', pw: '', bike: '', plate: '', franchise: '' } };
  var S, R;
  function freshS() {
    return {
      phase: 'idle', pickup: PLACES[0], drop: PLACES[1], active: 'pickup', pax: 1, pay: 'Cash', gcashNo: user && user.mobile || '',
      q: '', pick: null, rider: null, live: null, approach: null, remaining: 0, total: 0, prog: 0, pin: '', current: null, shareText: '', paying: false, cc: false
    };
  }
  function freshR() {
    return { online: false, phase: 'offline', req: null, node: { c: 1, r: 2 }, live: null, approach: null, remaining: 0, total: 0, prog: 0, paid: false, pinErr: false };
  }
  S = freshS(); R = freshR();
  function cur() { return user && user.role === 'rider' ? R : S; }
  var anim = null, timer = null;
  function stopAll() { clearTimeout(timer); anim = null; }

  /* ---------- static map ---------- */
  var FIELDS = { '0,0': 1, '2,0': 1, '4,1': 1, '5,2': 1, '0,3': 1, '3,3': 1 };
  function buildMap() {
    var s = '<defs><pattern id="stripes" width="8" height="8" patternUnits="userSpaceOnUse"><rect class="fieldbg" width="8" height="8"/><path class="fieldline" d="M0 4H8"/></pattern></defs>';
    s += '<rect class="land" width="' + W + '" height="' + H + '"/>';
    var r, c, i;
    for (r = -1; r <= ROWS - 1; r++) for (c = -1; c <= COLS - 1; c++) {
      var x = px(c) + 9, y = py(r) + 9, w = DX - 18, h = DY - 18;
      if (FIELDS[c + ',' + r]) s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="url(#stripes)"/>';
      else {
        s += '<rect class="block" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4"/>';
        if ((c + r) % 2 === 0) for (i = 0; i < 3; i++) s += '<rect class="house" x="' + (x + 6 + i * 14) + '" y="' + (y + 8 + (i % 2) * 14) + '" width="10" height="9" rx="1.5"/>';
      }
    }
    var lines = '';
    for (r = 0; r < ROWS; r++) lines += '<line class="@ ' + (r === 2 ? 'main' : '') + '" x1="0" x2="' + W + '" y1="' + py(r) + '" y2="' + py(r) + '"/>';
    for (c = 0; c < COLS; c++) lines += '<line class="@" x1="' + px(c) + '" x2="' + px(c) + '" y1="0" y2="' + H + '"/>';
    s += lines.replace(/@/g, 'casing') + lines.replace(/@/g, 'road');
    s += '<text class="roadlabel" x="' + (px(2) + 32) + '" y="' + (py(2) + 3) + '">MAIN ROAD</text>';
    PLACES.forEach(function (p) {
      s += '<g class="place" data-act="place" data-id="' + p.id + '" tabindex="0" role="button" aria-label="' + p.name + '">' +
        '<circle cx="' + px(p.c) + '" cy="' + py(p.r) + '" r="20" fill="transparent"/>' +
        '<circle class="dot" cx="' + px(p.c) + '" cy="' + py(p.r) + '" r="6"/>' +
        '<text class="lbl" x="' + px(p.c) + '" y="' + (py(p.r) + 22) + '">' + p.short + '</text></g>';
    });
    s += '<g id="dyn"></g>';
    $('map').innerHTML = s;
  }
  function pinSvg(p, kind) {
    var x = px(p.c), y = py(p.r);
    if (kind === 'pick') return '<g class="pin pick" transform="translate(' + x + ' ' + y + ')"><circle class="halo" r="16"/><circle class="core" r="8"/></g>';
    return '<g class="pin drop" transform="translate(' + x + ' ' + y + ')"><rect class="core" x="-9" y="-9" width="18" height="18" rx="4"/></g>';
  }
  function markerSvg(pos, ini, id, sel, act) {
    return '<g class="rider"' + (act ? ' data-act="selrider" data-id="' + id + '"' : '') + ' transform="translate(' + pos.x.toFixed(1) + ' ' + pos.y.toFixed(1) + ')">' +
      (sel ? '<circle class="sel" r="17"/>' : '') + '<circle class="body" r="11"/><text class="rl" dy="4.2">' + esc(ini) + '</text></g>';
  }
  /* ---------- street map (Leaflet + OpenStreetMap) ---------- */
  var TOWNC = { mangaldan: [16.0700, 120.4033], sanfabian: [16.1200, 120.4040], manaoag: [16.0430, 120.4850], dagupan: [16.0433, 120.3339], mapandan: [16.0236, 120.4528] };
  var MAPMODE = load('habalhabal.mapmode.v1', 'schematic'), LM = null, LG = null, lmTown = null, lmLast = 0, lmKey = '', myLoc = null;
  /* Demo geometry: the simulated grid (480x352 px, 64 px = 0.3 km) is laid over the town centre.
     Replace each place's x/y with real latitude/longitude before launch. */
  function geoPt(pt) { var c = TOWNC[TOWN]; return [c[0] + (176 - pt.y) * 0.0148 / 352, c[1] + (pt.x - 240) * 0.021 / 480]; }
  function placePt(p) { return { x: px(p.c), y: py(p.r) }; }
  function setMapMode(m) { MAPMODE = m; save('habalhabal.mapmode.v1', m); applyMapMode(); }
  function applyMapMode() {
    var st = MAPMODE === 'street';
    if (st && !window.L) { MAPMODE = 'schematic'; st = false; toast(tr('Street map needs an internet connection.')); }
    $('map').toggleAttribute('hidden', st); $('lmap').hidden = !st; $('locbtn').hidden = !st;
    if (!st) $('lmapnote').hidden = true;
    Array.prototype.forEach.call(document.querySelectorAll('[data-act="mapmode"]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === MAPMODE)); });
    if (st) { initLM(); syncStreet(true); }
  }
  function initLM() {
    if (!LM) {
      LM = L.map('lmap', { zoomControl: false, attributionControl: true }); L.control.zoom({ position: 'bottomright' }).addTo(LM);
      var tl = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' }).addTo(LM);
      tl.on('tileerror', function () { $('lmapnote').hidden = false; });
      tl.on('tileload', function () { $('lmapnote').hidden = true; });
      LG = L.layerGroup().addTo(LM);
    }
    if (lmTown !== TOWN) { LM.setView(TOWNC[TOWN], 15); lmTown = TOWN; lmKey = ''; }
    setTimeout(function () { LM.invalidateSize(); }, 0);
  }
  function gIcon(cls, txt) { return L.divIcon({ className: 'gicon', html: '<span class="' + cls + '">' + (txt || '') + '</span>', iconSize: [28, 28], iconAnchor: [14, 14] }); }
  function syncStreet(force) {
    if (MAPMODE !== 'street' || !LM || !user) return;
    var now = performance.now(); if (!force && now - lmLast < 90) return; lmLast = now;
    LG.clearLayers();
    var focus = [], follow = null, ph;
    PLACES.forEach(function (p) {
      var m = L.circleMarker(geoPt(placePt(p)), { radius: 5, weight: 2, color: '#14221b', fillColor: '#fff', fillOpacity: 1 }).addTo(LG);
      m.bindTooltip(p.short, { direction: 'top', offset: [0, -6] });
      if (user.role === 'commuter') m.on('click', function () { setPlace(p.id); });
    });
    function line(arr, cls) { L.polyline(arr.map(geoPt), { color: cls === 'appr' ? '#f4b400' : '#0a7558', weight: cls === 'appr' ? 4 : 5, dashArray: cls === 'appr' ? '2 8' : null, opacity: .9, lineCap: 'round' }).addTo(LG); }
    function pin(p, kind) { var g = geoPt(placePt(p)); L.marker(g, { icon: gIcon('gpin ' + kind), interactive: false }).addTo(LG); focus.push(g); }
    if (user.role === 'rider') {
      var q = R.req; ph = 'r' + R.phase;
      if (q) {
        line(route(q.pickup, q.drop), 'plan'); if (R.phase === 'toPickup' && R.approach) line(R.approach, 'appr');
        if (R.phase === 'offer' || R.phase === 'toPickup' || R.phase === 'atPickup') pin(q.pickup, 'pick');
        pin(q.drop, 'drop');
      }
      var me = R.live || { x: px(R.node.c), y: py(R.node.r) }, mg = geoPt(me);
      L.marker(mg, { icon: gIcon('grider me', esc(user.name.charAt(0).toUpperCase())), interactive: false }).addTo(LG); focus.push(mg);
      if (R.live && (R.phase === 'toPickup' || R.phase === 'trip')) follow = mg;
    } else {
      ph = 'c' + S.phase;
      var valid = S.pickup && S.drop && S.pickup.id !== S.drop.id;
      if (valid && S.phase !== 'done') line(route(S.pickup, S.drop), 'plan');
      if (S.phase === 'enroute' && S.approach) line(S.approach, 'appr');
      if (S.pickup) pin(S.pickup, 'pick');
      if (S.drop && S.drop.id !== (S.pickup && S.pickup.id)) pin(S.drop, 'drop');
      RIDERS.forEach(function (r) {
        var mine = S.rider && S.rider.id === r.id && S.phase !== 'idle' && S.phase !== 'done';
        var pos = (S.rider && S.rider.id === r.id && S.live) ? S.live : { x: px(r.c), y: py(r.r) }, g = geoPt(pos);
        L.marker(g, { icon: gIcon('grider' + (mine || (S.phase === 'idle' && S.pick === r.id) ? ' sel' : ''), r.ini), interactive: false, zIndexOffset: mine ? 1000 : 0 }).addTo(LG);
        if (mine) { focus.push(g); if (S.live) follow = g; }
      });
    }
    if (myLoc) L.circleMarker(myLoc, { radius: 8, weight: 3, color: '#fff', fillColor: '#1f7ae0', fillOpacity: 1 }).addTo(LG);
    if (lmKey !== ph && focus.length > 1) { lmKey = ph; LM.fitBounds(L.latLngBounds(focus), { padding: [40, 40], maxZoom: 17 }); }
    else if (follow && !LM.getBounds().pad(-0.2).contains(follow)) LM.panTo(follow, { animate: true });
  }
  function locate() {
    if (!navigator.geolocation) { toast(tr('Location is not available here.')); return; }
    navigator.geolocation.getCurrentPosition(function (pos) { myLoc = [pos.coords.latitude, pos.coords.longitude]; if (LM) { LM.setView(myLoc, 16); syncStreet(true); } },
      function () { toast(tr('Location is not available here.')); }, { enableHighAccuracy: true, timeout: 8000 });
  }
  function drawDyn() {
    var h = '';
    if (user && user.role === 'rider') {
      var q = R.req;
      if (q) {
        h += '<polyline class="rt plan' + ((R.phase === 'trip' || R.phase === 'collect') ? ' on' : '') + '" points="' + pts(route(q.pickup, q.drop)) + '"/>';
        if (R.phase === 'toPickup' && R.approach) h += '<polyline class="rt appr" points="' + pts(R.approach) + '"/>';
        if (R.phase === 'offer' || R.phase === 'toPickup' || R.phase === 'atPickup') h += pinSvg(q.pickup, 'pick');
        h += pinSvg(q.drop, 'drop');
      }
      h += markerSvg(R.live || { x: px(R.node.c), y: py(R.node.r) }, user.name.charAt(0).toUpperCase(), 'me', R.online, false);
    } else {
      var valid = S.pickup && S.drop && S.pickup.id !== S.drop.id;
      if (valid && S.phase !== 'done') h += '<polyline class="rt plan' + (S.phase === 'ontrip' ? ' on' : '') + '" points="' + pts(route(S.pickup, S.drop)) + '"/>';
      if (S.phase === 'enroute' && S.approach) h += '<polyline class="rt appr" points="' + pts(S.approach) + '"/>';
      if (S.pickup) h += pinSvg(S.pickup, 'pick');
      if (S.drop && S.drop.id !== (S.pickup && S.pickup.id)) h += pinSvg(S.drop, 'drop');
      RIDERS.forEach(function (r) {
        var pos = (S.rider && S.rider.id === r.id && S.live) ? S.live : { x: px(r.c), y: py(r.r) };
        var sel = (S.phase === 'idle' && S.pick === r.id) || (S.rider && S.rider.id === r.id && S.phase !== 'idle' && S.phase !== 'done');
        h += markerSvg(pos, r.ini, r.id, sel, true);
      });
    }
    $('dyn').innerHTML = h;
    syncStreet();
  }

  /* ---------- auth ---------- */
  function pwScore(p) { var n = 0; if (p.length >= 6) n++; if (p.length >= 10 || (/[a-z]/.test(p) && /[A-Z]/.test(p))) n++; if (/\d/.test(p) && /[^\w\s]|[A-Z]/.test(p) && p.length >= 8) n++; return p ? Math.max(1, n) : 0; }
  function updatePw() {
    var m = $('pwMeter'), h = $('pwHint'); if (!m) return;
    var sc = pwScore(A.vals.pw || ''); m.firstChild.className = sc ? 's' + sc : ''; m.firstChild.style.width = (sc * 33.4) + '%';
    h.textContent = tr(['Use at least 6 characters.', 'Weak. Add more characters.', 'Okay. A few more characters or capitals make it stronger.', 'Strong password.'][sc ? sc : 0]);
  }
  function fld(key, label, opts, hint) {
    var E = A.errs, e = E[key], id = 'f_' + key;
    return '<label class="field"><span>' + label + '</span><input id="' + id + '" data-val="' + key + '" ' + opts + ' value="' + esc(A.vals[key] || '') + '"' + (e ? ' aria-invalid="true" aria-describedby="e_' + key + '"' : '') + '>' +
      (e ? '<small class="ferr" id="e_' + key + '" role="alert">' + esc(e) + '</small>' : (hint ? '<small>' + hint + '</small>' : '')) + '</label>';
  }
  function viewAuth() {
    var reg = A.mode === 'register', rd = A.role === 'rider', E = A.errs;
    var h = '<div class="authhero"><h1>' + (reg ? 'Create your account' : 'Welcome back') + '</h1><p class="sub">Safe, fixed-fare tricycle rides in Pangasinan.</p>' +
      '<ul class="feat"><li><b>Know your rider</b><span>See the name, plate and rating before you ride.</span></li><li><b>Fixed, fair fares</b><span>You see the fare before you book. No haggling.</span></li><li><b>Made for Pangasinan</b><span>Franchised tricycles from your local TODA.</span></li></ul>' +
      '<div class="perks"><span>Check the plate</span><span>Share your PIN</span><span>Pay cash or GCash</span></div></div>';
    h += '<div class="card authcard">';
    h += '<div class="seg wide" role="group" aria-label="Log in or register"><button type="button" data-act="authmode" data-v="login" aria-pressed="' + (!reg) + '">Log in</button><button type="button" data-act="authmode" data-v="register" aria-pressed="' + reg + '">Register</button></div>';
    if (reg) h += '<div class="roles" role="group" aria-label="I am a">' +
      '<button class="role" type="button" data-act="role" data-v="commuter" aria-pressed="' + (!rd) + '"><strong>Commuter</strong><span>Book rides and track your rider on the map.</span></button>' +
      '<button class="role" type="button" data-act="role" data-v="rider" aria-pressed="' + rd + '"><strong>Rider</strong><span>Tricycle drivers accept requests and keep their earnings.</span></button></div>';
    if (A.err) h += '<div class="err" role="alert">' + esc(A.err) + '</div>';
    h += '<button class="btn social" type="button" data-act="social" data-p="Google">Continue with Google</button>' +
      '<button class="btn social" type="button" data-act="social" data-p="Facebook">Continue with Facebook</button>' +
      '<p class="note"><span class="demo">Demo</span> Google and Facebook sign-in are simulated here. No real account is contacted.</p>' +
      '<div class="divider">or use your mobile number</div>';
    h += '<form id="authForm" novalidate>';
    if (reg) h += fld('name', 'Full name', 'autocomplete="name" placeholder="Juan Dela Cruz"');
    h += fld('mobile', 'Mobile number', 'inputmode="tel" autocomplete="tel" placeholder="0917 123 4567"');
    h += '<div class="field"><label for="pw"><span>Password</span></label><div class="pwrow"><input id="pw" data-val="pw" type="' + (A.showPw ? 'text' : 'password') + '" autocomplete="' + (reg ? 'new-password' : 'current-password') + '" placeholder="At least 6 characters" value="' + esc(A.vals.pw || '') + '"' + (E.pw ? ' aria-invalid="true" aria-describedby="e_pw"' : '') + '>' +
      '<button type="button" data-act="pwtoggle" aria-pressed="' + !!A.showPw + '">' + (A.showPw ? 'Hide' : 'Show') + '</button></div>';
    if (reg) h += '<div class="meter" id="pwMeter" aria-hidden="true"><i></i></div><small id="pwHint">Use at least 6 characters.</small>';
    h += (E.pw ? '<small class="ferr" id="e_pw" role="alert">' + esc(E.pw) + '</small>' : '<small>Demo only: passwords are not saved or checked.</small>') + '</div>';
    if (reg && rd) h += '<div class="two">' + fld('bike', 'Tricycle', 'placeholder="Honda TMX 155 tricycle"') + fld('plate', 'Plate number', 'placeholder="NDC 4821"') + '</div>' +
      fld('franchise', 'Franchise or TODA body number', 'placeholder="Issued by your town"', 'Needed to take rides in your town.');
    h += '<button class="btn" type="submit">' + (reg ? 'Create account' : 'Log in') + '</button></form>';
    h += '<div class="divider">just looking?</div><div class="demos"><button class="btn ghost" type="button" data-act="demo" data-v="commuter">Try as commuter</button><button class="btn ghost" type="button" data-act="demo" data-v="rider">Try as rider</button></div>';
    h += '</div>';
    h += '<p class="note" style="text-align:center">Never share a GCash PIN or an OTP with anyone, including drivers. This app never asks for them.</p>';
    return h;
  }
  function authErr(m) { A.err = m; renderAuth(); var f = document.querySelector('.err'); if (f) f.scrollIntoView({ block: 'nearest' }); }
  function renderAuth() { $('auth').innerHTML = viewAuth(); updatePw(); localize(); }
  function submitAuth() {
    var v = A.vals, mobile = normMobile(v.mobile), pw = v.pw || '', E = {}, reg = A.mode === 'register';
    A.err = '';
    if (!mobile) E.mobile = 'Enter a valid mobile number, like 0917 123 4567.';
    if (reg && !v.name.trim()) E.name = 'Enter your full name.';
    if (reg && pw.length < 6) E.pw = 'Password needs at least 6 characters.';
    if (!reg && !pw) E.pw = 'Enter your password.';
    if (reg && A.role === 'rider') {
      if (!v.bike.trim()) E.bike = 'Enter your tricycle model.';
      if (!v.plate.trim()) E.plate = 'Enter your plate number.';
      if (!v.franchise.trim()) E.franchise = 'Enter your franchise or TODA body number.';
    }
    if (!Object.keys(E).length) {
      if (reg && ACC.some(function (a) { return a.mobile === mobile; })) E.mobile = 'That number is already registered. Log in instead.';
      if (!reg && !ACC.some(function (a) { return a.mobile === mobile; })) E.mobile = 'No account with that number. Register first.';
    }
    A.errs = E;
    if (Object.keys(E).length) {
      renderAuth(); var bad = document.querySelector('[aria-invalid="true"]'); if (bad) bad.focus(); return;
    }
    if (reg) {
      var acc = { id: 'u' + Date.now(), name: v.name.trim(), mobile: mobile, role: A.role, provider: 'Mobile', bike: v.bike.trim(), plate: v.plate.trim().toUpperCase(), franchise: v.franchise.trim() };
      ACC.push(acc); save(ACC_KEY, ACC); signIn(acc, 'Welcome, ' + acc.name.split(' ')[0] + '!');
    } else {
      var found = ACC.filter(function (a) { return a.mobile === mobile; })[0];
      signIn(found, 'Welcome back, ' + found.name.split(' ')[0] + '!');
    }
  }
  function demoLogin(role) {
    var id = 'demo-' + role, acc = ACC.filter(function (a) { return a.id === id; })[0];
    if (!acc) { acc = { id: id, name: role === 'rider' ? 'Mang Ben Soriano' : 'Ana Reyes', mobile: '', role: role, provider: 'Demo', bike: 'Honda TMX 155 tricycle', plate: 'NDC 4821', franchise: 'Sample 0042' }; ACC.push(acc); save(ACC_KEY, ACC); }
    signIn(acc, 'Demo account. Nothing here is real.');
  }
  function social(provider) {
    var v = A.vals, name = v.name.trim() || (provider === 'Google' ? 'Juan Dela Cruz' : 'Maria Santos');
    var acc = ACC.filter(function (a) { return a.provider === provider && a.name === name && a.role === A.role; })[0];
    if (!acc) {
      acc = { id: 'u' + Date.now(), name: name, mobile: '', role: A.role, provider: provider, bike: v.bike.trim() || 'Honda TMX 155 tricycle', plate: (v.plate.trim() || 'NDC 4821').toUpperCase(), franchise: v.franchise.trim() || 'Sample 0042' };
      ACC.push(acc); save(ACC_KEY, ACC);
    }
    signIn(acc, 'Signed in with ' + provider + ' (demo, no real account contacted)');
  }
  function signIn(acc, msg) {
    stopAll(); user = acc; save(SES_KEY, acc.id); tab = 'ride'; A.err = ''; A.errs = {}; A.vals.pw = ''; S = freshS(); R = freshR(); render(); toast(msg);
  }
  function logout() {
    stopAll(); user = null; save(SES_KEY, null); S = freshS(); R = freshR(); A.err = ''; A.errs = {}; render();
  }

  /* ---------- header ---------- */
  function townSelect() {
    var locked = !!user && (user.role === 'rider' ? ['offer', 'toPickup', 'atPickup', 'trip', 'collect'].indexOf(R.phase) >= 0 : S.phase !== 'idle');
    return '<label class="townsel"><span class="sr">Town</span><select id="townSel"' + (locked ? ' disabled title="Finish or cancel the ride to change town"' : '') + '>' +
      Object.keys(TOWNS).map(function (k) { return '<option value="' + k + '"' + (k === TOWN ? ' selected' : '') + '>' + TOWNS[k].name + '</option>'; }).join('') + '</select></label>';
  }
  function langToggle() {
    return '<div class="langsel seg" role="group" aria-label="Language">' +
      '<button data-act="lang" data-v="en" aria-pressed="' + (LANG === 'en') + '" aria-label="English">EN</button>' +
      '<button data-act="lang" data-v="tl" aria-pressed="' + (LANG === 'tl') + '" aria-label="Tagalog">TL</button></div>';
  }
  function setTown(id) {
    if (!TOWNS[id] || id === TOWN) return;
    stopAll(); TOWN = id; save(TOWN_KEY, id); PLACES = TOWNS[id].places; RIDERS = freshRiders();
    S = freshS(); R = freshR(); buildMap(); if (LM) { LM.setView(TOWNC[TOWN], 15); lmTown = TOWN; lmKey = ''; } render(); toast('Showing ' + TOWNS[id].name + ' (draft place list)');
  }
  function sideHtml() {
    if (!user) return '';
    var rd = user.role === 'rider', t = TOWNS[TOWN];
    var h = '<section class="card sidecard"><h3>' + esc(t.name) + '</h3><div class="facts"><div><b>' + PLACES.length + '</b><span>Pickup spots</span></div><div><b>' + RIDERS.length + '</b><span>Riders nearby</span></div><div><b>₱' + fareFor(1, 1) + '</b><span>Starting fare</span></div></div>' +
      '<p class="note">Pilot area. Place names are drafts for the town to confirm.</p></section>';
    h += '<section class="card sidecard"><h3>Fare guide</h3><dl class="fares">' + [1, 2, 3].map(function (k) { return '<dt>' + k + ' km</dt><dd>₱' + fareFor(k, 1) + '</dd>'; }).join('') + '<dt>Each extra passenger</dt><dd>+₱10</dd></dl><p class="note">Sample fares for the demo. The approved fare matrix replaces them.</p></section>';
    h += '<section class="card sidecard"><h3>' + (rd ? 'Rider checklist' : 'Ride safely') + '</h3><ul class="checks">' + (rd ?
      ['Show your plate and franchise number.', 'Ask for the ride PIN before you start.', 'Keep small change ready for cash fares.', 'Never ask for a GCash PIN or an OTP.'] :
      ['Check the plate matches the app.', 'Share the PIN only after checking the plate.', 'Share your trip with someone you trust.', 'The fare is fixed. Do not pay more.']).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></section>';
    h += '<section class="card sidecard help"><h3>In an emergency</h3><p class="note">Call 911 for police, fire or medical help.</p><button class="btn ghost" data-act="safety">Open safety and contacts</button></section>';
    return h;
  }
  function renderSide() { var e = $('side'); if (e) e.innerHTML = sideHtml(); }
  function renderHeader() {
    if (!user) { $('hdr').innerHTML = townSelect() + langToggle(); return; }
    var rd = user.role === 'rider', labels = rd ? ['Work', 'Earnings'] : ['Ride', 'My trips'];
    $('hdr').innerHTML = townSelect() + langToggle() + '<nav aria-label="Sections"><button data-act="tab" data-tab="ride" aria-pressed="' + (tab === 'ride') + '">' + labels[0] + '</button>' +
      '<button data-act="tab" data-tab="trips" aria-pressed="' + (tab === 'trips') + '">' + labels[1] + '</button></nav>' +
      '<div class="who"><span class="av sm">' + esc(user.name.charAt(0).toUpperCase()) + '</span><span class="t"><strong>' + esc(user.name) + '</strong><small>' + (rd ? 'Rider' : 'Commuter') + ' · ' + esc(user.provider) + '</small></span><button data-act="logout">Log out</button></div>';
  }

  /* ---------- commuter views ---------- */
  function ranked() {
    if (!S.pickup) return [];
    return RIDERS.map(function (r) { return { r: r, k: dist(r, S.pickup) }; }).sort(function (a, b) { return a.k - b.k; });
  }
  function canRequest() {
    var p = S.pickup, d = S.drop;
    return !!(p && d && p.id !== d.id && (S.pay === 'Cash' || normMobile(S.gcashNo)));
  }
  function stopBtn(field, label, val) {
    return '<button class="stop" data-act="field" data-field="' + field + '" aria-pressed="' + (S.active === field) + '">' +
      '<i class="mk ' + (field === 'pickup' ? 'pick' : 'drop') + '"></i><span class="t"><small>' + label + '</small>' +
      (val ? '<strong>' + val.name + '</strong>' : '<strong class="empty">Tap a place on the map or pick below</strong>') + '</span></button>';
  }
  function hitP(p, q) { var hay = (p.name + ' ' + p.short).toLowerCase(); return q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; }); }
  function searchHtml() {
    var q = (S.q || '').trim().toLowerCase(); if (!q) return '';
    var here = PLACES.filter(function (p) { return hitP(p, q); }), other = [];
    Object.keys(TOWNS).forEach(function (k) { if (k !== TOWN) TOWNS[k].places.forEach(function (p) { if (hitP(p, q)) other.push({ t: k, p: p }); }); });
    var verb = S.active === 'pickup' ? 'Set as pickup' : 'Set as drop-off';
    var h = '<div class="sres" role="list" aria-live="polite">';
    if (here.length) h += '<h4>' + esc(TOWNS[TOWN].name) + '</h4>' + here.map(function (p) { return '<button class="sitem" data-act="place" data-id="' + p.id + '"><strong>' + esc(p.name) + '</strong><small>' + verb + '</small></button>'; }).join('');
    if (other.length) h += '<h4>Other towns</h4>' + other.slice(0, 6).map(function (o) { return '<button class="sitem" data-act="gotown" data-town="' + o.t + '" data-id="' + o.p.id + '"><strong>' + esc(o.p.name) + '</strong><small>' + esc(TOWNS[o.t].name) + ' · Switch town and ' + verb.toLowerCase() + '</small></button>'; }).join('');
    if (!here.length && !other.length) h += '<p class="note">No places match. Try a barangay, school, market or church.</p>';
    return h + '</div>';
  }
  function dimMap() {
    var q = user && user.role === 'commuter' && S.phase === 'idle' && tab === 'ride' ? (S.q || '').trim().toLowerCase() : '';
    Array.prototype.forEach.call(document.querySelectorAll('#map .place, .place'), function (g) {
      var p = q ? place(g.getAttribute('data-id')) : null, on = !!(p && hitP(p, q));
      g.classList.toggle('dim', !!q && !on); g.classList.toggle('hit', on);
    });
  }
  function viewIdle() {
    var p = S.pickup, d = S.drop, ok = p && d && p.id !== d.id;
    var rk = ranked();
    var mine = TRIPS.filter(function (t) { return t.uid === user.id; }), spent = mine.reduce(function (a, t) { return a + t.fare; }, 0);
    var h = '<div><h2>Kumusta, ' + esc(user.name.split(' ')[0]) + '! Saan tayo?</h2><p class="sub">Where to? Pick a pickup spot and a drop-off.</p></div>';
    h += '<div class="tiles three"><div class="tile"><b>' + mine.length + '</b><span>Trips</span></div><div class="tile"><b>₱' + spent + '</b><span>Spent</span></div><div class="tile"><b>' + (mine.length ? '₱' + Math.round(spent / mine.length) : '₱–') + '</b><span>Average fare</span></div></div>';
    if (isNight()) h += '<div class="tip"><strong>Riding at night?</strong> Share your trip with someone you trust and wait in a lit, busy place.</div>';
    h += '<div class="searchbox"><svg class="mag" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg>' +
      '<input id="placeQ" type="search" autocomplete="off" aria-label="Search places" placeholder="Search a place, school, church or barangay" value="' + esc(S.q || '') + '"><button class="x" type="button" data-act="clearq" aria-label="Clear search"' + (S.q ? '' : ' hidden') + '>✕</button></div>';
    h += '<div id="searchRes">' + searchHtml() + '</div>';
    h += '<div class="stops">' + stopBtn('pickup', 'Pickup', p) + stopBtn('drop', 'Drop-off', d) + '</div>';
    var seen = {}, rec = [];
    mine.slice().reverse().forEach(function (t) { PLACES.forEach(function (x) { if (x.name === t.to && !seen[x.id] && rec.length < 3) { seen[x.id] = 1; rec.push(x); } }); });
    h += '<div id="chipsBox"' + ((S.q || '').trim() ? ' hidden' : '') + '>';
    if (rec.length) h += '<div class="recent"><h3>Recent drop-offs</h3><div class="chips">' + rec.map(function (x) { return '<button class="chip" data-act="place" data-id="' + x.id + '">' + x.short + '</button>'; }).join('') + '</div></div>';
    h += '<div class="recent"><h3>All places</h3><div class="chips" role="group" aria-label="Places">' + PLACES.map(function (x) {
      var cls = (p && p.id === x.id) ? ' isp' : (d && d.id === x.id) ? ' isd' : '';
      return '<button class="chip' + cls + '" data-act="place" data-id="' + x.id + '">' + x.short + '</button>';
    }).join('') + '</div></div></div>';
    h += '<div class="opts"><div class="opt"><h3>Passengers</h3><div class="seg">' +
      [1, 2, 3].map(function (n) { return '<button data-act="pax" data-v="' + n + '" aria-pressed="' + (S.pax === n) + '">' + n + '</button>'; }).join('') + '</div></div>' +
      '<div class="opt"><h3>Pay with</h3><div class="seg">' +
      '<button data-act="pay" data-v="Cash" aria-pressed="' + (S.pay === 'Cash') + '">Cash</button>' +
      '<button class="gc" data-act="pay" data-v="GCash" aria-pressed="' + (S.pay === 'GCash') + '">GCash</button></div></div></div>';
    if (S.pay === 'GCash') h += '<label class="field"><span>GCash number</span><input id="gcashNo" inputmode="tel" value="' + esc(S.gcashNo) + '" placeholder="0917 123 4567"><small>' + (normMobile(S.gcashNo) ? 'You approve the payment in GCash after the ride.' : 'Enter the 11-digit mobile number linked to your GCash.') + '</small></label>';
    if (ok) {
      var k = dist(p, d);
      h += '<div class="est"><div><strong>' + kmTxt(k) + '</strong> · about ' + mins(k) + ' min<br><small>' + (S.pay === 'Cash' ? 'Pay the rider in cash at drop-off' : 'Pay with GCash after the ride') + '</small></div><div class="fare">₱' + fareFor(k, S.pax) + '</div></div>';
    } else {
      h += '<div class="est"><small>' + (p && d ? 'Pickup and drop-off are the same place.' : 'Set both stops to see distance and fare.') + '</small><div class="fare">₱–</div></div>';
    }
    h += '<p class="note">Sample fare for the demo. Each town\'s approved fare matrix replaces it.</p>';
    h += '<button class="btn" data-act="request"' + (canRequest() ? '' : ' disabled') + '>Request ride</button>';
    h += '<button class="btn ghost" data-act="safety">Safety and trusted contact</button>';
    h += '<div class="riders"><h3>Riders nearby</h3>';
    if (!p) h += '<p class="note">Set a pickup to see rider distances.</p>';
    else rk.forEach(function (o, i) {
      var r = o.r;
      h += '<button class="rrow" data-act="selrider" data-id="' + r.id + '" aria-pressed="' + (S.pick === r.id) + '"><span class="av">' + r.ini + '</span>' +
        '<span class="nm"><span><strong>' + r.name + '</strong>' + (i === 0 ? '<span class="tag">Nearest</span>' : '') + '</span><small>' + r.bike + ' · ' + r.rating.toFixed(1) + ' ★ · ' + r.trips + ' trips</small></span>' +
        '<span class="eta">' + (o.k === 0 ? 'At stop' : mins(o.k) + ' min') + '</span></button>';
    });
    h += '<p class="note">' + (S.pick ? 'You chose a rider. Tap again to switch back to the nearest.' : 'Tap a rider to choose one, or we match the nearest. Riders shown are samples.') + '</p></div>';
    return h;
  }
  function driverCard() {
    var r = S.rider;
    return '<div class="driver"><span class="av big">' + r.ini + '</span><span class="nm"><strong>' + r.name + '</strong><small>' + r.rating.toFixed(1) + ' ★ · ' + r.trips + ' trips · ' + r.bike + '</small><small>Franchise no. ' + r.franchise + ' (sample)</small><span class="plate">' + r.plate + '</span></span></div>';
  }
  function liveBlock(label) {
    return '<div class="status"><span class="pill"><i></i>' + label + '</span><span class="big" id="eta"></span></div>' +
      '<div class="bar" aria-hidden="true"><i id="bar"></i></div>' +
      '<div class="meta"><span>Distance left</span><b id="rem"></b></div>';
  }
  function shareBlock() {
    return S.shareText ? '<input class="sharebox" id="shareTxt" readonly value="' + esc(S.shareText) + '" aria-label="Trip details to copy">' : '';
  }
  function payNote() {
    var t = S.current;
    return t.pay === 'GCash' ? '<span class="pill gc">GCash · ₱' + t.fare + '</span>' : '<span class="pill cash">Cash · ₱' + t.fare + '</span>';
  }
  function viewSearching() {
    return stepper() + '<div class="center"><div class="spin"></div><h2>Hinahanap ang rider…</h2><p class="sub">Looking for a rider near ' + S.pickup.name + '</p></div><button class="btn ghost" data-act="cancel">Cancel</button>';
  }
  function viewEnroute() {
    return stepper() + '<h2>Papunta na si ' + S.rider.name.split(' ')[0] + '</h2>' + driverCard() + liveBlock('Rider on the way') +
      '<div class="pinbox"><b>' + S.pin + '</b><span>Your ride PIN. Share it only after you check the plate.</span></div>' + shareBlock() +
      '<div class="actions"><button class="btn ghost" data-act="share">Share trip</button>' + cancelBtn() + '</div>';
  }
  function viewArrived() {
    return stepper() + '<h2>Dumating na ang rider</h2>' + driverCard() +
      '<ul class="checks"><li>The plate reads <strong>' + S.rider.plate + '</strong></li><li>The driver matches the name and franchise shown</li><li>Only then, tell the driver your PIN</li></ul>' +
      '<div class="pinbox"><b>' + S.pin + '</b><span>Your ride PIN. Keep it private until the plate matches.</span></div>' + shareBlock() +
      '<button class="btn" data-act="board">I am on board</button>' +
      '<div class="actions"><button class="btn ghost" data-act="share">Share trip</button>' + cancelBtn() + '</div>';
  }
  function viewTrip() {
    return stepper() + '<h2>Biyahe papuntang ' + S.drop.short + '</h2>' + driverCard() + liveBlock('On the way to ' + S.drop.short) + shareBlock() +
      '<div class="status"><span class="note">Fare to pay</span>' + payNote() + '</div>' +
      '<p class="note">The fare was fixed before the ride. Never pay more than ₱' + S.current.fare + '.</p>' +
      '<button class="btn ghost" data-act="share">Share trip</button>';
  }
  function viewDone() {
    var t = S.current, payHtml, canAgain = true;
    if (t.pay === 'Cash') payHtml = '<div class="paybox"><strong>Pay ₱' + t.fare + ' in cash</strong><span>Hand exactly this amount to ' + t.rider + '. The fare was fixed before the ride.</span></div>';
    else if (t.paid) payHtml = '<div class="paybox ok gcb"><strong>Paid ₱' + t.fare + ' with GCash</strong><span>Ref ' + t.ref + ' · demo, no real money moved</span></div>';
    else if (S.paying) { canAgain = false; payHtml = '<div class="paybox gcb"><strong>Waiting for GCash approval…</strong><span>Approve ₱' + t.fare + ' in your GCash app (simulated).</span></div>'; }
    else { canAgain = false; payHtml = '<button class="btn gc" data-act="gcashpay">Pay ₱' + t.fare + ' with GCash</button><p class="note"><span class="demo">Demo</span> No real GCash charge is made.</p>'; }
    return stepper() + '<div><h2>Salamat po! You have arrived.</h2><p class="sub">' + t.from + ' → ' + t.to + '</p></div>' + payHtml +
      '<dl><dt>Distance</dt><dd>' + kmTxt(t.km) + '</dd><dt>Passengers</dt><dd>' + t.pax + '</dd><dt>Rider</dt><dd>' + t.rider + '</dd><dt>Payment</dt><dd>' + t.pay + '</dd></dl>' +
      '<div><h3 style="text-align:center;margin-bottom:6px">Rate your rider</h3><div class="stars" role="group" aria-label="Rating">' +
      [1, 2, 3, 4, 5].map(function (n) { return '<button data-act="rate" data-v="' + n + '" class="' + (t.rating >= n ? 'on' : '') + '" aria-label="' + n + ' star' + (n > 1 ? 's' : '') + '">★</button>'; }).join('') + '</div></div>' +
      '<button class="btn"' + (canAgain ? '' : ' disabled') + ' data-act="again">Book another ride</button>' +
      '<button class="btn ghost" data-act="safety">Report a problem or get help</button>';
  }
  function viewTrips() {
    var mine = TRIPS.filter(function (t) { return t.uid === user.id; });
    var total = mine.reduce(function (a, t) { return a + t.fare; }, 0), kms = mine.reduce(function (a, t) { return a + t.km; }, 0);
    var h = '<div><h2>My trips</h2><p class="sub">Saved in this browser.</p></div>';
    h += '<div class="tiles"><div class="tile"><b>' + mine.length + '</b><span>Trips</span></div><div class="tile"><b>₱' + total + '</b><span>Spent · ' + kmTxt(kms) + '</span></div></div>';
    if (!mine.length) h += '<p class="empty-state">No trips yet. Complete a ride and it shows up here.</p>';
    else h += '<div>' + mine.map(function (t) {
      return '<div class="trip"><div class="row"><strong>' + t.from + ' → ' + t.to + '</strong><span class="fare">₱' + t.fare + '</span></div><small>' + esc(t.when) + ' · ' + kmTxt(t.km) + ' · ' + t.rider + ' · ' + t.pay + (t.pay === 'GCash' && t.paid ? ' (paid)' : '') + (t.rating ? ' · ' + '★'.repeat(t.rating) : '') + '</small></div>';
    }).join('') + '</div><button class="btn ghost" data-act="clear">Clear my history</button>';
    return h;
  }

  /* ---------- rider views ---------- */
  function reqSummary(q) {
    return '<div class="route-line"><div><i class="mk pick"></i><span>' + q.pickup.name + '</span></div><div><i class="mk drop"></i><span>' + q.drop.name + '</span></div></div>';
  }
  function payPill(q) { return q.pay === 'GCash' ? '<span class="pill gc">GCash</span>' : '<span class="pill cash">Cash</span>'; }
  function todayJobs() {
    var d = new Date().toDateString();
    return JOBS.filter(function (j) { return j.uid === user.id && j.day === d; });
  }
  function weekBars() {
    var out = [], tot = 0, max = 1, L = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    for (var i = 6; i >= 0; i--) {
      var dt = new Date(); dt.setDate(dt.getDate() - i);
      var v = JOBS.filter(function (j) { return j.uid === user.id && j.day === dt.toDateString(); }).reduce(function (a, j) { return a + j.fare; }, 0);
      out.push({ l: L[dt.getDay()], v: v, today: i === 0 }); tot += v; if (v > max) max = v;
    }
    return { bars: out, tot: tot, max: max };
  }
  function viewRiderHome() {
    var tj = todayJobs(), earned = tj.reduce(function (a, j) { return a + j.fare; }, 0), wk = weekBars();
    var h = '<div><h2>' + (R.online ? 'Naghihintay ng pasahero' : 'Handa ka na ba, ' + esc(user.name.split(' ')[0]) + '?') + '</h2><p class="sub">' + (R.online ? 'You are online. Requests near you show up here.' : 'Go online to receive ride requests.') + '</p></div>';
    h += '<div class="statuscard' + (R.online ? ' on' : '') + '"><i class="pulse" aria-hidden="true"></i><span class="t"><strong>' + (R.online ? 'You are online' : 'You are offline') + '</strong><small>' + (R.online ? 'Waiting for ride requests…' : 'Commuters cannot see you.') + '</small></span>' +
      (R.online ? '<button class="btn ghost" data-act="offline">Go offline</button>' : '<button class="btn" data-act="online">Go online</button>') + '</div>';
    h += '<div class="tiles three"><div class="tile"><b>' + tj.length + '</b><span>Rides today</span></div><div class="tile"><b>₱' + earned + '</b><span>Earned today</span></div><div class="tile"><b>₱' + wk.tot + '</b><span>Last 7 days</span></div></div>';
    h += '<div class="week"><h3>Earnings, last 7 days</h3><div class="bars" role="img" aria-label="Daily earnings for the last 7 days, total ₱' + wk.tot + '">' + wk.bars.map(function (b) {
      return '<div' + (b.today ? ' class="today"' : '') + '><i style="height:' + Math.round(b.v / wk.max * 100) + '%" title="₱' + b.v + '"></i><span>' + b.l + '</span></div>';
    }).join('') + '</div></div>';
    h += '<div class="driver"><span class="av big">' + esc(user.name.charAt(0).toUpperCase()) + '</span><span class="nm"><strong>' + esc(user.name) + '</strong><small>' + esc(user.bike) + (user.franchise ? ' · Franchise ' + esc(user.franchise) : '') + '</small><span class="plate">' + esc(user.plate) + '</span></span></div>';
    if (!R.online) h += '<p class="note">Requests in this demo come from sample commuters. Check the commuter\'s PIN before you start.</p>';
    return h;
  }
  function viewOffer() {
    var q = R.req, toPick = dist(R.node, q.pickup);
    return '<h2>Bagong request</h2><div class="offer"><div class="status"><strong>' + q.who + '</strong>' + payPill(q) + '</div>' + reqSummary(q) +
      '<div class="tiles"><div class="tile"><b>₱' + q.fare + '</b><span>Fare</span></div><div class="tile"><b>' + (toPick === 0 ? 'Here' : mins(toPick) + ' min') + '</b><span>To pickup</span></div></div>' +
      '<p class="note">' + kmTxt(q.km) + ' trip · ' + q.pax + ' passenger' + (q.pax > 1 ? 's' : '') + (q.pay === 'Cash' ? ' · collect cash on arrival' : ' · paid through GCash') + '</p><p class="note">The commuter\'s phone number stays private.</p></div>' +
      '<div class="actions"><button class="btn ghost" data-act="decline">Decline</button><button class="btn" data-act="accept">Accept</button></div>';
  }
  function viewToPickup() {
    var q = R.req;
    return '<h2>Papunta kay ' + q.who.split(' ')[0] + '</h2>' + reqSummary(q) + liveBlock('Heading to pickup') +
      '<div class="status"><span class="note">' + q.who + '</span>' + payPill(q) + '</div><button class="btn ghost danger" data-act="rcancel">Cancel job</button>';
  }
  function viewAtPickup() {
    var q = R.req;
    return '<h2>Nasa pickup ka na</h2>' + reqSummary(q) +
      '<label class="field"><span>Ask ' + q.who.split(' ')[0] + ' for the ride PIN</span><input id="pinIn" inputmode="numeric" maxlength="4" placeholder="4 digits" autocomplete="off"><small>Demo PIN: ' + q.pin + '</small></label>' +
      (R.pinErr ? '<div class="err" role="alert">That PIN does not match. Ask the commuter again.</div>' : '') +
      '<p class="note">Never start the trip without the PIN. It confirms this is the right commuter.</p>' +
      '<button class="btn" data-act="startjob">Start trip</button><button class="btn ghost danger" data-act="rcancel">Cancel job</button>';
  }
  function viewRTrip() {
    var q = R.req;
    return '<h2>Biyahe papuntang ' + q.drop.short + '</h2>' + reqSummary(q) + liveBlock('Trip in progress') + '<div class="status"><span class="note">' + q.who + '</span>' + payPill(q) + '</div>';
  }
  function viewCollect() {
    var q = R.req, h = '<h2>Dumating na kayo</h2>' + reqSummary(q);
    if (q.pay === 'Cash') h += '<div class="paybox"><strong>Collect ₱' + q.fare + ' in cash</strong><span>Count the cash, then confirm below.</span></div><button class="btn" data-act="collected">Cash received</button>';
    else if (!R.paid) h += '<div class="paybox gcb"><strong>Waiting for GCash payment…</strong><span>' + q.who + ' is approving ₱' + q.fare + ' (simulated).</span></div><button class="btn" disabled>Finish job</button>';
    else h += '<div class="paybox ok gcb"><strong>GCash payment received</strong><span>₱' + q.fare + ' from ' + q.who + ' · demo, no real money moved</span></div><button class="btn" data-act="collected">Finish job</button>';
    return h;
  }
  function viewEarnings() {
    var mine = JOBS.filter(function (j) { return j.uid === user.id; });
    var total = mine.reduce(function (a, j) { return a + j.fare; }, 0);
    var cash = mine.filter(function (j) { return j.pay === 'Cash'; }).reduce(function (a, j) { return a + j.fare; }, 0);
    var h = '<div><h2>Earnings</h2><p class="sub">Saved in this browser.</p></div>';
    h += '<div class="tiles"><div class="tile"><b>' + mine.length + '</b><span>Rides</span></div><div class="tile"><b>₱' + total + '</b><span>Total earned</span></div></div>';
    h += '<dl><dt>Cash collected</dt><dd>₱' + cash + '</dd><dt>Paid by GCash</dt><dd>₱' + (total - cash) + '</dd></dl>';
    if (!mine.length) h += '<p class="empty-state">No rides yet. Go online and accept a request.</p>';
    else h += '<div>' + mine.map(function (j) {
      return '<div class="trip"><div class="row"><strong>' + j.from + ' → ' + j.to + '</strong><span class="fare">₱' + j.fare + '</span></div><small>' + esc(j.when) + ' · ' + kmTxt(j.km) + ' · ' + j.who + ' · ' + j.pay + '</small></div>';
    }).join('') + '</div><button class="btn ghost" data-act="clear">Clear my earnings</button>';
    return h;
  }

  /* ---------- safety ---------- */
  var REPORT_KEY = 'habalhabal.reports.v1', REPORTS = load(REPORT_KEY, []);
  var sheetOpen = false, reportReason = '', ccT, lastFocus = null;
  function isNight() { var h = new Date().getHours(); return h >= 20 || h < 5; }
  function rideActive() {
    if (!user) return false;
    return user.role === 'rider' ? ['toPickup', 'atPickup', 'trip', 'collect'].indexOf(R.phase) >= 0 : ['enroute', 'arrived', 'ontrip'].indexOf(S.phase) >= 0;
  }
  function stepper() {
    var idx = { searching: 0, enroute: 1, arrived: 1, ontrip: 2, done: 3 }[S.phase];
    var names = [['Hanap', 'Finding'], ['Papunta', 'On the way'], ['Sakay', 'Riding'], ['Dating', 'Arrived']];
    return '<ol class="steps" aria-label="Ride progress">' + names.map(function (n, i) {
      var cls = (i < idx || S.phase === 'done') ? 'done' : (i === idx ? 'now' : '');
      return '<li class="' + cls + '"' + (cls === 'now' ? ' aria-current="step"' : '') + '>' + n[0] + '<small>' + n[1] + '</small></li>';
    }).join('') + '</ol>';
  }
  function cancelBtn() { return '<button class="btn ghost danger" data-act="cancel">' + (S.cc ? 'Tap again to cancel' : 'Cancel ride') + '</button>'; }
  function sheetHtml() {
    var rd = user.role === 'rider', tr = user.trusted || { name: '', mobile: '' }, active = rideActive();
    var reasons = rd ? ['Commuter was rude or threatening', 'Commuter refused to pay', 'Wrong pickup details', 'Other']
      : ['Unsafe driving', 'Asked for more than the fare', 'Rude or threatening', 'Plate or driver did not match', 'Lost item', 'Other'];
    var h = '<div class="scrim" data-act="closesheet"></div><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetT">' +
      '<div class="sheethd"><h2 id="sheetT">Safety and help</h2><button class="btn ghost sm" id="sheetClose" data-act="closesheet">Close</button></div>' +
      '<div class="sos911"><div><strong>In danger? Dial 911</strong><span>The national emergency number in the Philippines.</span></div><a class="btn solid-danger" href="tel:911">Call 911</a></div>';
    if (!rd && S.rider && active) h += '<div class="field"><h3>Share this trip</h3><button class="btn ghost" data-act="share">Copy trip details</button>' +
      (S.shareText ? '<input class="sharebox" id="sheetShare" readonly value="' + esc(S.shareText) + '" aria-label="Trip details to copy">' : '') +
      '<small>Includes your tricycle, plate and route. It leaves out your ride PIN.</small></div>';
    if (!rd) h += '<div class="field"><h3>Trusted contact</h3><div class="two"><input id="tcName" placeholder="Name, like Nanay" value="' + esc(tr.name) + '" aria-label="Trusted contact name">' +
      '<input id="tcNum" inputmode="tel" placeholder="0917 123 4567" value="' + esc(tr.mobile) + '" aria-label="Trusted contact mobile number"></div>' +
      '<button class="btn ghost" data-act="savecontact">Save contact</button><small>Someone you trust to receive your trip details. Saved on this device only.</small></div>';
    h += '<div class="field"><h3>Report a problem</h3><div class="reasons" role="group" aria-label="Reason">' + reasons.map(function (r) {
      return '<button type="button" data-act="reason" data-v="' + esc(r) + '" aria-pressed="' + (reportReason === r) + '">' + esc(r) + '</button>';
    }).join('') + '</div><button class="btn" data-act="savereport">Save report</button></div>';
    h += '<p class="note"><span class="demo">Demo</span> Nothing here is sent to anyone yet. In the live app, reports go to your town\'s support team.</p></div>';
    return h;
  }
  function renderSheet() {
    var el = $('sheet');
    if (!sheetOpen || !user) { el.hidden = true; el.innerHTML = ''; return; }
    el.hidden = false; el.innerHTML = sheetHtml(); localize();
  }
  function openSheet() {
    lastFocus = document.activeElement; sheetOpen = true; reportReason = ''; renderSheet();
    var c = $('sheetClose'); if (c) c.focus();
  }
  function closeSheet() {
    sheetOpen = false; renderSheet();
    try { if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); } catch (e) { }
  }
  function saveContact() {
    var raw = ($('tcNum').value || '').trim(), n = ($('tcName').value || '').trim(), m = normMobile(raw);
    if (raw && !m) { toast('Enter a valid mobile number, like 0917 123 4567.'); return; }
    if (m && !n) { toast('Add a name for your trusted contact.'); return; }
    user.trusted = { name: n, mobile: m }; save(ACC_KEY, ACC);
    toast(n ? 'Trusted contact saved: ' + n : 'Trusted contact removed');
  }
  function saveReport() {
    if (!reportReason) { toast('Pick a reason first.'); return; }
    var rd = user.role === 'rider', q = rd ? R.req : S.current;
    REPORTS.unshift({
      uid: user.id, role: user.role, reason: reportReason,
      when: new Date().toLocaleString('en-PH', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }),
      ride: q ? (rd ? q.pickup.name + ' to ' + q.drop.name : q.from + ' to ' + q.to) : '', other: q ? (rd ? q.who : q.rider) : ''
    });
    save(REPORT_KEY, REPORTS); reportReason = ''; closeSheet();
    toast('Report saved on this device. In the live app it goes to your town\'s support team.');
  }

  /* ---------- render ---------- */
  var SSTAT = { idle: 'Choose where to go', searching: 'Finding a rider', enroute: 'Rider on the way', arrived: 'Rider has arrived', ontrip: 'Trip in progress', done: 'Trip complete' };
  var RSTAT = { offline: 'You are offline', waiting: 'Online, waiting for requests', offer: 'New ride request', toPickup: 'Heading to pickup', atPickup: 'At pickup', trip: 'Trip in progress', collect: 'Collect payment' };
  function render() {
    renderHeader();
    $('auth').hidden = !!user; $('app').hidden = !user;
    if (!user) { sheetOpen = false; $('sheet').hidden = true; $('sos').hidden = true; document.body.classList.remove('has-sos'); renderAuth(); return; }
    var rd = user.role === 'rider', v;
    $('map').classList.toggle('static', rd);
    $('legend').innerHTML = '<span><i class="lg pick"></i>Pickup</span><span><i class="lg drop"></i>Drop-off</span>' + (rd ? '<span><i class="lg rider"></i>You</span>' : '<span><i class="lg rider"></i>Tricycle (sample drivers for this demo)</span>');
    if (tab === 'trips') v = rd ? viewEarnings() : viewTrips();
    else if (rd) {
      var m = { offline: viewRiderHome, waiting: viewRiderHome, offer: viewOffer, toPickup: viewToPickup, atPickup: viewAtPickup, trip: viewRTrip, collect: viewCollect };
      v = m[R.phase]();
    } else v = ({ idle: viewIdle, searching: viewSearching, enroute: viewEnroute, arrived: viewArrived, ontrip: viewTrip, done: viewDone })[S.phase]();
    $('panel').innerHTML = v;
    var ms = $('mapstatus'), ph = rd ? R.phase : S.phase;
    ms.className = 'mapstatus' + ((ph === 'enroute' || ph === 'ontrip' || ph === 'searching' || ph === 'toPickup' || ph === 'trip' || ph === 'waiting') ? ' live' : '');
    ms.querySelector('span').textContent = rd ? RSTAT[ph] : SSTAT[ph];
    var sosOn = rideActive(); $('sos').hidden = !sosOn; document.body.classList.toggle('has-sos', sosOn);
    updateLive(); drawDyn(); dimMap(); renderSide(); localize(); if (MAPMODE === 'street' && !LM) applyMapMode(); else if (MAPMODE === 'street') syncStreet(true);
  }
  function updateLive() {
    if (!$('bar')) return;
    var m = cur();
    $('bar').style.width = Math.round(m.prog * 100) + '%';
    $('rem').textContent = kmTxt(m.remaining);
    $('eta').textContent = m.remaining <= 0.02 ? tr('Arriving') : mins(m.remaining) + ' min';
  }

  /* ---------- animation ---------- */
  function runAnim(m, points, k, onDone) {
    m.total = k; m.prog = 0; m.remaining = k;
    anim = { m: m, points: points, start: performance.now(), dur: Math.max(3500, k * 9000), onDone: onDone };
  }
  function frame(now) {
    if (anim && user) {
      var t = Math.min(1, (now - anim.start) / anim.dur), m = anim.m;
      m.live = pointAt(anim.points, t); m.prog = t; m.remaining = m.total * (1 - t);
      updateLive(); drawDyn();
      if (t >= 1) { var d = anim.onDone; anim = null; if (d) d(); }
    }
    requestAnimationFrame(frame);
  }

  /* ---------- commuter flow ---------- */
  function setPlace(id) {
    if (!user || user.role !== 'commuter' || S.phase !== 'idle' || tab !== 'ride') return;
    var p = place(id); S.q = '';
    if (S.active === 'pickup') { S.pickup = p; if (S.drop && S.drop.id === p.id) S.drop = null; S.active = S.drop ? 'pickup' : 'drop'; }
    else { S.drop = p; if (S.pickup && S.pickup.id === p.id) S.pickup = null; S.active = S.pickup ? 'drop' : 'pickup'; }
    render();
  }
  function request() {
    if (!canRequest()) return;
    S.phase = 'searching'; render();
    timer = setTimeout(assign, 1800);
  }
  function assign() {
    var rk = ranked(), chosen = S.pick ? rider(S.pick) : rk[0].r, k = dist(chosen, S.pickup), tk = dist(S.pickup, S.drop);
    S.rider = chosen; S.pin = String(1000 + Math.floor(Math.random() * 9000));
    S.current = { uid: user.id, from: S.pickup.name, to: S.drop.name, km: tk, fare: fareFor(tk, S.pax), pax: S.pax, pay: S.pay, rider: chosen.name, rating: 0, paid: false, ref: '' };
    S.approach = route(chosen, S.pickup); S.live = { x: px(chosen.c), y: py(chosen.r) }; S.phase = 'enroute';
    render();
    if (k === 0) { arrive(); return; }
    runAnim(S, S.approach, k, arrive);
  }
  function arrive() {
    S.rider.c = S.pickup.c; S.rider.r = S.pickup.r; S.live = null; S.approach = null; S.phase = 'arrived'; S.prog = 1; S.remaining = 0;
    render(); toast(S.rider.name.split(' ')[0] + ' is at your pickup.');
  }
  function board() {
    var k = dist(S.pickup, S.drop);
    S.phase = 'ontrip'; S.live = { x: px(S.pickup.c), y: py(S.pickup.r) };
    render(); runAnim(S, route(S.pickup, S.drop), k, finish);
  }
  function finish() {
    S.rider.c = S.drop.c; S.rider.r = S.drop.r; S.live = null; S.phase = 'done';
    var t = S.current;
    t.when = new Date().toLocaleString('en-PH', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    TRIPS.unshift(t); save(TRIP_KEY, TRIPS); render();
  }
  function cancel() {
    stopAll(); clearTimeout(ccT); S.cc = false; S.phase = 'idle'; S.live = null; S.approach = null; S.rider = null; S.current = null; S.shareText = '';
    render(); toast('Ride cancelled. No charge.');
  }
  function again() {
    S.pickup = S.drop; S.drop = null; S.active = 'drop'; S.phase = 'idle'; S.rider = null; S.current = null; S.pick = null; S.shareText = ''; S.paying = false; render();
  }
  function gcashPay() {
    S.paying = true; render();
    timer = setTimeout(function () {
      S.paying = false; S.current.paid = true; S.current.ref = 'GC' + String(Math.floor(Math.random() * 1e9)).padStart(9, '0');
      save(TRIP_KEY, TRIPS); render(); toast('GCash payment confirmed (demo)');
    }, 1800);
  }
  function share() {
    var txt = 'Habal Habal ride: ' + S.rider.name + ', ' + S.rider.bike + ' (' + S.rider.plate + '). ' + S.pickup.name + ' to ' + S.drop.name + '.';
    var ok = function () { var tc = user && user.trusted && user.trusted.name; toast(tc ? 'Copied. Send it to ' + tc + ' in your messaging app.' : 'Trip details copied'); };
    var fallback = function () { S.shareText = txt; render(); renderSheet(); var i = $('sheetShare') || $('shareTxt'); if (i) { i.focus(); i.select(); } toast('Copy was blocked. Select the text to copy it.'); };
    try { navigator.clipboard.writeText(txt).then(ok, fallback); } catch (e) { fallback(); }
  }

  /* ---------- rider flow ---------- */
  function rand(n) { return Math.floor(Math.random() * n); }
  function scheduleOffer(ms) { clearTimeout(timer); timer = setTimeout(offer, ms); }
  function offer() {
    if (!user || user.role !== 'rider' || !R.online || R.phase !== 'waiting') return;
    var a = PLACES[rand(PLACES.length)], b;
    do { b = PLACES[rand(PLACES.length)]; } while (b.id === a.id);
    var k = dist(a, b), pax = Math.random() < 0.25 ? 2 : 1;
    R.req = { who: SAMPLE_COMMUTERS[rand(SAMPLE_COMMUTERS.length)], pickup: a, drop: b, km: k, pax: pax, fare: fareFor(k, pax), pay: Math.random() < 0.5 ? 'GCash' : 'Cash', pin: String(1000 + rand(9000)) };
    R.phase = 'offer'; render(); toast('New ride request');
  }
  function goOnline() { R.online = true; R.phase = 'waiting'; render(); scheduleOffer(3500); }
  function goOffline() { stopAll(); R.online = false; R.phase = 'offline'; R.req = null; render(); }
  function decline() { R.req = null; R.phase = 'waiting'; render(); scheduleOffer(3500); }
  function accept() {
    var q = R.req, k = dist(R.node, q.pickup);
    R.phase = 'toPickup'; R.approach = route(R.node, q.pickup); R.live = { x: px(R.node.c), y: py(R.node.r) }; R.pinErr = false;
    render();
    if (k === 0) { atPickup(); return; }
    runAnim(R, R.approach, k, atPickup);
  }
  function atPickup() {
    R.node = { c: R.req.pickup.c, r: R.req.pickup.r }; R.live = null; R.approach = null; R.phase = 'atPickup'; R.prog = 1; R.remaining = 0;
    render(); toast('You are at the pickup spot.');
  }
  function startJob() {
    var inp = $('pinIn');
    if (!inp || inp.value.trim() !== R.req.pin) { R.pinErr = true; render(); var i2 = $('pinIn'); if (i2) i2.focus(); return; }
    R.pinErr = false; R.phase = 'trip'; R.live = { x: px(R.node.c), y: py(R.node.r) };
    render(); runAnim(R, route(R.req.pickup, R.req.drop), R.req.km, tripDone);
  }
  function tripDone() {
    R.node = { c: R.req.drop.c, r: R.req.drop.r }; R.live = null; R.phase = 'collect'; R.paid = R.req.pay === 'Cash' ? false : false;
    render();
    if (R.req.pay === 'GCash') { clearTimeout(timer); timer = setTimeout(function () { R.paid = true; render(); toast('GCash payment received (demo)'); }, 2200); }
  }
  function collected() {
    var q = R.req;
    JOBS.unshift({ uid: user.id, day: new Date().toDateString(), when: new Date().toLocaleString('en-PH', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }), from: q.pickup.name, to: q.drop.name, km: q.km, fare: q.fare, pay: q.pay, who: q.who });
    save(JOB_KEY, JOBS);
    R.req = null; R.phase = 'waiting'; R.paid = false; render(); toast('Job saved. You earned ₱' + q.fare + '.'); scheduleOffer(4500);
  }
  function rcancel() {
    stopAll(); R.req = null; R.live = null; R.approach = null; R.phase = 'waiting'; render(); toast('Job cancelled.'); scheduleOffer(4500);
  }

  /* ---------- events ---------- */
  function onAct(el) {
    var a = el.dataset.act, d = el.dataset;
    if (a === 'tab') { tab = d.tab; render(); }
    else if (a === 'logout') logout();
    else if (a === 'role') { A.role = d.v; A.err = ''; A.errs = {}; renderAuth(); }
    else if (a === 'pwtoggle') { A.showPw = !A.showPw; renderAuth(); var pe = $('pw'); if (pe) pe.focus(); }
    else if (a === 'demo') demoLogin(d.v)
    else if (a === 'gotown') { setTown(d.town); setPlace(d.id); }
    else if (a === 'mapmode') setMapMode(d.v)
    else if (a === 'locate') locate()
    else if (a === 'clearq') { S.q = ''; render(); var qe = $('placeQ'); if (qe) qe.focus(); }
    else if (a === 'authmode') { A.mode = d.v; A.err = ''; A.errs = {}; renderAuth(); }
    else if (a === 'social') social(d.p);
    else if (a === 'place') setPlace(d.id);
    else if (a === 'field') { S.active = d.field; render(); }
    else if (a === 'pax') { S.pax = +d.v; render(); }
    else if (a === 'pay') { S.pay = d.v; render(); }
    else if (a === 'selrider') { if (S.phase === 'idle' && tab === 'ride') { S.pick = S.pick === d.id ? null : d.id; render(); } }
    else if (a === 'request') request();
    else if (a === 'cancel') {
      if ((S.phase === 'enroute' || S.phase === 'arrived') && !S.cc) {
        S.cc = true; render(); clearTimeout(ccT);
        ccT = setTimeout(function () { if (S.cc) { S.cc = false; render(); } }, 4000);
      } else cancel();
    }
    else if (a === 'board') board();
    else if (a === 'share') share();
    else if (a === 'gcashpay') gcashPay();
    else if (a === 'again') again();
    else if (a === 'rate') { S.current.rating = +d.v; save(TRIP_KEY, TRIPS); render(); toast('Thanks for rating ' + S.current.rider.split(' ')[0]); }
    else if (a === 'clear') {
      if (user.role === 'rider') { JOBS = JOBS.filter(function (j) { return j.uid !== user.id; }); save(JOB_KEY, JOBS); }
      else { TRIPS = TRIPS.filter(function (t) { return t.uid !== user.id; }); save(TRIP_KEY, TRIPS); }
      render();
    }
    else if (a === 'online') goOnline();
    else if (a === 'offline') goOffline();
    else if (a === 'decline') decline();
    else if (a === 'accept') accept();
    else if (a === 'startjob') startJob();
    else if (a === 'collected') collected();
    else if (a === 'rcancel') rcancel();
    else if (a === 'lang') { LANG = d.v === 'tl' ? 'tl' : 'en'; save(LANG_KEY, LANG); render(); if (sheetOpen) renderSheet(); }
    else if (a === 'safety') openSheet();
    else if (a === 'closesheet') closeSheet();
    else if (a === 'savecontact') saveContact();
    else if (a === 'reason') {
      reportReason = d.v;
      Array.prototype.forEach.call(document.querySelectorAll('.reasons button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === reportReason)); });
    }
    else if (a === 'savereport') saveReport();
  }
  document.addEventListener('click', function (e) { var el = e.target.closest('[data-act]'); if (el) onAct(el); });
  document.addEventListener('keydown', function (e) {
    if (sheetOpen) {
      if (e.key === 'Escape') { closeSheet(); return; }
      if (e.key === 'Tab') {
        var f = $('sheet').querySelectorAll('button, a[href], input');
        if (f.length) {
          var first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    }
    if (e.key === 'Enter' && e.target.id === 'placeQ') { e.preventDefault(); var f1 = document.querySelector('#searchRes .sitem'); if (f1) onAct(f1); return; }
    if (e.key === 'Escape' && e.target.id === 'placeQ' && S.q) { S.q = ''; render(); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('place')) { e.preventDefault(); onAct(e.target); }
  });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.val) {
      A.vals[t.dataset.val] = t.value;
      if (A.errs[t.dataset.val]) { delete A.errs[t.dataset.val]; t.removeAttribute('aria-invalid'); var fe = t.closest('.field').querySelector('.ferr'); if (fe) fe.remove(); }
      if (t.id === 'pw') updatePw();
    }
    if (t.id === 'placeQ') { S.q = t.value; $('searchRes').innerHTML = searchHtml(); var cb = document.querySelector('[data-act="clearq"]'); if (cb) cb.hidden = !S.q; $('chipsBox').hidden = !!S.q.trim(); dimMap(); localize(); }
    if (t.id === 'gcashNo') {
      S.gcashNo = t.value;
      var b = document.querySelector('[data-act="request"]'); if (b) b.disabled = !canRequest();
      var sm = t.parentNode.querySelector('small'); if (sm) sm.textContent = tr(normMobile(t.value) ? 'You approve the payment in GCash after the ride.' : 'Enter the 11-digit mobile number linked to your GCash.');
    }
  });
  document.addEventListener('change', function (e) { if (e.target.id === 'townSel') setTown(e.target.value); });
  document.addEventListener('submit', function (e) { if (e.target.id === 'authForm') { e.preventDefault(); submitAuth(); } });

  /* ---------- boot ---------- */
  buildMap();
  var sid = load(SES_KEY, null);
  if (sid) { user = ACC.filter(function (a) { return a.id === sid; })[0] || null; if (user) { S = freshS(); } }
  render(); requestAnimationFrame(frame);
})();
