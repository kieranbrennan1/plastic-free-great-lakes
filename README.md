# Plastic-Free Great Lakes Challenge (prototype)

A working prototype of our ENGLISH 3304 recommendation to Ohio Sea Grant and Stone Lab: a 12-week,
game-based program for grades 5–12. Student concept only; the six schools and their scores are sample data.

**Open it:** https://kieranbrennan1.github.io/plastic-free-great-lakes/ (or double-click `Start App.command` to run it on this Mac).

## What it does
- **Teacher page**: sign a school up (name, city, students taking part), then for each of the 12 weeks:
  teach the short lesson, host the live quiz, and log the plastic weigh-in (pounds, staff member who checked it, safety box).
- **Live quiz (Kahoot-style)**: the teacher's screen shows a 6-digit PIN; students open **Join a game**, type the PIN and their
  first name, and answer on their own screen. Right and fast answers score up to 1,000 points. "Fill with a sample class"
  adds 20 practice students for demos. Students can join from any phone, tablet or laptop with internet: the teacher's screen and each student device link up
  directly (PeerJS / WebRTC). School networks that block that still work from tabs on the teacher's computer.
  Schools and scores are saved in each teacher's own browser, not shared between computers.
- **Standings**: season or single week, with points **per student** so small schools compete fairly, and a
  "Download social post" button that makes a 1080 x 1080 image of the top 5 for OSG/SL's social media.

## How points work
- Quiz: the class's total quiz points ÷ students taking part.
- Collection: 10,000 points per verified pound ÷ students taking part.
- Top-collector bonus: +1,000 each week for the school with the most pounds per student.
- After week 12 the top school wins the Stone Lab field trip (pending OSG/SL approval and funding).

## Files
`index.html` page · `app.js` all screens and scoring · `content.js` the 12 weeks (lessons, quizzes, collection
categories; edit this to change questions) · `styles.css` look (Ohio State scarlet, Lake Erie blue, Montserrat, as on our poster) ·
`lake.jpg` Put-in-Bay harbor, Eoghanacht, Wikimedia Commons, CC0.

Facts come from the same sources as our poster: RIT (2016), Alliance for the Great Lakes, Ohio Sea Grant, U.S. EPA, NOAA.
