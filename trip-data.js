(() => {
  const map = query => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  const route = (...points) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(points[0])}&destination=${encodeURIComponent(points.at(-1))}&waypoints=${points.slice(1, -1).map(encodeURIComponent).join('%7C')}&travelmode=driving`;
  const waze = query => `https://waze.com/ul?q=${encodeURIComponent(query)}&navigate=yes`;
  const wx = {
    la: 'https://www.meteoblue.com/en/weather/week/los-angeles_united-states-of-america_5368361',
    sd: 'https://www.meteoblue.com/en/weather/week/san-diego_united-states-of-america_5391811',
    lv: 'https://www.meteoblue.com/en/weather/week/las-vegas_united-states-of-america_5506956',
    sedona: 'https://www.meteoblue.com/en/weather/week/sedona_united-states-of-america_5313457',
    page: 'https://www.meteoblue.com/en/weather/week/page_united-states-of-america_5313667',
    zion: 'https://www.nps.gov/zion/planyourvisit/weather.htm'
  };
  const day = (number, shortDate, date, title, routeText, summary, schedule, tips, navPoints, options = {}) => ({
    id: `day-${number}`,
    number,
    shortDate,
    date,
    title,
    route: routeText,
    badge: options.badge || 'Planned',
    tone: options.tone || ['sea', 'forest', 'gold', 'clay'][number % 4],
    duration: options.duration || 'Easy day',
    walking: options.walking || 'Light walking',
    summary,
    heroFact: options.heroFact || 'Keeping a relaxed family pace with room for changes.',
    schedule: schedule.map(([time, title, detail, icon]) => ({ time, title, detail, icon })),
    tips,
    navigation: {
      full: navPoints.length > 1 ? route(...navPoints) : map(navPoints[0]),
      legs: navPoints.concat(options.places || []).filter((point, i, arr) => {
        const label = typeof point === 'string' ? point : point.label;
        return arr.findIndex(q => (typeof q === 'string' ? q : q.label) === label) === i;
      }).map(point => {
        const p = typeof point === 'string' ? { label: point } : point;
        return { label: p.label, sub: 'Navigate', waze: p.waze || waze(p.label), maps: p.maps || map(p.label) };
      })
    },
    weather: options.weather || { label: 'Weather', href: wx.lv }
  });

  window.DEFAULT_TRIP = {
    version: 1,
    title: 'Christmas in the US',
    subtitle: 'The Ganam family in the US, visiting the Romano family in San Diego',
    lastUpdated: '17/10/2026, 19:10',
    dateLabel: '18/12/2026 - 04/01/2027',
    startDate: '2026-12-18',
    endDate: '2027-01-04',
    routeLabel: 'Los Angeles > San Diego > Sedona > Page > Zion > Las Vegas',
    travelers: 'Ganam family (2 adults, 2 kids). From San Diego onward the Romano family travels with us - two families together, 4 adults and 5 kids, through the road trip and Las Vegas.',
    notes: 'A winter break in the US: Los Angeles, Christmas in San Diego with the Romano family, a national-parks road trip (Sedona, Page, Zion), and Las Vegas for New Year.',
    flights: [
      {
        id: 'outbound', direction: 'Outbound', airline: 'EL AL', flightNumber: 'LY 5',
        from: 'Tel Aviv (TLV)', to: 'Los Angeles (LAX)', date: 'Friday, 18/12/2026',
        depart: '00:45', arrive: '06:00', duration: 'About 15h 15m',
        status: 'Confirmed', note: 'Long direct flight. Get to the airport well ahead of time. Morning landing in Los Angeles, then pick up the first rental car right after arrival.'
      },
      {
        id: 'sd-phx', direction: 'Internal', airline: 'Southwest', flightNumber: 'WN 4452',
        from: 'San Diego (SAN)', to: 'Phoenix (PHX)', date: 'Friday, 25/12/2026',
        depart: '10:55', arrive: '13:15', duration: 'About 1h 20m',
        status: 'Confirmed', note: 'Christmas Day hop to start the road trip. Return the first rental car in San Diego before the flight; pick up the Phoenix van on arrival. Boeing 737-800, nonstop.'
      },
      {
        id: 'lv-lax', direction: 'Internal', airline: 'EL AL', flightNumber: 'LY 4479',
        from: 'Las Vegas (LAS)', to: 'Los Angeles (LAX)', date: 'Monday, 04/01/2027',
        depart: '09:56', arrive: '11:14', duration: 'About 1h 18m',
        status: 'Confirmed', note: 'Short internal hop from Las Vegas to Los Angeles on the morning of the return day, before the flight home.'
      },
      {
        id: 'return', direction: 'Return', airline: 'EL AL', flightNumber: 'LY 6',
        from: 'Los Angeles (LAX)', to: 'Tel Aviv (TLV)', date: 'Monday 04/01 - Tuesday 05/01/2027',
        depart: '14:00', arrive: '13:55 (+1)', duration: 'About 13h 55m',
        status: 'Confirmed', note: 'Direct flight home, landing in Israel Tuesday afternoon. Enough of a buffer between the Vegas landing and the flight home.'
      }
    ],
    lodgings: [
      {
        id: 'park-plaza', name: 'Park Plaza Lodge Hotel', nativeName: 'Los Angeles - 2 nights',
        dates: '18/12 - 20/12/2026 - 2 nights', location: 'Los Angeles, CA',
        checkIn: 'Fri 18/12', checkOut: 'Sun 20/12', status: 'Booked',
        note: 'The first two nights in Los Angeles after landing. The Ganam family only here, before meeting the Romano family in San Diego.',
        maps: map('Park Plaza Lodge Hotel Los Angeles'), waze: waze('Park Plaza Lodge Hotel Los Angeles'),
        website: '', weather: wx.la
      },
      {
        id: 'romano-house', name: 'Romano family home', nativeName: 'San Diego - family stay',
        dates: '20/12 - 25/12/2026 (approx)', location: 'San Diego, CA',
        checkIn: 'Sun 20/12', checkOut: 'Fri 25/12 (fly to Phoenix)', status: 'Hosted',
        note: 'Staying with the Romano family in San Diego, the base for star-shaped day trips. Christmas Eve together, then both families continue on the road trip.',
        maps: map('San Diego CA'), waze: waze('San Diego CA'),
        website: '', weather: wx.sd
      },
      {
        id: 'sedona-stay', name: 'Sedona - tranquil retreat w/ views (Airbnb)', nativeName: 'Entire home, near Bell Rock - 2 nights',
        dates: '25/12 - 27/12/2026 - 2 nights', location: '25 White Horse Way, Sedona, AZ 86351',
        checkIn: 'Fri 25/12 - after 16:00', checkOut: 'Sun 27/12 - by 10:00', status: 'Booked',
        note: 'Entire home with views, near trails and Bell Rock (host Brad). Both families. Free cancellation until 25/11 (partial refund until 18/12).',
        maps: map('25 White Horse Way Sedona AZ 86351'), waze: waze('25 White Horse Way Sedona AZ 86351'),
        website: 'https://www.airbnb.com/rooms/930827975367753866', weather: wx.sedona
      },
      {
        id: 'page-stay', name: 'Page - Lake Powell family home (Airbnb)', nativeName: 'Entire home, 4 bed / 2.5 bath + game room - 2 nights',
        dates: '27/12 - 29/12/2026 - 2 nights', location: '52 Rock Reef Bay, Page, AZ 86040',
        checkIn: 'Sun 27/12 - after 16:00 (keypad)', checkOut: 'Tue 29/12 - by 10:00', status: 'Booked',
        note: 'Entire home sleeps 13: king master, 2 queen rooms, kids room with 6 singles. Game garage (pool table, ping-pong, basketball) and gas fire pit, no hot tub. About 15 min into Page, near Wahweap Marina. Host: Desert Vacation Rentals LLC, 435-979-5552. Bring a pack-n-play for the baby (no crib). Clean the BBQ after use or $25 fee.',
        maps: map('52 Rock Reef Bay Page AZ 86040'), waze: waze('52 Rock Reef Bay Page AZ 86040'),
        website: 'https://www.airbnb.com/rooms/1434380410833905232', weather: wx.page
      },
      {
        id: 'zion-stay', name: 'AutoCamp Zion', nativeName: 'Springdale area - 2 Airstream suites - 3 nights',
        dates: '29/12/2026 - 01/01/2027 - 3 nights', location: 'AutoCamp Zion, Virgin / Springdale, UT',
        checkIn: 'Tue 29/12', checkOut: 'Fri 01/01', status: 'Booked',
        note: 'Two premium Airstream suites at AutoCamp Zion, near the park, including a low-key New Year\'s Eve. A fun stay for the kids.',
        maps: map('AutoCamp Zion'), waze: waze('AutoCamp Zion'),
        website: '', weather: wx.zion
      },
      {
        id: 'vegas-hotel', name: 'Club Wyndham Grand Desert', nativeName: 'Las Vegas - 3 nights - 2-bedroom suite with kitchen',
        dates: '01/01 - 04/01/2027 - 3 nights', location: '265 East Harmon Avenue, Las Vegas, NV 89169',
        checkIn: 'Fri 01/01 - from 16:00', checkOut: 'Mon 04/01 - before 10:00', status: 'Booked',
        note: 'Non-smoking two-bedroom suite with a kitchen for both families together, just off the Strip near the Convention Center. Hotel phone 1-702-691-2600. Free cancellation until 29/12.',
        maps: map('Club Wyndham Grand Desert Las Vegas'), waze: waze('Club Wyndham Grand Desert Las Vegas'),
        website: '', weather: wx.lv
      }
    ],
    fullRoute: {
      title: 'Southwest road trip',
      subtitle: 'Fly San Diego to Phoenix, then drive the red-rock country: Sedona, Page and Zion, finishing in Las Vegas.',
      google: route('Phoenix Sky Harbor Airport', 'Sedona AZ', 'Page AZ', 'Zion National Park Springdale', 'Las Vegas NV'),
      stops: [
        { name: 'San Diego', kind: 'Family base', maps: map('San Diego CA') },
        { name: 'Sedona', kind: 'Red rocks', maps: map('Sedona AZ') },
        { name: 'Page', kind: 'Canyons & lake', maps: map('Page AZ') },
        { name: 'Zion', kind: 'New Year', maps: map('Zion National Park Springdale') },
        { name: 'Las Vegas', kind: 'Finish', maps: map('Las Vegas NV') }
      ]
    },
    days: [
      day(1, '18/12', 'Friday, 18/12/2026', 'Landing in Los Angeles', 'LAX > car > Park Plaza Lodge',
        'Arrival day: morning landing, car pickup, hotel check-in and an easy settling-in day after a long flight.',
        [['06:00', 'Land at LAX', 'Immigration, baggage claim and getting organized.', '🛬'], ['06:30', 'Pick up rental car', 'Collect the first rental car and leave the airport.', '🚗'], ['09:00', 'Breakfast at The Griddle Cafe', 'Famous oversized pancakes, then check in or drop bags at Park Plaza Lodge.', '🥞'], ['11:00', 'Hollywood Blvd attractions', 'Ovation Hollywood, the Hollywood Wax Museum, the Maze of Mirrors and Chaos 5D Adventure.', '⭐'], ['15:00', 'Back to the hotel to rest', 'Recharge after the flight and the morning out.', '😴'], ['18:00', 'Evening: The Grove', 'Festive Christmas lights, the big tree, fake snow at 7 and 8pm, fountain show and dinner.', '🎄']],
        ['The Grove is festive at Christmas - the tree, lights and fake snow at 7 and 8pm; easy flat walking and dinner on site.', 'Easy evening after a full first day - keep it relaxed with the jet lag.', 'Make sure to have a car seat/booster for the kids in the rental.'],
        ['Los Angeles International Airport', 'Park Plaza Lodge Hotel Los Angeles', 'Ovation Hollywood', 'Hollywood Wax Museum Los Angeles', 'The Grove Los Angeles'], { duration: 'Flight & arrival day', walking: 'Moderate', weather: { label: 'Los Angeles weather', href: wx.la }, places: ['The Grove Los Angeles'] }),

      day(2, '19/12', 'Saturday, 19/12/2026', 'Los Angeles: optional attractions', 'Los Angeles - pick what suits the day',
        'A flexible LA day: choose from a few family-friendly attractions depending on energy and the weather.',
        [['09:00', 'Dunkin Donuts', 'Coffee and donuts before the museum.', '🍩'], ['10:00', 'California Science Center', 'Home of the Space Shuttle Endeavour; free general admission. Spent the day here until 17:00.', '🚀'], ['12:30', 'Quick lunch at the CSC food court', 'A fast bite inside the Science Center.', '🍔'], ['18:00', 'Haagen-Dazs at The Grove', 'Ice cream at The Grove, then back to the hotel.', '🍦']],
        ['The California Science Center is free (IMAX / special exhibits cost extra); easy to spend most of a day here.'],
        ['California Science Center Los Angeles'], { duration: 'Flexible day', walking: 'Moderate', badge: 'Flexible', weather: { label: 'Los Angeles weather', href: wx.la }, places: ['California Science Center Los Angeles'] }),

      day(3, '20/12', 'Sunday, 20/12/2026', 'Moving to San Diego', 'Los Angeles > San Diego - Romano family',
        'Check out of the LA hotel and drive south to San Diego (about two hours) to stay with the Romano family.',
        [['08:00', 'Checked out of Park Plaza Lodge', 'Bags in the car for the day.', '🧳'], ['08:30', 'Lake Hollywood Park', 'Morning photos with the Hollywood sign.', '📸'], ['09:30', 'Breakfast at Urth Caffe', 'Drove over via Rodeo Drive.', '🥐'], ['11:00', 'Drive to San Diego', 'South on I-5, about two hours.', '🚗'], ['12:30', 'Arrive in San Diego', 'Reached the Romano family around noon.', '🏡'], ['13:30', 'BBQ lunch with the Romano family', 'Welcome barbecue with the hosts.', '🍖'], ['18:00', 'Christmas lights', 'Out to see neighborhood houses with Christmas decorations.', '🎄']],
        ['Lake Hollywood Park is a quick, free photo stop with easy street parking.', 'Coordinate an estimated arrival time with the Romano family.', 'Bring a small gift for the hosts.'],
        ['Lake Hollywood Park', 'Urth Caffe Los Angeles', 'San Diego CA'], { duration: 'Transfer day', walking: 'A little', badge: 'Transfer' }),

      day(4, '21/12', 'Monday, 21/12/2026', 'San Diego: USS Midway and UTC', 'San Diego base',
        'USS Midway Museum on the downtown waterfront, a quick La Jolla sea lion stop, then shopping and an escape room at Westfield UTC.',
        [['11:00', 'USS Midway Museum', 'Toured the aircraft carrier on the downtown waterfront.', '✈️'], ['14:00', 'Lunch', 'Around the Embarcadero.', '🍔'], ['15:30', 'La Jolla Cove', 'A short stop to see the sea lions.', '🦭'], ['17:00', 'Westfield UTC', 'Shopping and an escape room.', '🧩']],
        ['USS Midway has a great free audio tour; allow 2-3 hours.', 'La Jolla Cove: keep your distance from the sea lions.'],
        ['USS Midway Museum San Diego', 'La Jolla Cove', 'Westfield UTC San Diego'], { duration: 'Full day', walking: 'Moderate', weather: { label: 'San Diego weather', href: wx.sd } }),

      day(5, '22/12', 'Tuesday, 22/12/2026', 'SeaWorld San Diego', 'San Diego base',
        'A theme-park day for the kids at SeaWorld San Diego: marine shows, animal exhibits and family rides.',
        [['09:30', 'Arrive at opening', 'Get there early to beat the lines.', '🐬'], ['13:00', 'Lunch in the park', 'A break and some rest.', '🍟'], ['16:00', 'More shows and rides', 'A final loop before heading back.', '🦈'], ['18:00', 'Dinner at In-N-Out Burger', 'Classic California burgers after the park.', '🍔'], ['20:30', 'Evening at home', 'Gil and Gili went out; stayed in with the kids and played games.', '🎲']],
        ['Check the show schedule on arrival and plan around the big shows.', 'Check height/age rules for rides.', 'Entry was free - no cost for the group.'],
        ['SeaWorld San Diego', 'In-N-Out Burger San Diego'], { duration: 'Full day', walking: 'A lot', weather: { label: 'San Diego weather', href: wx.sd } }),

      day(6, '23/12', 'Wednesday, 23/12/2026', 'San Diego: Mission Bay and escape room', 'San Diego base',
        'A relaxed San Diego day: a picnic at Mission Bay Park and a second escape room.',
        [['12:30', 'Picnic at Mission Bay Park', 'Lunch and relaxing by the bay.', '🧺'], ['17:00', 'Escape room', 'A second escape room; Gil and Gili go shopping meanwhile.', '🧩'], ['19:00', 'Dinner at Panda Express', 'A quick bite after the escape room.', '🥡'], ['20:30', 'Evening at the Romano family', 'Coffee, apple pie by Gili and roasted marshmallows on the fire pit.', '🔥'], ['00:00', 'Seven Mile Casino', 'Late-night poker until about 3:30 AM.', '🃏']],
        ['Mission Bay Park has lawns, paths and calm beaches - easy for the kids.'],
        ['Mission Bay Park San Diego'], { duration: 'Full day', walking: 'Moderate', tone: 'sea', weather: { label: 'San Diego weather', href: wx.sd } }),

      day(7, '24/12', 'Thursday, 24/12/2026', 'Christmas Eve', 'San Diego - Romano family',
        'Christmas Eve with the Romano family - the family Christmas this year. A relaxed day with a holiday feel, and pack tonight for the early flight tomorrow.',
        [['10:00', 'Las Americas Premium Outlets', 'Shopping near the border (San Ysidro).', '🛍️'], ['14:00', 'Holiday prep', 'Help with preparations, last-minute shopping.', '🎄'], ['18:00', 'Christmas Eve', 'A festive dinner with the hosts.', '🕯️'], ['21:00', 'Pack for the road trip', 'Bags ready - the flight to Phoenix is mid-morning tomorrow.', '🧳']],
        ['The Dec 25 flight is mid-morning, so Christmas Eve is the main family Christmas - plan the celebration tonight.', 'Pack tonight and arrange small gifts in advance.', 'Return the first rental car in San Diego in the morning before the flight.'],
        ['Las Americas Premium Outlets San Ysidro', 'San Diego CA'], { duration: 'Family day', walking: 'Optional', badge: 'Holiday', tone: 'gold' }),

      day(8, '25/12', 'Friday, 25/12/2026', 'Christmas Day: fly to Phoenix, drive to Sedona', 'San Diego > fly > Phoenix > Sedona',
        'The road trip begins on Christmas Day: an early goodbye, return the first car, fly to Phoenix, pick up the van, grab groceries and drive to Sedona.',
        [['08:00', 'Return car in San Diego', 'Early start - drop the first rental before the flight.', '🚗'], ['10:55', 'Fly San Diego to Phoenix', 'Southwest WN 4452, nonstop, arrives 13:15. Pick up the van.', '✈️'], ['13:30', 'Grocery stop', 'Stock up on food and supplies in Phoenix (most attractions are closed on Christmas Day).', '🛒'], ['14:30', 'Lunch at Dennys', 'A bite in Phoenix before the drive.', '🍳'], ['17:30', 'Drive to Sedona', 'About a 2-hour drive, Red Rock Scenic Byway into town.', '🌄'], ['19:30', 'Arrived at the Sedona Airbnb', 'Checked in at the house near Bell Rock for an easy first evening among the red rocks.', '🏨']],
        ['The flight is Christmas morning (departs 10:55) - the family Christmas is really Christmas Eve the night before.', 'This swaps the San Diego car for the Phoenix van (one-way to Las Vegas).', 'Montezuma Castle is closed on Christmas Day, so this is a travel-and-settle-in day - stock up on groceries since shops/attractions are mostly closed.'],
        ['Phoenix Sky Harbor Airport', 'Sedona AZ'], { duration: 'Fly & drive day', walking: 'Light', badge: 'Road trip', tone: 'clay', weather: { label: 'Sedona weather', href: wx.sedona } }),

      day(9, '26/12', 'Saturday, 26/12/2026', 'Sedona: Fay Canyon and Seven Sacred Pools', 'Sedona',
        'Two easy red-rock hikes with a Starbucks stop, and a big early dinner at the house around 17:00. Weather: 11C / -1C, clear.',
        [['09:30', 'Leave the Sedona house', 'About 30-35 min drive via SR-179 and West 89A to Fay Canyon Trailhead.', '🚙'], ['10:00', 'Fay Canyon Trail', 'Easy flat 2.1-mile round trip with a hidden natural arch, about 1-1.5 hrs. Red Rock Pass is $5 per day.', '🥾'], ['14:30', 'Starbucks on West 89A', 'Coffee and snack break at 1885 W State Rte 89A.', '☕'], ['15:00', 'Seven Sacred Pools via Posse Grounds Park and Ride', 'Park at Posse Grounds Park and Ride (20 Carruth Dr). Soldier Pass parking is closed to cars on Saturdays, so take the free Sedona Shuttle Route 14 (every 50 min, 8-min ride, last outbound 16:10) for the easy ~1-mile round trip to Seven Sacred Pools and Devils Kitchen.', '💧'], ['18:00', 'Back at the house for dinner', 'Got back to the Airbnb around 18:00 for a big dinner together.', '🍽️'], ['19:00', 'Outdoor hot tub', 'The kids and Gabi in the hot tub under the Sedona sky.', '♨️']],
        ['Weather: 11C / -1C, clear. Layers for a cold morning and near-freezing evening.', 'On Saturdays, Soldier Pass parking is closed to cars. Park at Posse Grounds Park and Ride (20 Carruth Dr) and take the free Sedona Shuttle Route 14. It runs every 50 min, so check the next departure before leaving Starbucks. Last outbound is 16:10.', 'Red Rock Pass is $5 per day for Fay Canyon. Both hikes are easy and work for the kids.'],
        ['25 White Horse Way Sedona AZ 86351', 'Fay Canyon Trailhead Sedona', 'Posse Grounds Park and Ride 20 Carruth Dr Sedona AZ', 'Starbucks 1885 W State Rte 89A Sedona AZ', '25 White Horse Way Sedona AZ 86351'], { duration: 'Full day', walking: 'Moderate', tone: 'clay', weather: { label: 'Sedona weather', href: wx.sedona }, places: ['Seven Sacred Pools Sedona', 'Devils Kitchen Sedona'] }),

      day(10, '27/12', 'Sunday, 27/12/2026', 'Sedona to Page via Flagstaff', 'Sedona > Flagstaff > Sunset Crater > Page',
        'Leave Sedona at checkout and take AZ-179 south and I-17 north to Flagstaff, then continue to Page. Check in at Page from 16:00.',
        [['10:00', 'Leave the Sedona house', 'Check out by 10:00 with the van packed.', '🧳'], ['10:10', 'BoSa Donuts', 'Donuts and coffee at 7000 AZ-179. About 20 min.', '🍩'], ['10:35', 'Bell Rock Vista', 'See the red rocks and take a short, easy walk. About 15 min. Red Rock Pass is $5 per day.', '🌄'], ['13:00', 'Flagstaff pizza lunch', 'Pizza in Flagstaff.', '🍕'], ['15:30', 'Sunset Crater Volcano', 'Short paved loop through the lava fields. Bring warm layers.', '🌋'], ['17:00', 'Navajo Moenave Dinosaur Tracks', 'Real dinosaur footprints a short walk from the parking area; local guides accept tips.', '🦕'], ['19:30', 'Check in at the Page Airbnb', 'Arrive in Page, drop bags and warm up.', '🏨']],
        ['Highway 89A through Oak Creek Canyon is closed due to flood damage. Take AZ-179 south and I-17 north to Flagstaff.', 'Drive and arrival times are estimates. Allow extra time for parking and getting everyone in and out of the van.', 'Sedonuts in West Sedona is an alternative to BoSa Donuts. It closes at noon or when sold out, and is a detour from this route.', 'Page sits at about 4,300 ft and gets cold after dark.'],
        ['25 White Horse Way Sedona AZ 86351', 'BoSa Donuts 7000 AZ-179 Sedona AZ', 'Bell Rock Vista Sedona AZ', 'Downtown Flagstaff AZ', 'Sunset Crater Volcano', 'Navajo Moenave Dinosaur Tracks Tuba City AZ', '52 Rock Reef Bay Page AZ 86040'], { duration: 'Drive & sightseeing', walking: 'Moderate', badge: 'Road trip', tone: 'clay', weather: { label: 'Page weather', href: wx.page }, places: ['Sedonuts Sedona'] }),

      day(11, '28/12', 'Monday, 28/12/2026', 'Page: Antelope Canyon and Horseshoe Bend', 'Page',
        'A full day in Page: a guided tour of the famous slot canyon and the view over Horseshoe Bend.',
        [['11:00', 'Lower Antelope Canyon tour', 'Booked guided walk through the glowing slot canyon (Prime, 11:00).', '📸'], ['13:00', 'Lunch at Fiesta Mexicana', 'A warm Mexican lunch in Page.', '🌮'], ['14:30', 'Horseshoe Bend', 'About 15 min from the Page house; short walk to the overlook.', '🌅'], ['17:30', 'Fireplace and smores', 'Back at the Page house for a fire and smores.', '🔥']],
        ['Lower Antelope Canyon is booked for 11:00 (Prime) - guided tour, five flights of stairs, about an hour. Arrive early.', 'Winter light in the canyon is softer - no beams, but far fewer crowds.', 'Dress warm; mornings are cold in the canyon.', 'Horseshoe Bend is a short walk to a sheer cliff edge with few railings, so hold the kids close. Bring warm layers.'],
        ['Page AZ', 'Antelope Canyon', 'Horseshoe Bend'], { duration: 'Full day', walking: 'Moderate', tone: 'clay', weather: { label: 'Page weather', href: wx.page }, places: ['Antelope Canyon'] }),

      day(12, '29/12', 'Tuesday, 29/12/2026', 'Page to Zion', 'Page > Kanab > Canyon Overlook > AutoCamp Zion',
        'A scenic drive west into Utah to Zion, with a stop in Kanab and the Canyon Overlook Trail on the east side before checking in at AutoCamp Zion for three nights.',
        [['10:30', 'Leave Page', 'Head west on US-89.', '🚗'], ['11:30', 'Little Hollywood, Kanab', 'The old western film-set town.', '🤠'], ['12:00', 'Taro Coffee', 'Coffee stop in Kanab.', '☕'], ['12:30', 'Ice cream at Brown Box', 'Ice cream in Kanab.', '🍨'], ['12:45', 'Canyon Overlook Trail', 'Short 1.6 km round-trip hike (45-60 min) right before the Mount Carmel Tunnel. Park in the roadside pullouts just east of the trailhead (tiny north lot caps length at 19 ft). Use the carrier for Ellie.', '🥾'], ['14:00', 'Through Mount Carmel Tunnel', 'Scenic drive through the tunnel and switchbacks into Zion Canyon.', '🏔️'], ['17:00', 'Dinner at Porters', 'Burgers in Springdale.', '🍔'], ['18:30', 'Check in at AutoCamp Zion', 'Settle into the Airstream suites in Virgin for three nights.', '🏨']],
        ['It is about 2.5 hours driving from Page to AutoCamp Zion, plus stops.', 'The GMC Savana 3500 clears the Zion-Mount Carmel Highway and tunnel limits (35ft 9in long, 11ft 4in tall, 7ft 10in wide).', 'Zion Canyon Shuttle runs 26/12 to 02/01 (08:00-16:30 into the canyon, last bus out at 17:45) and is free.'],
        ['Page AZ', 'Kanab UT', 'Canyon Overlook Trailhead Zion', 'AutoCamp Zion Virgin UT'], { duration: 'Drive & sightseeing', walking: 'Light to moderate', badge: 'Road trip', tone: 'clay', weather: { label: 'Zion weather', href: wx.zion }, places: ['Kanab UT', 'Canyon Overlook Trailhead Zion', 'AutoCamp Zion Virgin UT'] }),

      day(13, '30/12', 'Wednesday, 30/12/2026', 'Zion Canyon: Riverside Walk (+ Emerald Pool if time)', 'AutoCamp Zion > Zion Canyon (shuttle)',
        'Small breakfast at AutoCamp, then into Zion Canyon by free shuttle for the Riverside Walk. Lower Emerald Pool is a bonus on the way back if there is time. No lunch stop - back to AutoCamp for an early dinner.',
        [['09:00', 'Small breakfast at AutoCamp', 'A quick bite; no lunch stop today, so pack snacks and water for the trail.', '🍳'], ['12:15', 'Park at Zion Canyon Visitor Center', 'Parked and boarding the free Zion Canyon shuttle at 12:45 - private cars are not allowed on the Scenic Drive until 02/01. About 40 minutes to the last stop.', '🚌'], ['13:15', 'Riverside Walk (the must-see)', 'Shuttle Stop 9 (Temple of Sinawava). Flat, paved, easy for all the kids, about 3.5 km round trip along the Virgin River to the start of the Narrows. Allow about 1.5 hours.', '🥾'], ['15:30', 'Weeping Rock', 'A short stop at Weeping Rock (Shuttle Stop 7), about 15:30-16:00.', '💧'], ['16:15', 'Shuttle back and pick up the van', 'Back to the Visitor Center and the van.', '🚐'], ['17:00', 'Campfire and barbecue at AutoCamp', 'Back to AutoCamp for a campfire and barbecue.', '🔥']],
        ['Start with the Riverside Walk - if you only do one trail today, this is it.', 'Shuttle runs 08:00-16:30 into the canyon; the last bus out from Stop 9 is at 17:45.', 'Forecast: cloudy and dry during the day, about 1-5C - dress in warm layers.'],
        ['Zion Canyon Visitor Center', 'Temple of Sinawava Zion', 'Zion Lodge', 'Lower Emerald Pool Trail Zion'], { duration: 'Late morning to afternoon', walking: 'Easy to moderate', badge: 'Zion hikes', tone: 'forest', weather: { label: 'Zion weather', href: wx.zion }, places: ['Riverside Walk Zion', 'Lower Emerald Pool Trail Zion'] }),

      day(14, '31/12', 'Thursday, 31/12/2026', 'Zion and New Year\'s Eve', 'Zion (Springdale)',
        'A relaxed Zion morning, then over to St. George for some red-rock climbing and an escape room, and a low-key New Year\'s Eve with the families.',
        [['10:00', 'Breakfast at AutoCamp', 'Relaxed breakfast, 10:00-11:00. No morning trail today.', '🍳'], ['12:00', 'Drive to St. George', 'About 40 min via SR-9 and I-15. No lunch stop today.', '🚐'], ['12:45', 'Red rock canyon stop', 'A quick stop minutes from the escape room - some climbing and photos, and a super-narrow creek passage to squeeze through.', '🧗'], ['13:45', 'Escape room: Mission: Deep Cover (booked)', 'Escapism, 250 Red Cliffs Dr #11, St. George. Submarine room, private, 60 min. 4 adults booked, the 4 kids join free. Arrive 5 min early.', '🔐'], ['15:30', 'Five Guys on the way back', 'Burgers at Five Guys in St. George before heading back toward Springdale.', '🍔'], ['16:30', 'Free afternoon back at camp', 'Rest at AutoCamp before the evening.', '😌'], ['19:00', 'New Year\'s Eve - a night in', 'Staying in at AutoCamp for a quiet, cozy New Year with the families.', '🎆']],
        ['A low-key New Year in Springdale is far easier with young kids than the Vegas Strip at midnight.', 'A good day to go at the kids\' pace after the driving days.', 'Check which restaurants need a New Year\'s Eve reservation.', 'Escape room: sign the waivers from the confirmation email ahead of time (a parent signs for each kid). No photos inside the room; late time is deducted.'],
        ['Zion National Park Springdale', 'Escapism Room Escape Games St George', 'Springdale UT'], { duration: 'Full day', walking: 'Light to moderate', badge: 'New Year', tone: 'gold', weather: { label: 'Zion weather', href: wx.zion }, places: [] }),

      day(15, '01/01', 'Friday, 01/01/2027', 'Zion to Las Vegas - check in + Sphere', 'Zion (Springdale) > Valley of Fire > Lake Mead > Las Vegas',
        'New Year\'s Day: drive from Zion to Las Vegas with a weather-permitting scenic detour through Valley of Fire and along Lake Mead, then check in to Club Wyndham Grand Desert (from 16:00) and an evening with Backstreet Boys at Sphere for Gil and Gili.',
        [['11:00', 'Leave Zion', 'Down I-15 through the Virgin River Gorge, heading for the Valley of Fire turnoff.', '🚗'], ['12:30', 'Valley of Fire State Park', 'Drove through on NV-169 - red sandstone and photo stops.', '🏜️'], ['14:00', 'Lake Mead scenic drive (weather permitting)', 'Northshore Road (NV-167) along the lake toward Vegas. Check for storm closures first - no quick bailout once on it.', '🏞️'], ['14:45', 'Lunch at Rainforest Cafe', 'Arrived in Vegas - late lunch at the Rainforest Cafe.', '🌴'], ['16:00', 'Into Las Vegas', 'Arrive and drop bags.', '🎰'], ['16:30', 'Check in to Club Wyndham Grand Desert', 'Two-bedroom suite just off the Strip.', '🏨'], ['19:00', 'Evening on the Strip', 'Bellagio fountains and the lights.', '🌃'], ['20:00', 'Backstreet Boys at Sphere', 'Confirmed, 8:00pm at Sphere. A night out for Gil and Gili while the others stay with the kids.', '🎤']],
        ['Check-in is from 16:00 - if you arrive earlier, leave bags and start on the Strip.', 'Backstreet Boys at Sphere is a night out for Gil and Gili - booked for 8:00pm on 01/01 (2 tickets). The others stay back with the kids.', 'Weather permitting, detour through Valley of Fire State Park (NV-169) and down Lake Mead Northshore Road (NV-167) - adds about 1.5 to 2 hours. In heavy rain, skip it and take I-15 straight to Vegas (about 2.75 hours), saving Valley of Fire for a drier Vegas day trip.'],
        ['Springdale UT', 'Valley of Fire State Park', 'Lake Mead Northshore Road', 'Club Wyndham Grand Desert Las Vegas', 'Sphere Las Vegas'], { duration: 'Drive & arrival', walking: 'Moderate', tone: 'gold', weather: { label: 'Las Vegas weather', href: wx.lv }, places: ['Sphere Las Vegas', 'Las Vegas Strip'] }),

      day(16, '02/01', 'Saturday, 02/01/2027', 'The Wizard of Oz at Sphere', 'Las Vegas',
        'Morning show: The Wizard of Oz at Sphere (booked), then a relaxed afternoon on the Strip or an optional Valley of Fire / Hoover Dam trip.',
        [['10:15', 'Doors open at Sphere', 'Arrive by 10:15 - no late entry once it starts.', '🚪'], ['11:00', 'The Wizard of Oz at Sphere', 'Booked, 9 seats. Section 305 Row 11 seats 1-8; baby on a lap (seat in 405/16/7).', '🎬'], ['13:00', 'Lunch', 'Back on the Strip after the show.', '🍔'], ['15:00', 'Afternoon: Strip / pool', 'Free time, fountains, family-friendly spots (optional Valley of Fire or Hoover Dam if there is time).', '🛍️']],
        ['Arrive by the 10:15 doors - there is no late entry. Tickets are in the Sphere Account Manager at am.ticketmaster.com/sphere, not the Ticketmaster app. All sales final.', 'Strollers can be checked at Guest Services (level 2 or 6), which also lends noise-canceling headphones - handy for the little ones.', 'Optional afternoon add-on: Valley of Fire (about 1h NE) or Hoover Dam (about 45 min).'],
        ['Sphere Las Vegas', 'Las Vegas Strip', 'Valley of Fire State Park'], { duration: 'Show + afternoon', walking: 'Moderate', tone: 'gold', weather: { label: 'Las Vegas weather', href: wx.lv }, places: ['Sphere Las Vegas', 'Valley of Fire State Park', 'Hoover Dam'] }),

      day(17, '03/01', 'Sunday, 03/01/2027', 'Las Vegas: last day', 'Las Vegas',
        'A last full day in Vegas: the Museum of Ice Cream at AREA15, outlet shopping, an evening show and packing for tomorrow\'s flight.',
        [['10:00', 'Museum of Ice Cream at AREA15 (booked)', 'AREA15, Zone 2 - The Terminals, 3072 Rigel Ave, Building 170. Timed entry at 10:00.', '🍦'], ['13:00', 'Outlets', 'Shopping at the Las Vegas North/South Premium Outlets.', '🛍️'], ['18:00', 'Evening show', 'A family-friendly show on the Strip.', '🎭'], ['21:00', 'Packing', 'Prep for the early flight.', '🧳']],
        ['Family-friendly shows: Cirque du Soleil, magic shows.', 'Book show tickets ahead.', 'Pack and refuel the van tonight - the flight is early.'],
        ['Museum of Ice Cream Las Vegas', 'Las Vegas Strip', 'Las Vegas North Premium Outlets'], { duration: 'Full day', walking: 'Moderate', tone: 'gold', weather: { label: 'Las Vegas weather', href: wx.lv } }),

      day(18, '04/01', 'Monday, 04/01/2027', 'Flying home', 'Las Vegas > Los Angeles > Tel Aviv',
        'Return day: drop the van in Vegas, an internal flight to Los Angeles, and a direct flight to Tel Aviv.',
        [['06:00', 'Return rental van', 'Drop the Alamo van in Las Vegas by 07:00.', '🚗'], ['07:00', 'Check in for LY4479', 'Security for the internal flight.', '🛫'], ['09:56', 'Flight to Los Angeles', 'LAS to LAX, about an hour and a quarter.', '✈️'], ['14:00', 'Flight LY6 to Tel Aviv', 'Direct flight home, landing 05/01.', '🛬']],
        ['Confirm the van drop-off location (Las Vegas, 7135 Gilespie St) ahead of time.', 'The gap between landing at LAX (11:14) and departure (14:00) is about 2h45 - make sure there is enough time for the transfer.', 'Keep passports and boarding passes handy.'],
        ['Harry Reid International Airport Las Vegas', 'Los Angeles International Airport'], { duration: 'Flight day', walking: 'A little', weather: { label: 'Las Vegas weather', href: wx.lv } })
    ],
    useful: {
      emergency: [
        { label: 'Emergency (police/ambulance/fire)', value: '911', href: 'tel:911' },
        { label: 'Israeli Consulate in Los Angeles', value: '+1-323-852-5500', href: 'tel:+13238525500' },
        { label: 'Harel insurance - 24h hotline', value: '+972-3-7547030', href: 'tel:+97237547030' },
        { label: 'Harel - WhatsApp 24h', value: '+972-52-7544589', href: 'https://wa.me/972527544589', caption: 'Tap to open WhatsApp' }
      ],
      carRental: {
        provider: 'Two rentals (Avis + Alamo)', title: 'Rental cars in the US',
        status: 'Both booked', pickup: 'Car 1 (Avis): LAX, 18/12 06:30. Car 2 (Alamo): Phoenix, 25/12 13:30',
        return: 'Car 1: San Diego Airport, 25/12 10:00. Car 2: Las Vegas (7135 Gilespie St), 04/01 07:00',
        vehicle: 'Car 2: Fullsize 15-passenger van (Ford Transit Wagon or similar)', deposit: 'Per rental policy',
        requirements: 'Two one-way rentals, both booked. Car 1 (Avis): LAX 18/12 06:30 to San Diego Airport 25/12 10:00, for LA and San Diego. Car 2 (Alamo): a fullsize van from Phoenix (1805 E Sky Harbor Cir S) on 25/12 13:30, one-way to Las Vegas (7135 Gilespie St) on 04/01 07:00, for the road trip with both families. Each driver needs an international license and a credit card; bring car seats/boosters.',
        alertTitle: '',
        warning: '',
        document: ''
      },
      weather: [
        { name: 'Los Angeles', dates: '18/12 - 20/12', note: 'Actual: warm and sunny, 23-27C; light rain on 20/12', href: wx.la, coords: [34.05, -118.24], expHigh: 27, expLow: 10 },
        { name: 'San Diego', dates: '20/12 - 25/12', note: 'Actual: mild, foggy mornings, brief rain 21/12 (16-22C)', href: wx.sd, coords: [32.72, -117.16], expHigh: 22, expLow: 5 },
        { name: 'Sedona', dates: '25/12 - 27/12', note: 'Actual: cool and clear, cold nights (~15/1C)', href: wx.sedona, coords: [34.87, -111.76], expHigh: 15, expLow: 1 },
        { name: 'Page', dates: '27/12 - 29/12', note: 'Actual: cold high desert, overcast; nights to -4C', href: wx.page, coords: [36.91, -111.46], expHigh: 9, expLow: -4 },
        { name: 'Zion', dates: '29/12 - 01/01', note: 'Actual 29-30/12: overcast, mild (13-14/4-6C); forecast 31/12: overcast (14/7C)', href: wx.zion, coords: [37.20, -112.99], expHigh: 14, expLow: 4 },
        { name: 'Las Vegas', dates: '01/01 - 04/01', note: 'Forecast: wet - showers 01-02/01, clearing 03/01 (7-14C)', href: wx.lv, coords: [36.11, -115.17], expHigh: 14, expLow: 7 }
      ]
    },
    documents: [
      { id: 'doc-flight', title: 'EL AL flights (LY5 / LY4479 / LY6)', category: 'Flights', status: 'Confirmed', note: 'Outbound LY5 on 18/12 (TLV to LAX), internal LY4479 on 04/01 (LAS to LAX), return LY6 on 04/01 (LAX to TLV).', href: '' },
      { id: 'doc-sdphx', title: 'San Diego to Phoenix flight (Southwest WN 4452)', category: 'Flights', status: 'Confirmed', note: '25/12, departs 10:55 SAN, arrives 13:15 PHX, nonstop.', href: '' },
      { id: 'doc-parkplaza', title: 'Park Plaza Lodge - Los Angeles', category: 'Lodging', status: 'Confirmed', note: '18/12 - 20/12 - 2 nights in Los Angeles.', href: '' },
      { id: 'doc-romano', title: 'San Diego stay - Romano family', category: 'Lodging', status: 'Hosted', note: 'Staying with the Romano family in San Diego, roughly 20/12 - 25/12.', href: '' },
      { id: 'doc-roadtrip-stays', title: 'Road-trip stays (Sedona, Page, Zion)', category: 'Lodging', status: 'Booked', note: 'All booked: Sedona Airbnb 2n (25-27/12), Page Airbnb 2n (27-29/12), AutoCamp Zion 3n (29/12-01/01).', href: '' },
      { id: 'doc-vegas', title: 'Club Wyndham Grand Desert - Las Vegas', category: 'Lodging', status: 'Confirmed', note: '01/01 - 04/01, 3 nights, non-smoking two-bedroom suite with kitchen. 265 East Harmon Avenue.', href: '' },
      { id: 'doc-car', title: 'Rental cars (Avis + Alamo)', category: 'Transport', status: 'Confirmed', note: 'Car 1 (Avis): LAX to San Diego Airport, 18/12 06:30 - 25/12 10:00. Car 2 (Alamo): fullsize van, Phoenix to Las Vegas, 25/12 13:30 - 04/01 07:00.', href: '' },
      { id: 'doc-insurance', title: 'Travel insurance - Harel', category: 'Documents', status: 'To update', note: 'Harel travel health insurance, Ganam family. The policy details for this trip are to be updated. 24h Harel emergency hotline.', href: '' }
    ],
    sharedExpenses: {
      note: 'Costs shared between the Ganam and Romano families. Each family\'s own flights, insurance and personal costs are not included.',
      items: [
        { item: 'Alamo van (Phoenix to Las Vegas)', total: '$1,908', paidBy: 'Ganam (on pickup)' },
        { item: 'Sedona Airbnb (2 nights)', total: '$1,584.17', paidBy: 'Romano' },
        { item: 'AutoCamp Zion (3 nights)', total: '$1,466', paidBy: 'Romano' },
        { item: 'The Wizard of Oz at Sphere', total: '$1,303.50', paidBy: 'Romano' },
        { item: 'Club Wyndham, Las Vegas (3 nights)', total: '$1,170', paidBy: 'Ganam' },
        { item: 'Page Airbnb (2 nights)', total: '$1,049.40', paidBy: 'Romano' },
        { item: 'Backstreet Boys at Sphere', total: '$936.50', paidBy: 'Romano' },
        { item: 'Lower Antelope Canyon', total: '$802', paidBy: 'Romano' },
        { item: 'Road-trip groceries', total: '$167', paidBy: 'Ganam' },
        { item: 'Escape rooms (x2)', total: '$550', paidBy: 'Ganam' },
        { item: 'Costco (Ganam shopping)', total: '$170', paidBy: 'Romano', kind: 'debt' },
        { item: 'Sweater for Tom', total: '$120', paidBy: 'Ganam', kind: 'debt' },
        { item: 'Ron shoes (Amazon)', total: '$40', paidBy: 'Romano', kind: 'debt' },
        { item: 'Safeway Instacart, 26/12/2026', total: '$106.93', paidBy: 'Romano' },
        { item: 'Fuel for the van', total: '$69', paidBy: 'Romano' },
        { item: 'Groceries, 27/12/2026', total: '$188', paidBy: 'Ganam' },
        { item: 'Morning donuts (BoSa)', total: '$33', paidBy: 'Ganam' },
        { item: 'Sunset Crater + Dinosaur Tracks', total: '$35', paidBy: 'Ganam' },
        { item: 'Lunch at Fiesta Mexicana, 28/12', total: '$246', paidBy: 'Ganam' },
        { item: 'Horseshoe Bend parking', total: '$35', paidBy: 'Ganam' },
        { item: 'Walmart groceries, 28/12', total: '$88', paidBy: 'Ganam' },
        { item: 'Dinner at Porters (burgers), 29/12', total: '$255', paidBy: 'Ganam' },
        { item: 'Smiths Instacart, 30/12/2026', total: '$130.33', paidBy: 'Romano' },
        { item: 'Escapism escape room, 31/12/2026', total: '$128.06', paidBy: 'Romano' },
        { item: 'Fuel for the van (31/12)', total: '$82', paidBy: 'Ganam' },
        { item: 'Water and firewood (31/12)', total: '$33', paidBy: 'Ganam' },
        { item: 'Museum of Ice Cream (AREA15)', total: '$432', paidBy: 'Ganam' },
        { item: 'Valley of Fire entrance', total: '$18', paidBy: 'Ganam' },
        { item: 'Rainforest Cafe lunch (01/01)', total: '$220', paidBy: 'Ganam' },
        { item: 'Parking at Rainforest Cafe', total: '$25', paidBy: 'Ganam' }
      ],
      total: '$13,390.89',
      summary: 'Paid so far: Romano $7,785.89, Ganam $5,605. After the agreed splits, Ganam owes Romano about $1,138.04 to settle up.'
    },
    attractions: [
      { id: 'a-sciencecenter', name: 'California Science Center', category: 'Los Angeles', desc: 'Free science museum in Exposition Park; home of the Space Shuttle Endeavour.', maps: map('California Science Center Los Angeles') },
      { id: 'a-ovation', name: 'Ovation Hollywood', category: 'Los Angeles', desc: 'Shopping and entertainment complex on Hollywood Blvd, by the Dolby Theatre and Walk of Fame.', maps: map('Ovation Hollywood') },
      { id: 'a-waxmuseum', name: 'Hollywood Wax Museum', category: 'Los Angeles', desc: 'Wax figures of film and TV stars on Hollywood Blvd.', maps: map('Hollywood Wax Museum Los Angeles') },
      { id: 'a-mazeofmirrors', name: "Hannah's Maze of Mirrors", category: 'Los Angeles', desc: 'Mirror maze at the Hollywood Wax Museum entertainment center.', maps: map('Hannahs Maze of Mirrors Hollywood') },
      { id: 'a-chaos5d', name: 'Chaos 5D Adventure', category: 'Los Angeles', desc: 'Interactive 5D ride at the Hollywood Wax Museum entertainment center.', maps: map('Chaos 5D Ride Hollywood') },
      { id: 'a-santamonica', name: 'Santa Monica Pier', category: 'Los Angeles', desc: 'A pier with a Ferris wheel and beach in LA.', maps: map('Santa Monica Pier') },
      { id: 'a-griffith', name: 'Griffith Observatory', category: 'Los Angeles', desc: 'An observatory with a view of the Hollywood sign.', maps: map('Griffith Observatory') },
      { id: 'a-grove', name: 'The Grove', category: 'Los Angeles', desc: 'Outdoor shopping and dining complex by the Original Farmers Market; very festive at Christmas.', maps: map('The Grove Los Angeles') },
      { id: 'a-sdzoo', name: 'San Diego Zoo', category: 'San Diego', desc: 'One of the world\'s top zoos.', maps: map('San Diego Zoo') },
      { id: 'a-balboa', name: 'Balboa Park', category: 'San Diego', desc: 'A huge park with museums and gardens in San Diego.', maps: map('Balboa Park San Diego') },
      { id: 'a-seaworld', name: 'SeaWorld San Diego', category: 'San Diego', desc: 'A marine park with shows and rides.', maps: map('SeaWorld San Diego') },
      { id: 'a-lajolla', name: 'La Jolla Cove', category: 'San Diego', desc: 'A beautiful cove with seals and sea lions.', maps: map('La Jolla Cove') },
      { id: 'a-coronado', name: 'Coronado Beach', category: 'San Diego', desc: 'A wide beach with a historic hotel in San Diego.', maps: map('Coronado Beach San Diego') },
      { id: 'a-midway', name: 'USS Midway Museum', category: 'San Diego', desc: 'An aircraft-carrier museum in San Diego harbor.', maps: map('USS Midway Museum') },
      { id: 'a-oldtown', name: 'Old Town San Diego', category: 'San Diego', desc: 'The historic Mexican quarter, food and souvenirs.', maps: map('Old Town San Diego State Historic Park') },
      { id: 'a-sedona', name: 'Sedona red rocks', category: 'Road trip', desc: 'Red-rock scenery, easy trails and the Red Rock Scenic Byway.', maps: map('Sedona AZ') },
      { id: 'a-chapel', name: 'Chapel of the Holy Cross', category: 'Road trip', desc: 'A striking chapel built into the red rock in Sedona.', maps: map('Chapel of the Holy Cross Sedona') },
      { id: 'a-flagstaff', name: 'Flagstaff / Lowell Observatory', category: 'Road trip', desc: 'Route 66 mountain town; Lowell Observatory, where Pluto was discovered.', maps: map('Lowell Observatory Flagstaff') },
      { id: 'a-horseshoe', name: 'Horseshoe Bend', category: 'Road trip', desc: 'The famous horseshoe-shaped bend of the Colorado River near Page.', maps: map('Horseshoe Bend Page') },
      { id: 'a-antelope', name: 'Lower Antelope Canyon', category: 'Road trip', desc: 'A glowing slot canyon near Page - booked guided tour on 28/12 at 11:00.', maps: map('Lower Antelope Canyon') },
      { id: 'a-lakepowell', name: 'Lake Powell / Glen Canyon Dam', category: 'Road trip', desc: 'A huge desert reservoir and dam with sweeping overlooks.', maps: map('Lake Powell') },
      { id: 'a-kanab', name: 'Kanab, UT', category: 'Road trip', desc: 'A little western film town ("Little Hollywood") between Page and Zion.', maps: map('Kanab UT') },
      { id: 'a-zion', name: 'Zion National Park', category: 'Road trip', desc: 'Towering canyon walls and easy valley trails from Springdale.', maps: map('Zion National Park Springdale') },
      { id: 'a-bryce', name: 'Bryce Canyon (optional day trip)', category: 'Road trip', desc: 'Orange hoodoos, stunning with snow - optional day trip from Zion (~1.5-2h each way).', maps: map('Bryce Canyon National Park') },
      { id: 'a-bellrock', name: 'Bell Rock Path (Sedona)', category: 'Road trip', desc: 'A short, flat, easy red-rock trail - great for the kids.', maps: map('Bell Rock Sedona') },
      { id: 'a-tlaquepaque', name: 'Tlaquepaque (Sedona)', category: 'Road trip', desc: 'A pretty arts-and-crafts village with shops and restaurants.', maps: map('Tlaquepaque Arts Village Sedona') },
      { id: 'a-jeeptour', name: 'Sedona Jeep tour (optional)', category: 'Road trip', desc: 'An optional guided off-road red-rock adventure (e.g. Broken Arrow).', maps: map('Pink Jeep Tours Sedona') },
      { id: 'a-wahweap', name: 'Wahweap Overlook (Lake Powell)', category: 'Road trip', desc: 'A sweeping overlook of Lake Powell near Page.', maps: map('Wahweap Overlook Page') },
      { id: 'a-zioncanyondrive', name: 'Zion Canyon Scenic Drive', category: 'Road trip', desc: 'The main canyon road - usually drivable yourself in winter.', maps: map('Zion Canyon Scenic Drive') },
      { id: 'a-riverside', name: 'Riverside Walk (Zion)', category: 'Road trip', desc: 'A flat, paved, kid-friendly trail along the Virgin River.', maps: map('Riverside Walk Zion') },
      { id: 'a-emerald', name: 'Lower Emerald Pools (Zion)', category: 'Road trip', desc: 'A short, easy loop to the pools.', maps: map('Emerald Pools Zion') },
      { id: 'a-parus', name: 'Pa\'rus Trail (Zion)', category: 'Road trip', desc: 'A paved, stroller-friendly riverside trail from the visitor center.', maps: map('Pa\'rus Trail Zion') },
      { id: 'a-strip', name: 'Las Vegas Strip', category: 'Las Vegas', desc: 'The hotel-and-lights boulevard of Las Vegas.', maps: map('Las Vegas Strip') },
      { id: 'a-sphere', name: 'Sphere', category: 'Las Vegas', desc: 'The Sphere venue - two booked shows: Backstreet Boys 01/01 8:00pm (2 adults) and The Wizard of Oz 02/01 11:00am (whole group).', maps: map('Sphere Las Vegas') },
      { id: 'a-valleyoffire', name: 'Valley of Fire State Park', category: 'Las Vegas', desc: 'Stunning red sandstone with easy trails, about an hour NE of Las Vegas.', maps: map('Valley of Fire State Park') },
      { id: 'a-hoover', name: 'Hoover Dam', category: 'Las Vegas', desc: 'A huge dam about 45 minutes from Las Vegas.', maps: map('Hoover Dam') },
      { id: 'a-bellagio', name: 'Bellagio Fountains', category: 'Las Vegas', desc: 'The water-fountain show in front of the Bellagio.', maps: map('Bellagio Fountains Las Vegas') },
      { id: 'a-outlets', name: 'Las Vegas Premium Outlets', category: 'Shopping', desc: 'Large outlet malls in Las Vegas.', maps: map('Las Vegas North Premium Outlets') }
    ],
    mapPoints: [
      { name: 'LAX airport', type: 'attraction', coords: [33.9416, -118.4085], maps: map('Los Angeles International Airport') },
      { name: 'Park Plaza Lodge - hotel 18-20/12', type: 'hotel', coords: [34.0555, -118.3620], maps: map('Park Plaza Lodge Hotel Los Angeles') },
      { name: 'California Science Center', type: 'attraction', coords: [34.0156, -118.2869], maps: map('California Science Center Los Angeles') },
      { name: 'Griffith Observatory', type: 'attraction', coords: [34.1184, -118.3004], maps: map('Griffith Observatory') },
      { name: 'Hollywood Sign viewpoint (Lake Hollywood Park)', type: 'attraction', coords: [34.1217, -118.3215], maps: map('Lake Hollywood Park') },
      { name: 'The Grove', type: 'attraction', coords: [34.0722, -118.3576], maps: map('The Grove Los Angeles') },
      { name: 'Ovation Hollywood', type: 'attraction', coords: [34.1019, -118.3390], maps: map('Ovation Hollywood') },
      { name: 'Hollywood Wax Museum', type: 'attraction', coords: [34.1016, -118.3401], maps: map('Hollywood Wax Museum Los Angeles') },
      { name: "Hannah's Maze of Mirrors", type: 'attraction', coords: [34.1017, -118.3399], maps: map('Hannahs Maze of Mirrors Hollywood') },
      { name: 'Chaos 5D Adventure', type: 'attraction', coords: [34.1015, -118.3403], maps: map('Chaos 5D Ride Hollywood') },
      { name: 'Romano family home - San Diego', type: 'hotel', coords: [32.7157, -117.1611], maps: map('San Diego CA') },
      { name: 'San Diego Zoo', type: 'attraction', coords: [32.7353, -117.1490], maps: map('San Diego Zoo') },
      { name: 'Balboa Park', type: 'attraction', coords: [32.7341, -117.1446], maps: map('Balboa Park San Diego') },
      { name: 'La Jolla Cove', type: 'attraction', coords: [32.8508, -117.2713], maps: map('La Jolla Cove') },
      { name: 'Coronado Beach', type: 'attraction', coords: [32.6859, -117.1831], maps: map('Coronado Beach San Diego') },
      { name: 'USS Midway Museum', type: 'attraction', coords: [32.7137, -117.1751], maps: map('USS Midway Museum') },
      { name: 'USS Midway Museum', type: 'attraction', coords: [32.7137, -117.1751], maps: map('USS Midway Museum') },
      { name: 'Phoenix Sky Harbor Airport', type: 'attraction', coords: [33.4342, -112.0116], maps: map('Phoenix Sky Harbor Airport') },
      { name: 'Sedona - overnight 25-27/12', type: 'hotel', coords: [34.8697, -111.7610], maps: map('Sedona AZ') },
      { name: 'Bell Rock (Sedona)', type: 'attraction', coords: [34.8003, -111.7665], maps: map('Bell Rock Sedona') },
      { name: 'Tlaquepaque (Sedona)', type: 'attraction', coords: [34.8585, -111.7628], maps: map('Tlaquepaque Arts Village Sedona') },
      { name: 'Flagstaff / Lowell Observatory', type: 'attraction', coords: [35.1983, -111.6513], maps: map('Lowell Observatory Flagstaff') },
      { name: 'Horseshoe Bend', type: 'attraction', coords: [36.8791, -111.5104], maps: map('Horseshoe Bend Page') },
      { name: 'Page - overnight 27-29/12', type: 'hotel', coords: [36.9147, -111.4558], maps: map('Page AZ') },
      { name: 'Antelope Canyon', type: 'attraction', coords: [36.8619, -111.3743], maps: map('Antelope Canyon') },
      { name: 'Lake Powell / Glen Canyon Dam', type: 'attraction', coords: [36.9377, -111.4837], maps: map('Lake Powell') },
      { name: 'Wahweap Overlook (Lake Powell)', type: 'attraction', coords: [36.9994, -111.4895], maps: map('Wahweap Overlook Page') },
      { name: 'Kanab, UT', type: 'attraction', coords: [37.0475, -112.5263], maps: map('Kanab UT') },
      { name: 'Bryce Canyon (optional day trip)', type: 'attraction', coords: [37.6283, -112.1676], maps: map('Bryce Canyon National Park') },
      { name: 'AutoCamp Zion - overnight 29/12-01/01', type: 'hotel', coords: [37.2047, -113.0247], maps: map('AutoCamp Zion') },
      { name: 'Valley of Fire State Park', type: 'attraction', coords: [36.4817, -114.5281], maps: map('Valley of Fire State Park') },
      { name: 'Las Vegas - Club Wyndham', type: 'hotel', coords: [36.1147, -115.1728], maps: map('Club Wyndham Grand Desert Las Vegas') },
      { name: 'Sphere (Backstreet Boys 01/01)', type: 'attraction', coords: [36.1211, -115.1620], maps: map('Sphere Las Vegas') },
      { name: 'Hoover Dam', type: 'attraction', coords: [36.0161, -114.7377], maps: map('Hoover Dam') },
      { name: 'Harry Reid Airport - LAS', type: 'attraction', coords: [36.0840, -115.1537], maps: map('Harry Reid International Airport Las Vegas') }
    ],
    routePath: [
      [33.9416, -118.4085],
      [34.0555, -118.3620],
      [32.7157, -117.1611],
      [33.4342, -112.0116],
      [34.8697, -111.7610],
      [36.9147, -111.4558],
      [37.1972, -112.9870],
      [36.1147, -115.1728]
    ]
  };
})();
