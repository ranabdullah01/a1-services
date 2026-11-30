// ============================================================
// SAMPLE / MOCK REVIEWS (for design preview and testing only)
// Replace these with real customer reviews before publishing.
// Fields: name, location, service, rating (3-5), date, text
// ============================================================
const REVIEWS_ARE_SAMPLES = true; // shows the "sample reviews" notice on the page

const REVIEWS = [
  { name: "Jessica M.", location: "Dallas, TX", service: "Air Duct Cleaning", rating: 5, date: "Nov 2026", text: "The technicians showed up on time, laid down floor covers, and showed me before-and-after photos of the ducts. The house feels noticeably less dusty already." },
  { name: "Robert K.", location: "Atlanta, GA", service: "Garage Door Repair", rating: 5, date: "Nov 2026", text: "Broken torsion spring on a Sunday morning. They came out the next day, replaced both springs and lubricated everything. Door is quieter than it's been in years." },
  { name: "Priya S.", location: "Edison, NJ", service: "Dryer Vent Cleaning", rating: 4, date: "Oct 2026", text: "Our dryer was taking two cycles to dry towels. They pulled out a shocking amount of lint. Only reason for 4 stars is the arrival window was a bit wide." },
  { name: "Michael T.", location: "Brooklyn, NY", service: "Chimney Cleaning", rating: 5, date: "Oct 2026", text: "Free inspection was thorough and they didn't try to upsell me. Cleaning was done neatly with zero soot in the living room. Ready for winter." },
  { name: "Angela R.", location: "Orlando, FL", service: "Air Duct Cleaning", rating: 4, date: "Oct 2026", text: "Good job overall and fair price. My allergies have been better since. Would have liked a little more explanation of what they found, but happy with the result." },
  { name: "David L.", location: "San Diego, CA", service: "Garage Door Repair", rating: 3, date: "Sep 2026", text: "Repair itself was fine and the door works, but I had to reschedule once because the part wasn't on the truck. Friendly tech, just some hiccups with logistics." },
  { name: "Samantha W.", location: "Houston, TX", service: "Dryer Vent Cleaning", rating: 5, date: "Sep 2026", text: "Fast, clean and professional. They also found a crushed section of vent behind the dryer and fixed it. Drying time cut in half." },
  { name: "Carlos G.", location: "Miami, FL", service: "Garage Door Repair", rating: 5, date: "Sep 2026", text: "Opener stopped working and the door was stuck halfway. Tech diagnosed a bad logic board and had it running within an hour. Great communication." },
  { name: "Linda H.", location: "Savannah, GA", service: "Chimney Cleaning", rating: 4, date: "Aug 2026", text: "Very knowledgeable crew. They found a cracked flue tile during the free inspection and explained my options clearly. Cleaning was quick." },
  { name: "Kevin O.", location: "Jersey City, NJ", service: "Air Duct Cleaning", rating: 5, date: "Aug 2026", text: "We just moved in and the previous owners had pets. After the duct cleaning the smell is gone. Worth every penny." },
  { name: "Emily C.", location: "Los Angeles, CA", service: "Dryer Vent Cleaning", rating: 4, date: "Aug 2026", text: "Easy to book and the technician was polite and careful. Rooftop vent was fully clogged. Solid service at a reasonable price." },
  { name: "James P.", location: "Buffalo, NY", service: "Garage Door Repair", rating: 4, date: "Jul 2026", text: "Replaced worn rollers and a frayed cable. Door runs smoothly now. Price was a little higher than I expected, but they quoted it upfront." },
  { name: "Maria F.", location: "San Antonio, TX", service: "Chimney Cleaning", rating: 5, date: "Jul 2026", text: "Had a bird's nest blocking the chimney. They removed it, cleaned the flue and installed a cap so it won't happen again. Highly recommend." },
  { name: "Brian N.", location: "Tampa, FL", service: "Air Duct Cleaning", rating: 3, date: "Jul 2026", text: "Decent job. The ducts look cleaner, but the visit ran longer than estimated and I had to leave for work late. Results are good though." },
  { name: "Nicole B.", location: "Marietta, GA", service: "Dryer Vent Cleaning", rating: 5, date: "Jun 2026", text: "I had no idea how much of a fire hazard our vent was. The tech showed me the buildup and cleaned it all out. Very reassuring service." },
  { name: "Steven A.", location: "Sacramento, CA", service: "Chimney Cleaning", rating: 4, date: "Jun 2026", text: "Professional and tidy. They covered the hearth and furniture and vacuumed everything afterwards. Would book again next season." },
  { name: "Rachel D.", location: "Queens, NY", service: "Air Duct Cleaning", rating: 5, date: "Jun 2026", text: "Our apartment HVAC was blowing dust everywhere. After cleaning the airflow is much stronger and the air feels fresher. Great team." },
  { name: "Thomas E.", location: "Austin, TX", service: "Garage Door Repair", rating: 5, date: "May 2026", text: "Door came off the track after my son bumped it with the car. They got it realigned and checked all the hardware with the free inspection. Lifesavers." },
  { name: "Olivia J.", location: "Newark, NJ", service: "Chimney Cleaning", rating: 3, date: "May 2026", text: "Cleaning was done well, but I wish they'd called ahead when running late. The free inspection report was helpful though." },
  { name: "Daniel V.", location: "Jacksonville, FL", service: "Dryer Vent Cleaning", rating: 4, date: "May 2026", text: "Quick 45-minute job, no mess, and the dryer works much better. Good value. Booked them for duct cleaning next." }
];
