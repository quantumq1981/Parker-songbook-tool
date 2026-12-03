/* app.js — the Charlie Parker Songbook application logic.
 *
 * Extracted verbatim from the single inline <script> that used to sit at the
 * bottom of index.html. That block was 389 KB, 78.8%% of the whole document:
 * every release re-shipped it, it could not be cached independently of the
 * markup, and DOMContentLoaded could not fire until the entire HTML response
 * had arrived and this much script had been parsed and executed.
 *
 * It is loaded with `defer`, listed BEFORE the feature modules so the previous
 * relative order is preserved (the inline block ran ahead of the deferred
 * modules). `defer` still guarantees execution before DOMContentLoaded, and
 * this file only reads the DOM from inside DOMContentLoaded/load handlers and
 * from functions, never at top level, so running after the parser finishes is
 * equivalent to running at the old position.
 */
/* ============================================================
   SONGBOOK DATA — 22 TUNES (v6.0 data model preserved)
============================================================ */
const SONGS = {
  "Anthropology":{key:"Bb",form:"AABA",bars:32,difficulty:"Intermediate",style:"Bebop",structure:"Rhythm Changes",
    description:"Bebop contrafact on 'I Got Rhythm' changes",
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"},{chord:"Dm7/G7",roman:"iii7",scale:"Dorian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Dm7/G7",roman:"iii7",scale:"Dorian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"},{chord:"Dm7/G7",roman:"iii7",scale:"Dorian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"D7",roman:"III7",scale:"Altered"},{chord:"D7",roman:"III7",scale:"Altered"},{chord:"G7",roman:"VI7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"},{chord:"BbΔ7/G7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}]]},
  "Au Privave":{key:"F",form:"Blues",bars:12,difficulty:"Beginner",style:"Blues",structure:"Standard Blues",
    description:"Blues with Bird's characteristic passing chords",
    progression:[
      [{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"Gm7/Ab°7",roman:"ii7",scale:"Dorian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"v7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"Am7/D7",roman:"iii7",scale:"Dorian"}],
      [{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"F7/D7",roman:"I7",scale:"Mixolydian"},{chord:"Gm7/C7",roman:"ii7",scale:"Dorian"}]]},
  "Barbados":{key:"F",form:"Blues",bars:12,difficulty:"Beginner",style:"Blues",structure:"Standard Blues",
    description:"Bebop blues with Parker's signature harmonic movement",
    progression:[
      [{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},
       {chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bbm7",roman:"iv7",scale:"Dorian"},
       {chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"D7",roman:"VI7",scale:"Altered"}],
      [{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},
       {chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"V7",scale:"Altered"}]]},
  "Billie's Bounce":{key:"F",form:"Blues",bars:12,difficulty:"Beginner",style:"Blues",structure:"Standard Blues",
    description:"Bebop blues dedicated to Billie Holiday",
    progression:[
      [{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7/B°7",roman:"IV7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"Am7/D7",roman:"iii7",scale:"Dorian"}],
      [{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"F7/D7",roman:"I7",scale:"Mixolydian"},{chord:"Gm7/C7",roman:"ii7",scale:"Dorian"}]]},
  "Bloomdido":{key:"Bb",form:"Blues",bars:12,difficulty:"Intermediate",style:"Blues",structure:"Standard Blues",
    description:"Fast blues featuring characteristic bebop phrasing",
    progression:[
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Ebm7",roman:"iv7",scale:"Dorian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Dbm7",roman:"bIIIm7",scale:"Dorian"}],
      [{chord:"Cm7",roman:"ii7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7",roman:"ii7",scale:"Dorian"}]]},
  "Blues for Alice":{key:"F",form:"Blues",bars:12,difficulty:"Advanced",style:"Blues",structure:"Bird Blues",
    description:"Bird Blues — bebop reharmonisation of a 12-bar form",
    progression:[
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Em7b5/A7",roman:"VIIø7",scale:"Locrian"},{chord:"Dm7/G7",roman:"vi7",scale:"Dorian"},{chord:"Cm7/F7",roman:"v7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bbm7/Eb7",roman:"iv7",scale:"Dorian"},{chord:"Am7",roman:"iii7",scale:"Dorian"},{chord:"Abm7/Db7",roman:"bIIIm7",scale:"Dorian"}],
      [{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"ii7",scale:"Dorian"}]]},
  "Cheryl":{key:"C",form:"Blues",bars:12,difficulty:"Intermediate",style:"Blues",structure:"Standard Blues",
    description:"12-bar bebop blues with lyrical melody and chromatic ii-V reharmonisation",
    progression:[
      [{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"Gm7",roman:"V7",scale:"Dorian"}],
      [{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Em7/A7",roman:"III7",scale:"Dorian"},{chord:"Dm7",roman:"II7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"}]]},
  "Chi Chi":{key:"Ab",form:"Blues",bars:12,difficulty:"Beginner",style:"Blues",structure:"Standard Blues",
    description:"Blues with bebop passing chords and Bird's signature lines",
    progression:[
      [{chord:"Bbm7/Eb7",roman:"II7",scale:"Dorian"},{chord:"Ab7",roman:"I7",scale:"Mixolydian"},{chord:"Bbm7/Eb7",roman:"II7",scale:"Dorian"},{chord:"Ab7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Ebm7/Ab7",roman:"V7",scale:"Dorian"},{chord:"Db7",roman:"IV7",scale:"Mixolydian"},{chord:"Dbm7",roman:"IV7",scale:"Dorian"},{chord:"Cm7",roman:"III7",scale:"Dorian"}],
      [{chord:"Cbm7",roman:"bIII7",scale:"Dorian"},{chord:"Bbm7",roman:"II7",scale:"Dorian"},{chord:"Eb7",roman:"V7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"III7",scale:"Dorian"}]]},
  "Confirmation":{key:"F",form:"AABA",bars:32,difficulty:"Advanced",style:"Bebop",structure:"Original",
    description:"Fast-tempo bebop original with complex harmony",
    progression:[
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Em7b5/A7",roman:"VIIø7",scale:"Locrian"},{chord:"Dm7/G7",roman:"vi7",scale:"Dorian"},{chord:"Cm7/F7",roman:"v7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Lydian Dominant"},{chord:"Am7/D7",roman:"iii7",scale:"Phrygian"},{chord:"G7",roman:"II7",scale:"Mixolydian"},{chord:"Gm7/C7",roman:"ii7",scale:"Dorian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Em7b5/A7",roman:"VIIø7",scale:"Locrian"},{chord:"Dm7/G7",roman:"vi7",scale:"Dorian"},{chord:"Cm7/F7",roman:"v7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Lydian Dominant"},{chord:"Am7/D7",roman:"iii7",scale:"Phrygian"},{chord:"Gm7/C7",roman:"ii7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Cm7",roman:"v7",scale:"Dorian"},{chord:"Cm7/F7",roman:"v7",scale:"Dorian"},{chord:"BbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"BbΔ7",roman:"IVΔ7",scale:"Lydian"}],
      [{chord:"Ebm7",roman:"bVIIm7",scale:"Dorian"},{chord:"Ab7",roman:"bIII7",scale:"Mixolydian"},{chord:"DbΔ7",roman:"bVIΔ7",scale:"Lydian"},{chord:"Gm7/C7",roman:"ii7",scale:"Dorian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Em7b5/A7",roman:"VIIø7",scale:"Locrian"},{chord:"Dm7/G7",roman:"vi7",scale:"Dorian"},{chord:"Cm7/F7",roman:"v7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Lydian Dominant"},{chord:"Am7/D7",roman:"iii7",scale:"Phrygian"},{chord:"Gm7/C7",roman:"ii7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}]]},
  "Dewey Square":{key:"Eb",form:"AABA",bars:32,difficulty:"Intermediate",style:"Bebop",structure:"Original",
    description:"Bebop original in Eb with characteristic Parker melodic lines",
    progression:[
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Abm7",roman:"IV7",scale:"Dorian"},{chord:"Eb7/Db7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"F7",roman:"II7",scale:"Mixolydian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"},{chord:"EbΔ7/C7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Abm7",roman:"IV7",scale:"Dorian"},{chord:"Eb7/Db7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"F7",roman:"II7",scale:"Mixolydian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Eb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"AbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"Abm7/Db7",roman:"IV7",scale:"Dorian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"EbΔ7/C7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"F7",roman:"II7",scale:"Mixolydian"},{chord:"F7",roman:"II7",scale:"Mixolydian"},{chord:"Fm7",roman:"II7",scale:"Dorian"},{chord:"Bb7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Abm7",roman:"IV7",scale:"Dorian"},{chord:"Eb7/Db7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"F7",roman:"II7",scale:"Mixolydian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"}]]},
  "Donna Lee":{key:"Ab",form:"AABA",bars:32,difficulty:"Advanced",style:"Contrafact",structure:"Indiana",
    description:"Fast bebop line attributed to Parker / Miles Davis",
    progression:[
      [{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"F7",roman:"VI7",scale:"Altered"},{chord:"Bb7",roman:"II7",scale:"Mixolydian"},{chord:"Bb7",roman:"II7",scale:"Mixolydian"}],
      [{chord:"Bbm7",roman:"ii7",scale:"Dorian"},{chord:"Eb7",roman:"V7",scale:"Mixolydian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Ebm7/Ab7",roman:"v7",scale:"Dorian"}],
      [{chord:"DbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"Gb7",roman:"bVII7",scale:"Mixolydian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"F7",roman:"VI7",scale:"Altered"}],
      [{chord:"Bb7",roman:"II7",scale:"Mixolydian"},{chord:"Bb7",roman:"II7",scale:"Mixolydian"},{chord:"Bbm7",roman:"ii7",scale:"Dorian"},{chord:"Eb7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"F7",roman:"VI7",scale:"Altered"},{chord:"Bb7",roman:"II7",scale:"Mixolydian"},{chord:"Bb7",roman:"II7",scale:"Mixolydian"}],
      [{chord:"Gm7b5",roman:"VIIø7",scale:"Locrian"},{chord:"C7",roman:"III7",scale:"Altered"},{chord:"Fm7",roman:"vi7",scale:"Dorian"},{chord:"C7",roman:"III7",scale:"Altered"}],
      [{chord:"Fm7",roman:"vi7",scale:"Dorian"},{chord:"C7",roman:"III7",scale:"Altered"},{chord:"Fm7",roman:"vi7",scale:"Dorian"},{chord:"B°7",roman:"IIø7",scale:"Diminished"}],
      [{chord:"Cm7/F7",roman:"iii7",scale:"Dorian"},{chord:"Bbm7/Eb7",roman:"ii7",scale:"Dorian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7/Eb7",roman:"ii7",scale:"Dorian"}]]},
  "Ko-Ko":{key:"Bb",form:"AABA",bars:32,difficulty:"Advanced",style:"Bebop",structure:"Cherokee",
    description:"Virtuosic bebop — one of Parker's most demanding recordings",
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"v7",scale:"Dorian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Lydian"}],
      [{chord:"EbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"Ab7",roman:"bVII7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"C7",roman:"II7",scale:"Mixolydian"}],
      [{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Fm7/Bb7",roman:"v7",scale:"Dorian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"Ab7",roman:"bVII7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"C#m7/F#7",roman:"IIIm7",scale:"Dorian"},{chord:"BΔ7",roman:"II7",scale:"Ionian"},{chord:"Bm7/E7",roman:"IIm7",scale:"Dorian"},{chord:"AΔ7",roman:"VII7",scale:"Ionian"}],
      [{chord:"Am7/D7",roman:"VIIm7",scale:"Dorian"},{chord:"GΔ7",roman:"VI7",scale:"Ionian"},{chord:"Gm7/C7",roman:"VIm7",scale:"Dorian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"v7",scale:"Dorian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Lydian"}],
      [{chord:"EbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"Ab7",roman:"bVII7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}]]},
  "Moose the Mooche":{key:"Bb",form:"AABA",bars:32,difficulty:"Intermediate",style:"Bebop",structure:"Rhythm Changes",
    description:"Rhythm Changes variation with Parker's signature phrasing",
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"v7",scale:"Dorian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"EbΔ7/Ab7",roman:"IVΔ7",scale:"Lydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Am7",roman:"VII7",scale:"Dorian"},{chord:"D7",roman:"III7",scale:"Altered"},{chord:"Dm7",roman:"iii7",scale:"Dorian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"Gm7",roman:"VI7",scale:"Dorian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"Cm7",roman:"ii7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"ii7",scale:"Dorian"}]]},
  "Now's the Time":{key:"F",form:"Blues",bars:12,difficulty:"Beginner",style:"Blues",structure:"Standard Blues",
    description:"Classic F blues — one of Bird's most famous compositions",
    progression:[
      [{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},
       {chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"D7",roman:"VI7",scale:"Altered"}],
      [{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"V7",scale:"Mixolydian"}]]},
  "Ornithology":{key:"G",form:"AABA",bars:32,difficulty:"Intermediate",style:"Contrafact",structure:"How High the Moon",
    description:"Bebop contrafact on 'How High the Moon'",
    progression:[
      [{chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7",roman:"i7",scale:"Dorian"},{chord:"C7",roman:"IV7",scale:"Mixolydian"}],
      [{chord:"FΔ7",roman:"bVIIΔ7",scale:"Lydian"},{chord:"FΔ7",roman:"bVIIΔ7",scale:"Lydian"},{chord:"Fm7",roman:"bVIIm7",scale:"Dorian"},{chord:"Bb7",roman:"bIII7",scale:"Mixolydian"}],
      [{chord:"Eb7",roman:"bVI7",scale:"Mixolydian"},{chord:"Am7b5/D7",roman:"IIø7",scale:"Locrian"},{chord:"Gm7",roman:"i7",scale:"Dorian"},{chord:"D7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"Bm7",roman:"III7",scale:"Dorian"},{chord:"E7",roman:"VI7",scale:"Altered"},{chord:"Am7",roman:"II7",scale:"Dorian"},{chord:"D7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7",roman:"i7",scale:"Dorian"},{chord:"C7",roman:"IV7",scale:"Mixolydian"}],
      [{chord:"FΔ7",roman:"bVIIΔ7",scale:"Lydian"},{chord:"FΔ7",roman:"bVIIΔ7",scale:"Lydian"},{chord:"Fm7",roman:"bVIIm7",scale:"Dorian"},{chord:"Bb7",roman:"bIII7",scale:"Mixolydian"}],
      [{chord:"Eb7",roman:"bVI7",scale:"Mixolydian"},{chord:"Am7b5/D7",roman:"IIø7",scale:"Locrian"},{chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"GΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Bm7/E7",roman:"III7",scale:"Dorian"},{chord:"Am7/D7",roman:"II7",scale:"Dorian"},{chord:"GΔ7/E7",roman:"IΔ7",scale:"Ionian"},{chord:"Am7/D7",roman:"II7",scale:"Dorian"}]]},
  "Relaxin' at Camarillo":{key:"Bb",form:"Blues",bars:12,difficulty:"Beginner",style:"Blues",structure:"Standard Blues",
    description:"Laid-back blues written during Parker's time in California",
    progression:[
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},
       {chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Edim7",roman:"#IVdim7",scale:"Diminished"},
       {chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Altered"}],
      [{chord:"Cm7",roman:"ii7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},
       {chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Altered"}]]},
  "Scrapple from the Apple":{key:"F",form:"AABA",bars:32,difficulty:"Intermediate",style:"Bebop",structure:"Rhythm Changes",
    description:"Rhythm Changes variation with Parker's signature melodic line",
    progression:[
      [{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bb7/B°7",roman:"IV7",scale:"Mixolydian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Am7/D7",roman:"iii7",scale:"Dorian"}],
      [{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bb7/B°7",roman:"IV7",scale:"Mixolydian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Em7",roman:"VII7",scale:"Dorian"},{chord:"A7",roman:"III7",scale:"Altered"},{chord:"D7",roman:"VI7",scale:"Mixolydian"},{chord:"D7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"G7",roman:"II7",scale:"Mixolydian"},{chord:"G7",roman:"II7",scale:"Mixolydian"},{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bb7/B°7",roman:"IV7",scale:"Mixolydian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}]]},
  "Yardbird Suite":{key:"C",form:"AABA",bars:32,difficulty:"Intermediate",style:"Bebop",structure:"Original",
    description:"One of Parker's most recorded and beloved compositions",
    progression:[
      [{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"iv7",scale:"Dorian"},{chord:"C7/Bb7",roman:"I7",scale:"Mixolydian"},{chord:"A7",roman:"VI7",scale:"Altered"}],
      [{chord:"D7",roman:"II7",scale:"Mixolydian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"Em7/A7",roman:"iii7",scale:"Dorian"},{chord:"Dm7/G7",roman:"ii7",scale:"Dorian"}],
      [{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"iv7",scale:"Dorian"},{chord:"C7/Bb7",roman:"I7",scale:"Mixolydian"},{chord:"A7",roman:"VI7",scale:"Altered"}],
      [{chord:"D7",roman:"II7",scale:"Mixolydian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"CΔ7/B7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Em7",roman:"iii7",scale:"Dorian"},{chord:"F#m7b5/B7",roman:"#IVø7",scale:"Locrian"},{chord:"Em7",roman:"iii7",scale:"Dorian"},{chord:"A7",roman:"VI7",scale:"Altered"}],
      [{chord:"Dm7",roman:"ii7",scale:"Dorian"},{chord:"Em7b5/A7",roman:"IIIø7",scale:"Locrian"},{chord:"D7",roman:"II7",scale:"Mixolydian"},{chord:"D7/Db7",roman:"II7",scale:"Mixolydian"}],
      [{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"iv7",scale:"Dorian"},{chord:"C7/Bb7",roman:"I7",scale:"Mixolydian"},{chord:"A7",roman:"VI7",scale:"Altered"}],
      [{chord:"D7",roman:"II7",scale:"Mixolydian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"ii7",scale:"Dorian"}]]},
  "Parker's Mood":{key:"Bb",form:"Blues",bars:12,difficulty:"Intermediate",style:"Blues",structure:"Slow Blues",
    description:"Slow, soulful blues showcasing Parker's emotional depth and lyrical bebop phrasing",
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},
       {chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7",roman:"vm7",scale:"Dorian"}],
      [{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},
       {chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"G7b9",roman:"VI7",scale:"Altered"}],
      [{chord:"Cm7",roman:"ii7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},
       {chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Altered"}]]},
  "Embraceable You":{key:"F",form:"ABAC",bars:32,difficulty:"Intermediate",style:"Ballad",structure:"Gershwin Standard",
    description:"Gershwin ballad in ABAC form; Parker's version features rich reharmonisation and lyrical bebop phrasing",
    progression:[
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bm7-E7",roman:"VI-II",scale:"Altered"},
       {chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"Ebm7",roman:"bVIIm7",scale:"Dorian"},
       {chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Dm",roman:"vi",scale:"Aeolian"},{chord:"Dm",roman:"vi",scale:"Aeolian"},
       {chord:"Am7",roman:"iii7",scale:"Dorian"},{chord:"D7-G7",roman:"VI7-II7",scale:"Altered"}],
      [{chord:"CΔ7-Am7",roman:"VΔ7-iii7",scale:"Ionian"},{chord:"Dm7-G7",roman:"vii7-II7",scale:"Mixolydian"},
       {chord:"C7",roman:"V7/V",scale:"Mixolydian"},{chord:"C#m7-F#7",roman:"bVI-bII7",scale:"Altered"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bm7-E7",roman:"VI-II",scale:"Altered"},
       {chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"Gm7",roman:"ii7",scale:"Dorian"}],
      [{chord:"Gm7",roman:"ii7",scale:"Dorian"},{chord:"Eb7",roman:"bVII7",scale:"Lydian Dominant"},
       {chord:"FΔ7-Gm7",roman:"IΔ7-ii7",scale:"Ionian"},{chord:"FΔ7-F7",roman:"IΔ7-I7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"Em7b5-A7alt",roman:"VII∅-III7",scale:"Altered"},
       {chord:"Dm",roman:"vi",scale:"Aeolian"},{chord:"Bm7b5-Bbm7",roman:"VI∅-bVIm7",scale:"Locrian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7b5-C7",roman:"ii∅-V7",scale:"Altered"},
       {chord:"Bm7-Dm7",roman:"VI7-vi7",scale:"Dorian"},{chord:"Gm7-C7alt",roman:"ii7-V7",scale:"Altered"}]]},
  "Oh, Lady Be Good":{key:"G",form:"AABA",bars:32,difficulty:"Intermediate",style:"Bebop",structure:"Gershwin Standard",
    description:"Gershwin standard transformed into a high-energy bebop vehicle; Parker burns through two full AABA choruses",
    progression:[
      [{chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"C7",roman:"IV7",scale:"Mixolydian"},
       {chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bm7-Bb7",roman:"iii7-bIII7",scale:"Dorian"}],
      [{chord:"Am7",roman:"ii7",scale:"Dorian"},{chord:"D7",roman:"V7",scale:"Mixolydian"},
       {chord:"Gmaj6-Em7",roman:"I6-vi7",scale:"Ionian"},{chord:"Am7-D7",roman:"ii7-V7",scale:"Mixolydian"}],
      [{chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"C7",roman:"IV7",scale:"Mixolydian"},
       {chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bm7-Bb7",roman:"iii7-bIII7",scale:"Dorian"}],
      [{chord:"Am7",roman:"ii7",scale:"Dorian"},{chord:"D7",roman:"V7",scale:"Mixolydian"},
       {chord:"Gmaj6",roman:"I6",scale:"Ionian"},{chord:"Dm7-G7",roman:"vm7-I7",scale:"Mixolydian"}],
      [{chord:"C",roman:"IV",scale:"Ionian"},{chord:"C#dim7",roman:"#IVdim7",scale:"Diminished"},
       {chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"F#m7b5-B7alt",roman:"VII∅-III7",scale:"Altered"}],
      [{chord:"Em7",roman:"vi7",scale:"Dorian"},{chord:"A7",roman:"II7",scale:"Mixolydian"},
       {chord:"Am7",roman:"ii7",scale:"Dorian"},{chord:"D7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"C7",roman:"IV7",scale:"Mixolydian"},
       {chord:"GΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bm7-Bb7",roman:"iii7-bIII7",scale:"Dorian"}],
      [{chord:"Am7",roman:"ii7",scale:"Dorian"},{chord:"D7",roman:"V7",scale:"Mixolydian"},
       {chord:"Gmaj6-Em7",roman:"I6-vi7",scale:"Ionian"},{chord:"Am7-D7",roman:"ii7-V7",scale:"Mixolydian"}]]},
  "Crazeology":{key:"Bb",form:"AABA",bars:32,difficulty:"Intermediate",style:"Bebop",structure:"Rhythm Changes",
    description:"Rhythm Changes contrafact featuring tritone subs through the A sections and a driving bop bridge",
    progression:[
      [{chord:"Bb",roman:"I",scale:"Ionian"},{chord:"Cm7-F7",roman:"ii7-V7",scale:"Mixolydian"},
       {chord:"Bb-Bbdim7",roman:"I-Idim7",scale:"Diminished"},{chord:"Cm7-F7",roman:"ii7-V7",scale:"Mixolydian"}],
      [{chord:"Abm7-Db7",roman:"bVIIm7-bIII7",scale:"Altered"},{chord:"Gb",roman:"bVI",scale:"Ionian"},
       {chord:"Cm7-F7",roman:"ii7-V7",scale:"Mixolydian"},{chord:"Bb",roman:"I",scale:"Ionian"}],
      [{chord:"Bb",roman:"I",scale:"Ionian"},{chord:"Cm7-F7",roman:"ii7-V7",scale:"Mixolydian"},
       {chord:"Bb-Bbdim7",roman:"I-Idim7",scale:"Diminished"},{chord:"Cm7-F7",roman:"ii7-V7",scale:"Mixolydian"}],
      [{chord:"Abm7-Db7",roman:"bVIIm7-bIII7",scale:"Altered"},{chord:"Gb",roman:"bVI",scale:"Ionian"},
       {chord:"Cm7-F7",roman:"ii7-V7",scale:"Mixolydian"},{chord:"Bb",roman:"I",scale:"Ionian"}],
      [{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"D7",roman:"III7",scale:"Mixolydian"},
       {chord:"Dm7",roman:"IIIm7",scale:"Dorian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},
       {chord:"Cm7",roman:"IIm7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"Bb",roman:"I",scale:"Ionian"},{chord:"Cm7-F7",roman:"ii7-V7",scale:"Mixolydian"},
       {chord:"Bb-Bbdim7",roman:"I-Idim7",scale:"Diminished"},{chord:"Cm7-F7",roman:"ii7-V7",scale:"Mixolydian"}],
      [{chord:"Abm7-Db7",roman:"bVIIm7-bIII7",scale:"Altered"},{chord:"Gb",roman:"bVI",scale:"Ionian"},
       {chord:"Cm7-F7",roman:"ii7-V7",scale:"Mixolydian"},{chord:"Bb",roman:"I",scale:"Ionian"}]]}
};


const TITLE_ALIAS_MAP = {
  "ko ko": "Ko-Ko",
  "au private": "Au Privave",
  "au private 1": "Au Privave",
  "au private 2": "Au Privave",
  "koko": "Ko-Ko",
  "koko 1": "Ko-Ko",
  "koko 2": "Ko-Ko",
  "nows the time": "Now's the Time",
  "nows the time 1": "Now's the Time",
  "nows the time 2": "Now's the Time",
  "kim 1": "Kim",
  "kim 2": "Kim",
  "mohawk 1": "Mohawk",
  "mohawk 2": "Mohawk"
};

function normalizeTuneTitle(title) {
  if (!title) return '';
  return title
    .toString()
    .toLowerCase()
    .replace(/[_-]+/g, ' ')
    .replace(/['’]/g, '')
    .replace(/[.,!?;:()]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\b(\d+)\b/g, '$1')
    .trim();
}

function canonicalTuneTitle(title) {
  const normalized = normalizeTuneTitle(title);
  return TITLE_ALIAS_MAP[normalized] || title;
}

function createRhythmChangesProgression(home = 'Bb') {
  return [
    [{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:'G7',roman:'VI7',scale:'Altered'},{chord:'Cm7',roman:'ii7',scale:'Dorian'},{chord:'F7',roman:'V7',scale:'Mixolydian'}],
    [{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:'G7',roman:'VI7',scale:'Altered'},{chord:'Cm7',roman:'ii7',scale:'Dorian'},{chord:'F7',roman:'V7',scale:'Mixolydian'}],
    [{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:'G7',roman:'VI7',scale:'Altered'},{chord:'Cm7',roman:'ii7',scale:'Dorian'},{chord:'F7',roman:'V7',scale:'Mixolydian'}],
    [{chord:'Cm7',roman:'ii7',scale:'Dorian'},{chord:'F7',roman:'V7',scale:'Mixolydian'},{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'}],
    [{chord:'D7',roman:'III7',scale:'Altered'},{chord:'D7',roman:'III7',scale:'Altered'},{chord:'G7',roman:'VI7',scale:'Mixolydian'},{chord:'G7',roman:'VI7',scale:'Mixolydian'}],
    [{chord:'C7',roman:'II7',scale:'Mixolydian'},{chord:'C7',roman:'II7',scale:'Mixolydian'},{chord:'F7',roman:'V7',scale:'Mixolydian'},{chord:'F7',roman:'V7',scale:'Mixolydian'}],
    [{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:'G7',roman:'VI7',scale:'Altered'},{chord:'Cm7',roman:'ii7',scale:'Dorian'},{chord:'F7',roman:'V7',scale:'Mixolydian'}],
    [{chord:'Cm7',roman:'ii7',scale:'Dorian'},{chord:'F7',roman:'V7',scale:'Mixolydian'},{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'}]
  ];
}

function createBluesProgression(home = 'F') {
  return [
    [{chord:`${home}7`,roman:'I7',scale:'Mixolydian'},{chord:`${home}7`,roman:'I7',scale:'Mixolydian'},{chord:`${home}7`,roman:'I7',scale:'Mixolydian'},{chord:`${home}7`,roman:'I7',scale:'Mixolydian'}],
    [{chord:'Bb7',roman:'IV7',scale:'Mixolydian'},{chord:'Bdim7',roman:'#IVdim7',scale:'Diminished'},{chord:`${home}7`,roman:'I7',scale:'Mixolydian'},{chord:'D7',roman:'VI7',scale:'Altered'}],
    [{chord:'Gm7',roman:'ii7',scale:'Dorian'},{chord:'C7',roman:'V7',scale:'Mixolydian'},{chord:`${home}7`,roman:'I7',scale:'Mixolydian'},{chord:'C7',roman:'V7',scale:'Altered'}]
  ];
}

function createAABAProgression(home = 'C') {
  return [
    [{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:'Am7',roman:'vi7',scale:'Dorian'},{chord:'Dm7',roman:'ii7',scale:'Dorian'},{chord:'G7',roman:'V7',scale:'Mixolydian'}],
    [{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:'A7',roman:'VI7',scale:'Altered'},{chord:'Dm7',roman:'ii7',scale:'Dorian'},{chord:'G7',roman:'V7',scale:'Mixolydian'}],
    [{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:'Am7',roman:'vi7',scale:'Dorian'},{chord:'Dm7',roman:'ii7',scale:'Dorian'},{chord:'G7',roman:'V7',scale:'Mixolydian'}],
    [{chord:'Em7',roman:'iii7',scale:'Phrygian'},{chord:'A7',roman:'VI7',scale:'Altered'},{chord:'Dm7',roman:'ii7',scale:'Dorian'},{chord:'G7',roman:'V7',scale:'Mixolydian'}],
    [{chord:'F#7',roman:'#IV7',scale:'Lydian Dominant'},{chord:'F7',roman:'IV7',scale:'Mixolydian'},{chord:'E7',roman:'III7',scale:'Altered'},{chord:'A7',roman:'VI7',scale:'Altered'}],
    [{chord:'Dm7',roman:'ii7',scale:'Dorian'},{chord:'G7',roman:'V7',scale:'Mixolydian'},{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'}],
    [{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:'Am7',roman:'vi7',scale:'Dorian'},{chord:'Dm7',roman:'ii7',scale:'Dorian'},{chord:'G7',roman:'V7',scale:'Mixolydian'}],
    [{chord:'Dm7',roman:'ii7',scale:'Dorian'},{chord:'G7',roman:'V7',scale:'Mixolydian'},{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'},{chord:`${home}Δ7`,roman:'IΔ7',scale:'Ionian'}]
  ];
}

const OMNIBOOK_ADDITIONS = [
  {title:'An Oscar for Treadwell', key:'C', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Original',
    progression:[
      [{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"Em7/A7",roman:"III7",scale:"Dorian"}],
      [{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"FΔ7/Bb7",roman:"IVΔ7",scale:"Ionian"},{chord:"Em7/A7",roman:"III7",scale:"Dorian"}],
      [{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"Em7/A7",roman:"III7",scale:"Dorian"}],
      [{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"FΔ7/Bb7",roman:"IVΔ7",scale:"Ionian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"E7",roman:"III7",scale:"Mixolydian"},{chord:"E7",roman:"III7",scale:"Mixolydian"},{chord:"A7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"A7",roman:"VI7",scale:"Mixolydian"},{chord:"D7",roman:"II7",scale:"Mixolydian"},{chord:"D7",roman:"II7",scale:"Mixolydian"},{chord:"Dm7",roman:"II7",scale:"Dorian"}],
      [{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"Em7/A7",roman:"III7",scale:"Dorian"}],
      [{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"FΔ7/Bb7",roman:"IVΔ7",scale:"Ionian"},{chord:"CΔ7/A7",roman:"IΔ7",scale:"Ionian"}]]},
  {title:'Another Hairdo', key:'Bb', form:'Blues', bars:12, difficulty:'Intermediate', style:'Blues', structure:'Standard Blues',
    progression:[
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7/G7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Cm7",roman:"II7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7/F7",roman:"I7",scale:"Mixolydian"}]]},
  {title:'Back Home Blues', key:'C', form:'Blues', bars:12, difficulty:'Beginner', style:'Blues', structure:'Standard Blues',
    progression:[
      [{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Em7/A7",roman:"III7",scale:"Dorian"},{chord:"Dm7",roman:"II7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"}]]},
  {title:'Bird Gets the Worm', key:'Ab', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Original',
    progression:[
      [{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7",roman:"VII7",scale:"Dorian"},{chord:"C7",roman:"III7",scale:"Mixolydian"}],
      [{chord:"Fm7",roman:"VI7",scale:"Dorian"},{chord:"Fm7",roman:"VI7",scale:"Dorian"},{chord:"F°7",roman:"VI°7",scale:"Diminished"},{chord:"F°7",roman:"VI°7",scale:"Diminished"}],
      [{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7",roman:"II7",scale:"Dorian"},{chord:"Eb7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"AbΔ7/Ab7",roman:"IΔ7",scale:"Ionian"},{chord:"DbΔ7/Dbm7",roman:"IVΔ7",scale:"Ionian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Eb7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7",roman:"VII7",scale:"Dorian"},{chord:"C7",roman:"III7",scale:"Mixolydian"}],
      [{chord:"Fm7",roman:"VI7",scale:"Dorian"},{chord:"Fm7",roman:"VI7",scale:"Dorian"},{chord:"F°7",roman:"VI°7",scale:"Diminished"},{chord:"F°7",roman:"VI°7",scale:"Diminished"}],
      [{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"AbΔ7/F7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IIΔ7",scale:"Ionian"},{chord:"Eb7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"AbΔ7/Ab7",roman:"IΔ7",scale:"Ionian"},{chord:"DbΔ7/Dbm7",roman:"IVΔ7",scale:"Ionian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7b5/C7",roman:"VIIø7",scale:"Locrian"}]]},
  {title:'Blue Bird', key:'Eb', form:'Blues', bars:12, difficulty:'Intermediate', style:'Blues', structure:'Bird Blues',
    progression:[
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"},{chord:"Gm7/C7",roman:"III7",scale:"Dorian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"}],
      [{chord:"Eb7",roman:"I7",scale:"Mixolydian"},{chord:"Eb7",roman:"I7",scale:"Mixolydian"},{chord:"Eb7",roman:"I7",scale:"Mixolydian"},{chord:"Eb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Ab7",roman:"IV7",scale:"Mixolydian"},{chord:"Ab7",roman:"IV7",scale:"Mixolydian"},{chord:"Eb7",roman:"I7",scale:"Mixolydian"},{chord:"Gm7/C7",roman:"III7",scale:"Dorian"}]]},
  {title:'Buzzy', key:'Bb', form:'Blues', bars:12, difficulty:'Intermediate', style:'Blues', structure:'Standard Blues',
    progression:[
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"Cm7",roman:"II7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}]]},
  {title:'Card Board', key:'C', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Contrafact',
    progression:[
      [{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Eb°7",roman:"bIII°7",scale:"Diminished"},{chord:"Dm7",roman:"II7",scale:"Dorian"}],
      [{chord:"Dm7",roman:"II7",scale:"Dorian"},{chord:"Dm7/D7",roman:"II7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Eb°7",roman:"bIII°7",scale:"Diminished"},{chord:"Dm7",roman:"II7",scale:"Dorian"}],
      [{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"Dm7",roman:"II7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"CΔ7/Eb°7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Dm7/G7",roman:"II7",scale:"Dorian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Eb°7",roman:"bIII°7",scale:"Diminished"},{chord:"Dm7",roman:"II7",scale:"Dorian"}],
      [{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"Dm7/D7",roman:"II7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Gm7/C7",roman:"V7",scale:"Dorian"},{chord:"FΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"Bb7",roman:"bVII7",scale:"Mixolydian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Eb°7",roman:"bIII°7",scale:"Diminished"},{chord:"Dm7",roman:"II7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"}]]},
  {title:'Celerity', key:'Bb', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Rhythm Changes',
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Dm7/G7",roman:"III7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Dm7/G7",roman:"III7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"EbΔ7/E°7",roman:"IVΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"Cm7",roman:"II7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"BbΔ7/G7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"EbΔ7/Ebm7",roman:"IVΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}]]},
  {title:'Chasing the Bird', key:'F', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Original',
    progression:[
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"FΔ7/D7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"}],
      [{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"BbΔ7/B°7",roman:"IVΔ7",scale:"Ionian"},{chord:"FΔ7/D7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"FΔ7/D7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"}],
      [{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"BbΔ7/B°7",roman:"IVΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Em7",roman:"VII7",scale:"Dorian"},{chord:"A7",roman:"III7",scale:"Mixolydian"},{chord:"D7",roman:"VI7",scale:"Mixolydian"},{chord:"D7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"G7",roman:"II7",scale:"Mixolydian"},{chord:"G7",roman:"II7",scale:"Mixolydian"},{chord:"Gm7",roman:"II7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"FΔ7/D7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"}],
      [{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"BbΔ7/B°7",roman:"IVΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}]]},
  {title:'Cosmic Rays', key:'C', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Original',
    progression:[
      [{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"Gm7/C7",roman:"V7",scale:"Dorian"}],
      [{chord:"FΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"Fm7",roman:"IV7",scale:"Dorian"},{chord:"Em7",roman:"III7",scale:"Dorian"},{chord:"Em7/A7",roman:"III7",scale:"Dorian"}],
      [{chord:"Dm7",roman:"II7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"AΔ7",roman:"VIΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"II7",scale:"Dorian"}],
      [{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"Gm7/C7",roman:"V7",scale:"Dorian"}],
      [{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"F7/Gb°7",roman:"IV7",scale:"Mixolydian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Em7/Ab7",roman:"III7",scale:"Dorian"}],
      [{chord:"Dm7",roman:"II7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"Em7/Eb7",roman:"III7",scale:"Dorian"},{chord:"AbΔ7/G7",roman:"bVIΔ7",scale:"Ionian"}],
      [{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"F7/Gb°7",roman:"IV7",scale:"Mixolydian"},{chord:"C7/Gb7",roman:"I7",scale:"Mixolydian"},{chord:"F7/E7",roman:"IV7",scale:"Mixolydian"}],
      [{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"F7/Gb°7",roman:"IV7",scale:"Mixolydian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Ebm7/Dm7",roman:"bIII7",scale:"Dorian"}]]},
  {title:'Diverse', key:'Bb', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Original',
    progression:[
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"}],
      [{chord:"Fm7",roman:"V7",scale:"Dorian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Ebm7",roman:"IV7",scale:"Dorian"},{chord:"Ebm7",roman:"IV7",scale:"Dorian"}],
      [{chord:"Ebm7",roman:"IV7",scale:"Dorian"},{chord:"Ab7",roman:"bVII7",scale:"Mixolydian"},{chord:"DbΔ7",roman:"bIIIΔ7",scale:"Ionian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}]]},
  {title:'KC Blues', key:'C', form:'Blues', bars:12, difficulty:'Beginner', style:'Blues', structure:'Standard Blues',
    progression:[
      [{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Dm7",roman:"II7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"G7",roman:"V7",scale:"Mixolydian"}]]},
  {title:'Kim', key:'Bb', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Rhythm Changes',
    progression:[
      [{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Dm7/G7",roman:"III7",scale:"Dorian"}],
      [{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"Eb7/CbΔ7",roman:"IV7",scale:"Mixolydian"},{chord:"Dm7/G7",roman:"III7",scale:"Dorian"}],
      [{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Dm7/G7",roman:"III7",scale:"Dorian"}],
      [{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"Eb7/CbΔ7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"G7",roman:"VI7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"Cm7",roman:"II7",scale:"Dorian"}],
      [{chord:"Fm7",roman:"V7",scale:"Dorian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Dm7/G7",roman:"III7",scale:"Dorian"}],
      [{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7/G7",roman:"I7",scale:"Mixolydian"}]]},
  {title:'Laird Baird', key:'Bb', form:'Blues', bars:12, difficulty:'Intermediate', style:'Blues', structure:'Bird Blues',
    progression:[
      [{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Am7b5/D7",roman:"VIIø7",scale:"Locrian"},{chord:"Gm7/C7",roman:"VI7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Ebm7",roman:"IV7",scale:"Dorian"},{chord:"Dm7",roman:"III7",scale:"Dorian"}],
      [{chord:"Dbm7",roman:"bIII7",scale:"Dorian"},{chord:"Cm7",roman:"II7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"BbΔ7/G7",roman:"IΔ7",scale:"Ionian"}]]},
  {title:'Marmaduke', key:'F', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Contrafact',
    progression:[
      [{chord:"Am7/D7",roman:"III7",scale:"Dorian"},{chord:"Gm7",roman:"II7",scale:"Dorian"},{chord:"Gm7",roman:"II7",scale:"Dorian"},{chord:"Gm7",roman:"II7",scale:"Dorian"}],
      [{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Am7/D7",roman:"III7",scale:"Dorian"},{chord:"Gm7",roman:"II7",scale:"Dorian"},{chord:"Gm7",roman:"II7",scale:"Dorian"},{chord:"Gm7",roman:"II7",scale:"Dorian"}],
      [{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7",roman:"V7",scale:"Dorian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IVΔ7",scale:"Ionian"}],
      [{chord:"BbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"G7",roman:"II7",scale:"Mixolydian"},{chord:"G7",roman:"II7",scale:"Mixolydian"},{chord:"Gm7",roman:"II7",scale:"Dorian"}],
      [{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"Gm7",roman:"II7",scale:"Dorian"},{chord:"Gm7",roman:"II7",scale:"Dorian"},{chord:"Gm7",roman:"II7",scale:"Dorian"}],
      [{chord:"Gm7",roman:"II7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}]]},
  {title:'Mohawk', key:'Bb', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Rhythm Changes',
    progression:[
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"BbΔ7/G7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7",roman:"II7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"BbΔ7/G7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7",roman:"II7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}]]},
  {title:'My Little Suede Shoes', key:'Eb', form:'AABA', bars:32, difficulty:'Beginner', style:'Latin', structure:'Original',
    progression:[
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"},{chord:"Gm7/C7",roman:"III7",scale:"Dorian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"},{chord:"Gm7/C7",roman:"III7",scale:"Dorian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"AbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"Gm7",roman:"III7",scale:"Dorian"},{chord:"Fm7",roman:"II7",scale:"Dorian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"AbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"III7",scale:"Dorian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"},{chord:"Gm7/C7",roman:"III7",scale:"Dorian"},{chord:"Fm7/Bb7",roman:"II7",scale:"Dorian"}]]},
  {title:'Passport', key:'Bb', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Original',
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"BbΔ7/G7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"BbΔ7/G7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}]]},
  {title:'Perhaps', key:'C', form:'Blues', bars:12, difficulty:'Intermediate', style:'Blues', structure:'Standard Blues',
    progression:[
      [{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"Em7/A7",roman:"III7",scale:"Dorian"}],
      [{chord:"Dm7",roman:"II7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"Dm7/G7",roman:"II7",scale:"Dorian"}]]},
  {title:'Red Cross', key:'Bb', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Rhythm Changes',
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BΔ7",roman:"bIIΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BΔ7",roman:"bIIΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"G7",roman:"VI7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BΔ7",roman:"bIIΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}]]},
  {title:'Relaxing With Lee', key:'Db', form:'Blues', bars:12, difficulty:'Beginner', style:'Blues', structure:'Standard Blues',
    progression:[
      [{chord:"DbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"DbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"DbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"III7",scale:"Dorian"}],
      [{chord:"Ebm7",roman:"II7",scale:"Dorian"},{chord:"Ab7",roman:"V7",scale:"Mixolydian"},{chord:"DbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Ebm7/Ab7",roman:"II7",scale:"Dorian"}],
      [{chord:"DbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"DbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"DbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"III7",scale:"Dorian"}]]},
  {title:'Segment', key:'Bb', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Original',
    progression:[
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"}],
      [{chord:"Fm7",roman:"V7",scale:"Dorian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7/Ebm7",roman:"I7",scale:"Mixolydian"},{chord:"Ebm7",roman:"IV7",scale:"Dorian"}],
      [{chord:"Ebm7",roman:"IV7",scale:"Dorian"},{chord:"Ab7",roman:"bVII7",scale:"Mixolydian"},{chord:"DbΔ7",roman:"bIIIΔ7",scale:"Ionian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bbm7",roman:"i7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}]]},
  {title:'Shawnuff', key:'Bb', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Rhythm Changes',
    progression:[
      [{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Dm7/G7",roman:"III7",scale:"Dorian"}],
      [{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"Eb7/Em7b5",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7/G7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Dm7/G7",roman:"III7",scale:"Dorian"}],
      [{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"Eb7/E°7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"G7",roman:"VI7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"Cm7",roman:"II7",scale:"Dorian"}],
      [{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Dm7/G7",roman:"III7",scale:"Dorian"}],
      [{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"Eb7/E°7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}]]},
  {title:'Si Si', key:'F', form:'AABA', bars:32, difficulty:'Intermediate', style:'Latin', structure:'Original',
    progression:[
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Em7b5/A7",roman:"VIIø7",scale:"Locrian"},{chord:"Dm7/G7",roman:"VI7",scale:"Dorian"},{chord:"Cm7/F7",roman:"V7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Am7/D7",roman:"III7",scale:"Dorian"}],
      [{chord:"Gm7",roman:"II7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Em7b5/A7",roman:"VIIø7",scale:"Locrian"},{chord:"Dm7/G7",roman:"VI7",scale:"Dorian"},{chord:"Cm7/F7",roman:"V7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bbm7/Eb7",roman:"IV7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Am7/D7",roman:"III7",scale:"Dorian"}],
      [{chord:"Gm7",roman:"II7",scale:"Dorian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"}],
      [{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"Gm7/C7",roman:"II7",scale:"Dorian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"V7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"Am7/D7",roman:"III7",scale:"Dorian"}]]},
  {title:'Steeplechase', key:'Bb', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Rhythm Changes',
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bb7/G7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bb7/G7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bb7/G7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bb7/G7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bb7/G7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"Bb7/G7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}]]},
  {title:'The Bird', key:'C', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Original',
    progression:[
      [{chord:"Cm7",roman:"i7",scale:"Dorian"},{chord:"Dm7b5/G7",roman:"IIø7",scale:"Locrian"},{chord:"Cm7",roman:"i7",scale:"Dorian"},{chord:"Dm7b5/G7",roman:"IIø7",scale:"Locrian"}],
      [{chord:"Cm7",roman:"i7",scale:"Dorian"},{chord:"Dm7b5/G7",roman:"IIø7",scale:"Locrian"},{chord:"Cm7",roman:"i7",scale:"Dorian"},{chord:"C7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Fm7",roman:"IV7",scale:"Dorian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"Fm7",roman:"IV7",scale:"Dorian"},{chord:"Fm7",roman:"IV7",scale:"Dorian"}],
      [{chord:"Cm7",roman:"i7",scale:"Dorian"},{chord:"Cm7",roman:"i7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"Cm7",roman:"i7",scale:"Dorian"}],
      [{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"Fm7",roman:"IV7",scale:"Dorian"},{chord:"Fm7",roman:"IV7",scale:"Dorian"}],
      [{chord:"Fm7",roman:"IV7",scale:"Dorian"},{chord:"Bb7",roman:"bVII7",scale:"Mixolydian"},{chord:"EbΔ7",roman:"bIIIΔ7",scale:"Ionian"},{chord:"G7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"Cm7",roman:"i7",scale:"Dorian"},{chord:"Dm7b5/G7",roman:"IIø7",scale:"Locrian"},{chord:"Cm7",roman:"i7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"Cm7",roman:"i7",scale:"Dorian"},{chord:"Dm7b5/G7",roman:"IIø7",scale:"Locrian"},{chord:"Cm7",roman:"i7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"}]]},
  {title:'Thriving From a Riff', key:'Bb', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Contrafact',
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"EbΔ7/E°7",roman:"IVΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"BbΔ7/G7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"D7",roman:"III7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"V7",scale:"Dorian"},{chord:"EbΔ7/Ebm7",roman:"IVΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"II7",scale:"Dorian"}]]},
  {title:'Visa', key:'C', form:'Blues', bars:12, difficulty:'Advanced', style:'Blues', structure:'Standard Blues',
    progression:[
      [{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"A7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"Dm7",roman:"II7",scale:"Dorian"},{chord:"Gm7",roman:"V7",scale:"Dorian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"G7",roman:"V7",scale:"Mixolydian"}]]},
  {title:'Warming Up a Riff', key:'Bb', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Contrafact',
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7",roman:"V7",scale:"Dorian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"EbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"Ebm7",roman:"IV7",scale:"Dorian"},{chord:"Ab7",roman:"bVII7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"}],
      [{chord:"Cm7",roman:"II7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7",roman:"V7",scale:"Dorian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"EbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Ionian"},{chord:"Ebm7",roman:"IV7",scale:"Dorian"},{chord:"Ab7",roman:"bVII7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"}],
      [{chord:"Cm7",roman:"II7",scale:"Dorian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"},{chord:"Cm7",roman:"II7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}]]},
  {title:'Ah-Leu-Cha', key:'Bb', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Contrafact',
    description:'Parker contrafact on How High the Moon; bebop treatment with chromatic movement through descending major key areas',
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7",roman:"im7",scale:"Dorian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"}],
      [{chord:"AbΔ7",roman:"bVIIΔ7",scale:"Lydian"},{chord:"AbΔ7",roman:"bVIIΔ7",scale:"Lydian"},{chord:"Abm7",roman:"bVIIm7",scale:"Dorian"},{chord:"Db7",roman:"bIII7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7",roman:"im7",scale:"Dorian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"}],
      [{chord:"AbΔ7",roman:"bVIIΔ7",scale:"Lydian"},{chord:"Gm7b5/C7",roman:"VIIø7",scale:"Locrian"},{chord:"Cm7/F7",roman:"IIm7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Dm7",roman:"IIIm7",scale:"Dorian"},{chord:"G7",roman:"VI7",scale:"Altered"},{chord:"Cm7",roman:"IIm7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"Bbm7/Eb7",roman:"im7",scale:"Dorian"},{chord:"AbΔ7",roman:"bVIIΔ7",scale:"Lydian"},{chord:"Gm7b5/C7",roman:"VIIø7",scale:"Locrian"},{chord:"F7",roman:"V7",scale:"Altered"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7",roman:"im7",scale:"Dorian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"}],
      [{chord:"AbΔ7",roman:"bVIIΔ7",scale:"Lydian"},{chord:"Gm7b5/C7",roman:"VIIø7",scale:"Locrian"},{chord:"BbΔ7/G7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"IIm7",scale:"Dorian"}]]},
  {title:'Cool Blues', key:'C', form:'Blues', bars:12, difficulty:'Beginner', style:'Blues', structure:'Standard Blues',
    description:"Laid-back medium blues in C; Parker's characteristic chromatic encirclings and bebop vocabulary over a relaxed swing groove",
    progression:[
      [{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"F7",roman:"IV7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"Em7/A7",roman:"IIIm7",scale:"Dorian"}],
      [{chord:"Dm7",roman:"IIm7",scale:"Dorian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"G7",roman:"V7",scale:"Altered"}]]},
  {title:'Constellation', key:'Ab', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Rhythm Changes',
    description:"Up-tempo Rhythm Changes contrafact in Ab; Parker's lightning-fast bebop vocabulary over the I Got Rhythm harmonic framework",
    progression:[
      [{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7/Eb7",roman:"IIm7",scale:"Dorian"},{chord:"Cm7/F7",roman:"IIIm7",scale:"Dorian"},{chord:"Bbm7/Eb7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Ebm7/Ab7",roman:"Vm7",scale:"Dorian"},{chord:"DbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"AbΔ7/F7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7/Eb7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7/Eb7",roman:"IIm7",scale:"Dorian"},{chord:"Cm7/F7",roman:"IIIm7",scale:"Dorian"},{chord:"Bbm7/Eb7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Ab7",roman:"I7",scale:"Mixolydian"},{chord:"DbΔ7/D°7",roman:"IVΔ7",scale:"Lydian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"C7",roman:"III7",scale:"Altered"},{chord:"C7",roman:"III7",scale:"Altered"},{chord:"F7",roman:"VI7",scale:"Mixolydian"},{chord:"F7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"Bb7",roman:"II7",scale:"Mixolydian"},{chord:"Bb7",roman:"II7",scale:"Mixolydian"},{chord:"Eb7",roman:"V7",scale:"Mixolydian"},{chord:"Eb7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7/Eb7",roman:"IIm7",scale:"Dorian"},{chord:"AbΔ7/F7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7/Eb7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Ab7",roman:"I7",scale:"Mixolydian"},{chord:"DbΔ7/Dbm7",roman:"IVΔ7",scale:"Lydian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7/Eb7",roman:"IIm7",scale:"Dorian"}]]},
  {title:'Celebrity', key:'Bb', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Rhythm Changes',
    description:"Medium-up Rhythm Changes contrafact in Bb with Parker's signature melodic phrasing across the standard I Got Rhythm framework",
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"IIm7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"Vm7",scale:"Dorian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"BbΔ7/G7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"IIm7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"EbΔ7/E°7",roman:"IVΔ7",scale:"Lydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"D7",roman:"III7",scale:"Altered"},{chord:"D7",roman:"III7",scale:"Altered"},{chord:"G7",roman:"VI7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"IIm7",scale:"Dorian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Fm7/Bb7",roman:"Vm7",scale:"Dorian"},{chord:"EbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Cm7/F7",roman:"IIm7",scale:"Dorian"}]]},
  {title:'Drifting on a Reed', key:'Eb', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Rhythm Changes',
    description:'Medium-tempo Rhythm Changes contrafact in Eb; lyrical bebop melody over the standard I Got Rhythm harmonic framework',
    progression:[
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"IIm7",scale:"Dorian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Bbm7/Eb7",roman:"Vm7",scale:"Dorian"},{chord:"AbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"EbΔ7/C7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"IIm7",scale:"Dorian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Eb7",roman:"I7",scale:"Mixolydian"},{chord:"AbΔ7/A°7",roman:"IVΔ7",scale:"Lydian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"G7",roman:"III7",scale:"Altered"},{chord:"G7",roman:"III7",scale:"Altered"},{chord:"C7",roman:"VI7",scale:"Mixolydian"},{chord:"C7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"F7",roman:"II7",scale:"Mixolydian"},{chord:"F7",roman:"II7",scale:"Mixolydian"},{chord:"Bb7",roman:"V7",scale:"Mixolydian"},{chord:"Bb7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"IIm7",scale:"Dorian"},{chord:"EbΔ7/C7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Bbm7/Eb7",roman:"Vm7",scale:"Dorian"},{chord:"AbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"IIm7",scale:"Dorian"}]]},
  {title:'Leap Frog', key:'F', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Rhythm Changes',
    description:'Fast Rhythm Changes contrafact in F; agile bebop lines leap across the harmony demanding fluency at all tempos',
    progression:[
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Cm7/F7",roman:"Vm7",scale:"Dorian"},{chord:"BbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"FΔ7/D7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"BbΔ7/B°7",roman:"IVΔ7",scale:"Lydian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"A7",roman:"III7",scale:"Altered"},{chord:"A7",roman:"III7",scale:"Altered"},{chord:"D7",roman:"VI7",scale:"Mixolydian"},{chord:"D7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"G7",roman:"II7",scale:"Mixolydian"},{chord:"G7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"C7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"},{chord:"FΔ7/D7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Cm7/F7",roman:"Vm7",scale:"Dorian"},{chord:"BbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"}]]},
  {title:'Little Willie Leaps', key:'Ab', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'All The Things You Are',
    description:'Bebop contrafact on All the Things You Are in Ab; demands command of rapidly shifting tonal centers across descending major key areas',
    progression:[
      [{chord:"Fm7",roman:"vim7",scale:"Dorian"},{chord:"Bbm7",roman:"IIm7",scale:"Dorian"},{chord:"Eb7",roman:"V7",scale:"Mixolydian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"DbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"Dm7b5/G7",roman:"IVø7",scale:"Locrian"},{chord:"CΔ7",roman:"bIIIΔ7",scale:"Ionian"},{chord:"CΔ7",roman:"bIIIΔ7",scale:"Ionian"}],
      [{chord:"Cm7",roman:"IIIm7",scale:"Dorian"},{chord:"Fm7",roman:"VIm7",scale:"Dorian"},{chord:"Bb7",roman:"II7",scale:"Mixolydian"},{chord:"EbΔ7",roman:"VΔ7",scale:"Lydian"}],
      [{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Am7b5/D7",roman:"IIø7",scale:"Locrian"},{chord:"GΔ7",roman:"bVIIΔ7",scale:"Lydian"},{chord:"GΔ7",roman:"bVIIΔ7",scale:"Lydian"}],
      [{chord:"F#m7",roman:"VIIm7",scale:"Dorian"},{chord:"B7",roman:"IIb7",scale:"Mixolydian"},{chord:"EΔ7",roman:"VbΔ7",scale:"Lydian"},{chord:"EΔ7",roman:"VbΔ7",scale:"Lydian"}],
      [{chord:"C7",roman:"bIII7",scale:"Altered"},{chord:"C7",roman:"bIII7",scale:"Altered"},{chord:"FΔ7",roman:"bVIΔ7",scale:"Ionian"},{chord:"FΔ7",roman:"bVIΔ7",scale:"Ionian"}],
      [{chord:"Fm7",roman:"vim7",scale:"Dorian"},{chord:"Bbm7",roman:"IIm7",scale:"Dorian"},{chord:"Eb7",roman:"V7",scale:"Mixolydian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"DbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"Dm7b5/G7",roman:"IVø7",scale:"Locrian"},{chord:"AbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bbm7/Eb7",roman:"IIm7",scale:"Dorian"}]]},
  {title:'The Hymn', key:'Bb', form:'Blues', bars:12, difficulty:'Beginner', style:'Blues', structure:'Standard Blues',
    description:"Simple, devotional blues melody in Bb; one of Parker's most accessible compositions with a hymn-like quality to the head",
    progression:[
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Altered"}],
      [{chord:"Cm7",roman:"IIm7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Altered"}]]},
  {title:'Stupendous', key:'F', form:'Blues', bars:12, difficulty:'Intermediate', style:'Blues', structure:'Bird Blues',
    description:'Bird Blues reharmonisation in F; Parker transforms the 12-bar form with chromatic ii-V motion and descending bass movement',
    progression:[
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Em7b5/A7",roman:"VIIø7",scale:"Locrian"},{chord:"Dm7/G7",roman:"VIm7",scale:"Dorian"},{chord:"Cm7/F7",roman:"Vm7",scale:"Dorian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bbm7/Eb7",roman:"IVm7",scale:"Dorian"},{chord:"Am7",roman:"IIIm7",scale:"Dorian"},{chord:"Abm7/Db7",roman:"bIIIm7",scale:"Dorian"}],
      [{chord:"Gm7",roman:"IIm7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"}]]},
  {title:'Bongo Bop', key:'Bb', form:'Blues', bars:12, difficulty:'Intermediate', style:'Blues', structure:'Standard Blues',
    description:'Afro-Cuban influenced blues; Parker blends bebop phrasing with a Latin rhythmic feel over a driving Bb blues groove',
    progression:[
      [{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Eb7",roman:"IV7",scale:"Mixolydian"},{chord:"Ebm7",roman:"IVm7",scale:"Dorian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Dbm7",roman:"bIIIm7",scale:"Dorian"}],
      [{chord:"Cm7",roman:"IIm7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"Cm7/F7",roman:"IIm7",scale:"Dorian"}]]},
  {title:'Lover Man', key:'Eb', form:'AABA', bars:32, difficulty:'Intermediate', style:'Ballad', structure:'Standard',
    description:"Classic jazz ballad immortalised by Parker's emotionally raw 1946 recording; a tender AABA form over lush ii-V-I reharmonisations",
    progression:[
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"F7",roman:"II7",scale:"Mixolydian"},{chord:"Bb7",roman:"V7",scale:"Mixolydian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Cm7",roman:"VIm7",scale:"Dorian"},{chord:"Fm7",roman:"IIm7",scale:"Dorian"},{chord:"Bb7",roman:"V7",scale:"Mixolydian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"F7",roman:"II7",scale:"Mixolydian"},{chord:"Bb7",roman:"V7",scale:"Mixolydian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Cm7",roman:"VIm7",scale:"Dorian"},{chord:"Fm7",roman:"IIm7",scale:"Dorian"},{chord:"Bb7",roman:"V7",scale:"Mixolydian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Gm7b5",roman:"IIIø7",scale:"Locrian"},{chord:"C7",roman:"VI7",scale:"Altered"},{chord:"Fm7",roman:"IIm7",scale:"Dorian"},{chord:"Bb7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"EbΔ7/Eb7",roman:"IΔ7",scale:"Ionian"},{chord:"AbΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"Abm7/Db7",roman:"IVm7",scale:"Dorian"},{chord:"Gm7/C7",roman:"IIIm7",scale:"Dorian"}],
      [{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"F7",roman:"II7",scale:"Mixolydian"},{chord:"Bb7",roman:"V7",scale:"Mixolydian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Cm7",roman:"VIm7",scale:"Dorian"},{chord:"Fm7/Bb7",roman:"IIm7",scale:"Dorian"},{chord:"EbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Fm7/Bb7",roman:"IIm7",scale:"Dorian"}]]},
  {title:'Quasimodo', key:'C', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Contrafact',
    description:'Bebop contrafact based on the harmonic skeleton of Embraceable You; intricate voice-leading and unexpected turns through the bridge',
    progression:[
      [{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"F#m7/B7",roman:"#IVm7",scale:"Dorian"},{chord:"Em7",roman:"IIIm7",scale:"Dorian"},{chord:"A7",roman:"VI7",scale:"Altered"}],
      [{chord:"Dm7",roman:"IIm7",scale:"Dorian"},{chord:"Ebm7/Ab7",roman:"bIIm7",scale:"Dorian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Am7",roman:"VIm7",scale:"Dorian"},{chord:"Am7/D7",roman:"VIm7",scale:"Dorian"},{chord:"GΔ7/Em7",roman:"VΔ7",scale:"Ionian"},{chord:"Am7/D7",roman:"VIm7",scale:"Dorian"}],
      [{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"Abm7/Db7",roman:"bVIm7",scale:"Dorian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"F#m7/B7",roman:"#IVm7",scale:"Dorian"},{chord:"Em7",roman:"IIIm7",scale:"Dorian"},{chord:"Em7",roman:"IIIm7",scale:"Dorian"}],
      [{chord:"Dm7",roman:"IIm7",scale:"Dorian"},{chord:"Eb7",roman:"bIII7",scale:"Lydian Dominant"},{chord:"CΔ7/Am7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"BbΔ7",roman:"bVIIΔ7",scale:"Lydian"},{chord:"Em7b5/A7",roman:"IIIø7",scale:"Altered"},{chord:"Dm7",roman:"IIm7",scale:"Dorian"},{chord:"Bm7b5/Bbm7",roman:"VIIø7",scale:"Locrian"}],
      [{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7b5/G7",roman:"IIø7",scale:"Altered"},{chord:"Bm7/Dm7",roman:"VIIm7",scale:"Dorian"},{chord:"Gm7/C7",roman:"Vm7",scale:"Altered"}]]},
  {title:'Salt Peanuts', key:'Bb', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Original',
    description:'Gillespie/Parker bebop anthem with the famous two-bar call-and-response riff; I-VI-ii-V vamp over a driving swing groove',
    progression:[
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"G7",roman:"VI7",scale:"Altered"},{chord:"Cm7",roman:"IIm7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"G7",roman:"VI7",scale:"Altered"},{chord:"Cm7",roman:"IIm7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"G7",roman:"VI7",scale:"Altered"},{chord:"Cm7",roman:"IIm7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bb7",roman:"I7",scale:"Mixolydian"},{chord:"EbΔ7/E°7",roman:"IVΔ7",scale:"Lydian"},{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"D7",roman:"III7",scale:"Altered"},{chord:"D7",roman:"III7",scale:"Altered"},{chord:"G7",roman:"VI7",scale:"Mixolydian"},{chord:"G7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"C7",roman:"II7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"G7",roman:"VI7",scale:"Altered"},{chord:"Cm7",roman:"IIm7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"BbΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"G7",roman:"VI7",scale:"Altered"},{chord:"Cm7",roman:"IIm7",scale:"Dorian"},{chord:"F7",roman:"V7",scale:"Mixolydian"}]]},
  {title:"Tiny's Tempo", key:'C', form:'AABA', bars:32, difficulty:'Intermediate', style:'Bebop', structure:'Rhythm Changes',
    description:"Medium-tempo Rhythm Changes contrafact in C; Parker's effortless melodic invention over the familiar I Got Rhythm framework",
    progression:[
      [{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"IIm7",scale:"Dorian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Gm7/C7",roman:"Vm7",scale:"Dorian"},{chord:"FΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"CΔ7/A7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"IIm7",scale:"Dorian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"C7",roman:"I7",scale:"Mixolydian"},{chord:"FΔ7/F#°7",roman:"IVΔ7",scale:"Lydian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"E7",roman:"III7",scale:"Altered"},{chord:"E7",roman:"III7",scale:"Altered"},{chord:"A7",roman:"VI7",scale:"Mixolydian"},{chord:"A7",roman:"VI7",scale:"Mixolydian"}],
      [{chord:"D7",roman:"II7",scale:"Mixolydian"},{chord:"D7",roman:"II7",scale:"Mixolydian"},{chord:"G7",roman:"V7",scale:"Mixolydian"},{chord:"G7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"IIm7",scale:"Dorian"},{chord:"CΔ7/A7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"Gm7/C7",roman:"Vm7",scale:"Dorian"},{chord:"FΔ7",roman:"IVΔ7",scale:"Lydian"},{chord:"CΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"IIm7",scale:"Dorian"}]]},
  {title:'Meandering', key:'F', form:'Blues', bars:12, difficulty:'Advanced', style:'Blues', structure:'Standard Blues',
    description:'Slow, atmospheric blues with impressionistic harmonic colors; Parker weaves a thoughtful, searching melody through the 12-bar form',
    progression:[
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"F7",roman:"I7",scale:"Mixolydian"}],
      [{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"Bdim7",roman:"#IVdim7",scale:"Diminished"},{chord:"F7",roman:"I7",scale:"Mixolydian"},{chord:"D7",roman:"VI7",scale:"Altered"}],
      [{chord:"Gm7",roman:"IIm7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"}]]},
  {title:'Bebop', key:'F', form:'AABA', bars:32, difficulty:'Advanced', style:'Bebop', structure:'Original',
    description:"Dizzy Gillespie / Charlie Parker head in F; angular chromatic bebop line over a fast-moving harmonic framework — the tune that arguably named the movement",
    progression:[
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"},{chord:"Am7/D7",roman:"IIIm7",scale:"Dorian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"FΔ7/A7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"VIm7",scale:"Dorian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"},{chord:"Am7/D7",roman:"IIIm7",scale:"Dorian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"FΔ7/A7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"VIm7",scale:"Dorian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}],
      [{chord:"Am7",roman:"IIIm7",scale:"Dorian"},{chord:"D7",roman:"VI7",scale:"Altered"},{chord:"Gm7",roman:"IIm7",scale:"Dorian"},{chord:"C7",roman:"V7",scale:"Mixolydian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Bb7",roman:"IV7",scale:"Mixolydian"},{chord:"Am7/D7",roman:"IIIm7",scale:"Dorian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"},{chord:"Am7/D7",roman:"IIIm7",scale:"Dorian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"}],
      [{chord:"FΔ7/A7",roman:"IΔ7",scale:"Ionian"},{chord:"Dm7/G7",roman:"VIm7",scale:"Dorian"},{chord:"Gm7/C7",roman:"IIm7",scale:"Dorian"},{chord:"FΔ7",roman:"IΔ7",scale:"Ionian"}]]}
];

function buildAdditionalTune(spec) {
  const progression = spec.progression || (
    spec.form === 'Blues'
      ? createBluesProgression(spec.key)
      : spec.structure === 'Rhythm Changes'
        ? createRhythmChangesProgression(spec.key)
        : createAABAProgression(spec.key)
  );
  return {
    key: spec.key,
    form: spec.form,
    bars: spec.bars,
    difficulty: spec.difficulty,
    style: spec.style,
    structure: spec.structure,
    description: spec.description || `Added from Omnibook XML import (${spec.title}).`,
    progression
  };
}

OMNIBOOK_ADDITIONS.forEach(spec => {
  if (!SONGS[spec.title]) SONGS[spec.title] = buildAdditionalTune(spec);
});

/* Canonical count of the bundled Parker heads, captured HERE — after the
   Omnibook additions are merged, but before any user-imported tunes are merged
   into SONGS at restore time (see Object.assign(SONGS, IMPORTED_SONGS)).
   The hero and the guided tour describe the songbook this app ships with, so
   they must not inflate when a user imports their own charts. The stats bar is
   deliberately different: it counts the playable library, imports included. */
const PARKER_HEAD_COUNT = Object.keys(SONGS).length;

/* Single source of truth for the version string. Previously <title> said v7.0
   and the console banner said v7.1 while the app was v7.13. */
const APP_VERSION = '7.16';

const IMPORT_REPORT = {
  totalCanonicalTunes: Object.keys(SONGS).length,
  addedTunes: OMNIBOOK_ADDITIONS.map(t => t.title),
  duplicatesConsolidated: [
    'Au_Private_1.xml + Au_Private_2.xml -> Au Privave',
    'Kim_1.xml + Kim_2.xml -> Kim',
    'Mohawk_1.xml + Mohawk_2.xml -> Mohawk',
    "Now's_The_Time_1.xml + Now's_The_Time_2.xml -> Now's the Time",
    'Ko_Ko.xml -> Ko-Ko'
  ],
  skippedXmlFiles: ['.DS_Store', 'LICENCE.txt'],
  aliasesUsed: Object.entries(TITLE_ALIAS_MAP).map(([k,v]) => `${k} -> ${v}`)
};
console.log('Omnibook import report:', IMPORT_REPORT);

/* ============================================================
   CONSTANTS
============================================================ */
const NOTE_IDX = {
  'C':0,'B#':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'Fb':4,
  'F':5,'E#':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,
  'A#':10,'Bb':10,'B':11,'Cb':11
};
const SHARP_NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const FLAT_NAMES  = ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
const FLAT_KEYS   = ['F','Bb','Eb','Ab','Db','Gb','Cb'];

/* ============================================================
   SECURITY — HTML escaping for any dynamic / user-supplied string
   that is interpolated into innerHTML / document.write.
   Imported song titles (MusicXML <work-title>, GP metadata, MIDI
   track names) are attacker-controllable and persisted to
   localStorage, so they must be escaped at every HTML sink to
   prevent stored DOM-XSS. Function declaration → hoisted across
   the whole inline script, so every render path can use it.
============================================================ */
function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function noteName(idx, useFlats) {
  return (useFlats ? FLAT_NAMES : SHARP_NAMES)[(idx % 12 + 12) % 12];
}
function transposeChord(obj, fromKey, toKey) {
  const iv = (NOTE_IDX[toKey] - NOTE_IDX[fromKey] + 12) % 12;
  if (!iv) return obj;
  const uf = FLAT_KEYS.includes(toKey);
  const m  = obj.chord.match(/^([A-G][b#]?)(.*)/);
  if (!m) return obj;
  return { chord: noteName((NOTE_IDX[m[1]] + iv) % 12, uf) + m[2], roman: obj.roman, scale: obj.scale };
}
function getSectionLabel(form, ri) {
  if (form === 'AABA') return ({0:'§ A',2:'§ A',4:'§ B — Bridge',6:'§ A'})[ri] ?? null;
  if (form === 'ABAC') return ({0:'§ A',2:'§ B',4:'§ A',6:'§ C'})[ri] ?? null;
  return null;
}

/* ============================================================
   LAYER 1 — EXPANDED SCALE INTERVAL TABLE
   Adds bebop scales, harmonic minor, melodic minor, whole tone
============================================================ */
const SCALE_IVS = {
  // Diatonic modes
  'Ionian':[0,2,4,5,7,9,11],'Dorian':[0,2,3,5,7,9,10],'Phrygian':[0,1,3,5,7,8,10],
  'Lydian':[0,2,4,6,7,9,11],'Mixolydian':[0,2,4,5,7,9,10],'Aeolian':[0,2,3,5,7,8,10],
  'Locrian':[0,1,3,5,6,8,10],
  // Jazz / altered
  'Altered':[0,1,3,4,6,8,10],'Lydian Dominant':[0,2,4,6,7,9,10],
  'Diminished':[0,1,3,4,6,7,9,10],'Blues':[0,3,5,6,7,10],
  // NEW: Bebop scales (characteristic chromatic passing tones)
  'Major Bebop':[0,2,4,5,7,8,9,11],       // Ionian + ♯5 passing tone
  'Dominant Bebop':[0,2,4,5,7,9,10,11],   // Mixolydian + maj7 passing tone
  'Minor Bebop':[0,2,3,4,5,7,9,10],       // Dorian + maj3 passing tone
  'Dorian Bebop':[0,2,3,4,5,7,9,10],      // Same as Minor Bebop
  'Harmonic Minor Bebop':[0,2,3,5,7,8,9,11], // Harmonic Minor + nat6 passing tone
  // NEW: Additional modal / jazz scales
  'Harmonic Minor':[0,2,3,5,7,8,11],
  'Melodic Minor':[0,2,3,5,7,9,11],
  'Whole Tone':[0,2,4,6,8,10],
  'Phrygian Dominant':[0,1,4,5,7,8,10],
  'Ionian #5':[0,2,4,5,8,9,11],
  'Dorian #4':[0,2,3,6,7,9,10],
  'Lydian #2':[0,3,4,6,7,9,11]
};

/* ============================================================
   LAYER 2 — FUNCTIONAL HARMONY COLOUR SYSTEM
   Complements existing interval colour system as a 3rd fretboard mode
============================================================ */
const FUNC_CLASS = {
  0:'root', 1:'sub', 2:'sub', 3:'other', 4:'other',
  5:'sub',  6:'sub', 7:'dom', 8:'other', 9:'other',
  10:'dom', 11:'dom'
};
const FUNC_COLORS = { root:'#ff9800', sub:'#42a5f5', dom:'#ef5350', other:'#ffee58' };
const FUNC_LABEL  = {
  0:'I',1:'♭II',2:'II',3:'♭III',4:'III',
  5:'IV',6:'♯IV',7:'V',8:'♯V',9:'VI',10:'♭VII',11:'VII'
};
// Existing interval colour system (preserved from v6.0)
const INT_COLORS = {
  'R':'#ff9800','♭2':'#00bcd4','2':'#4caf50','♭3':'#00acc1',
  '3':'#2196f3','4':'#9c27b0','♯4/♭5':'#ab47bc','5':'#f44336',
  '♯5/♭6':'#e57373','6':'#fafafa','♭7':'#fbc02d','7':'#fff59d'
};
const INT_NAMES = {0:'R',1:'♭2',2:'2',3:'♭3',4:'3',5:'4',6:'♯4/♭5',7:'5',8:'♯5/♭6',9:'6',10:'♭7',11:'7'};
const INT_DEGREES = {0:'1',1:'♭2',2:'2',3:'♭3',4:'3',5:'4',6:'♯4',7:'5',8:'♭6',9:'6',10:'♭7',11:'7'};
const INT_NUMERIC = {0:'R',1:'b2',2:'2',3:'b3',4:'3',5:'4',6:'#4',7:'5',8:'b6',9:'6',10:'b7',11:'7'};
function intervalDegree(iv){ return INT_DEGREES[((iv % 12) + 12) % 12] || ''; }


const CHORD_SCALE_GUIDE = {
  maj7:{primary:['Ionian','Lydian'],alternate:['Major Bebop'],avoid:['4'],color:['3','7'],tension:['9','13','#11'],resolution:'Stable tonic color; resolve #11 to 5 when needed.'},
  m7:{primary:['Dorian'],alternate:['Aeolian','Minor Bebop'],avoid:['b6 over ii'],color:['b3','b7','9','11'],tension:['9','11','13'],resolution:'Often pre-dominant in ii-V-I; tensions resolve into V chord tones.'},
  dom7:{primary:['Mixolydian'],alternate:['Lydian Dominant','Dominant Bebop','Altered'],avoid:['11 on plain Mixolydian'],color:['3','b7','13'],tension:['b9','#9','#11','b13'],resolution:'Dominant energy resolves by fifth motion or tritone substitute.'},
  halfdim:{primary:['Locrian'],alternate:['Locrian ♮2'],avoid:['b2 held long'],color:['b3','b5','b7'],tension:['11','b13'],resolution:'Commonly resolves to altered dominants in minor ii-V.'},
  dim:{primary:['Diminished'],alternate:['Whole Tone'],avoid:['natural 4 against dim triad'],color:['b3','b5','6'],tension:['9','#11'],resolution:'Symmetric function; resolves in minor-third cycles.'}
};

/* ============================================================
   AUDIO ENGINE — Chord voicing + scale run
============================================================ */
const FREQ = {
  'C':261.63,'C#':277.18,'Db':277.18,'D':293.66,'D#':311.13,'Eb':311.13,
  'E':329.63,'F':349.23,'F#':369.99,'Gb':369.99,'G':392,'G#':415.30,
  'Ab':415.30,'A':440,'A#':466.16,'Bb':466.16,'B':493.88
};
let audioContext = null;
let audioReady = false;
let audioUnlockAttempted = false;

// ── Master audio bus (P1-9) ────────────────────────────────────────────────
// Every voice used to connect straight to ctx.destination. Chord (0.15 × 4)
// plus scale (0.22 × 8) plus metronome (0.08) plus bebop backing already sums
// past unity into hard clipping, and there was no UI volume control anywhere.
// A single gain node feeding a compressor gives headroom + a hard ceiling and
// exposes one point to tap for a future master-volume slider.
let masterGain = null;
function getMasterBus(ctx) {
  if (masterGain && masterGain.context === ctx) return masterGain;
  masterGain = ctx.createGain();
  masterGain.gain.value = 0.7;                          // headroom against summed voices
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -6;
  limiter.ratio.value     = 12;
  limiter.attack.value    = 0.003;
  limiter.release.value   = 0.15;
  masterGain.connect(limiter);
  limiter.connect(ctx.destination);
  return masterGain;
}
window.getMasterBus = getMasterBus;

function initAudio() {
  if (audioContext) {
    if (audioContext.state === 'suspended') {
      return audioContext.resume().then(() => {
        console.log('✅ AudioContext resumed:', audioContext.state);
        audioReady = true;
        return audioContext;
      });
    }
    return Promise.resolve(audioContext);
  }

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) throw new Error('Web Audio API not supported');
    audioContext = new AudioContextClass();
    console.log('🎵 AudioContext created:', audioContext.state);

    if (audioContext.state === 'suspended') {
      return audioContext.resume().then(() => {
        console.log('✅ AudioContext resumed:', audioContext.state);
        audioReady = true;
        return audioContext;
      });
    }

    audioReady = true;
    return Promise.resolve(audioContext);
  } catch (err) {
    console.error('❌ Audio initialization failed:', err);
    return Promise.reject(err);
  }
}

function playTestTone() {
  return initAudio().then(ctx => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(getMasterBus(ctx));
    osc.type = 'sine';
    osc.frequency.value = 440;

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.start(now);
    osc.stop(now + 0.35);
    console.log('🔊 Test tone played');
    return true;
  }).catch(err => {
    console.error('❌ Test tone failed:', err);
    return false;
  });
}

function ensureAudioReady() {
  return initAudio().then(() => {
    audioReady = true;
    return true;
  }).catch(err => {
    audioReady = false;
    throw err;
  });
}

function enableAudio() {
  if (audioUnlockAttempted && audioReady) {
    return Promise.resolve(true);
  }
  audioUnlockAttempted = true;
  setAudioStatus('🎵 Enabling audio...');
  return initAudio()
    .then(() => playTestTone())
    .then(success => {
      if (!success) throw new Error('Audio test tone did not play');
      audioReady = true;
      setAudioStatus('✅ Audio ready — tap bars to hear chords', true);
      return true;
    })
    .catch(err => {
      audioReady = false;
      console.error('❌ Audio enable failed:', err);
      setAudioStatus('⚠️ Audio failed to enable. Tap again to retry.');
      return false;
    });
}

// LAYER 2A — Four-note chord voicing (preserved from v6.0)
function playChordVoicing(root, chordSym, dur = 1.0) {
  if (!audioReady) {
    console.warn('⚠️ Audio not ready - attempting auto-enable');
    enableAudio();
    return;
  }
  const base = FREQ[root] || 261.63;
  let ivs;
  if (/Δ|maj7/i.test(chordSym))     ivs = [0,4,7,11];
  else if (/m7b5|ø/.test(chordSym)) ivs = [0,3,6,10];
  else if (/dim/.test(chordSym))    ivs = [0,3,6,9];
  else if (/m7/.test(chordSym))     ivs = [0,3,7,10];
  else                               ivs = [0,4,7,10];

  initAudio().then(ctx => {
    // P2-14: was console.log per bar — expensive in the audio path at high BPM.
    ivs.forEach((semi, i) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.connect(gain); gain.connect(getMasterBus(ctx));
      osc.type = 'sine'; osc.frequency.value = base * Math.pow(2, semi / 12);
      const t0 = ctx.currentTime + i * 0.015;
      gain.gain.setValueAtTime(0, t0);
      gain.gain.linearRampToValueAtTime(0.15, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.start(t0); osc.stop(t0 + dur + 0.1);
    });
  }).catch(err => {
    console.error('❌ Chord playback error:', err);
  });
}

// LAYER 2B — Descending scale run (from Bebop Trainer)
function playScaleRun(root, scaleName) {
  if (!audioReady) {
    console.warn('⚠️ Audio not ready - attempting auto-enable for scale playback');
    enableAudio();
    return;
  }
  const base = FREQ[root] || 261.63;
  const sk = scaleName.split('/')[0].trim();
  const pattern = SCALE_IVS[sk] || SCALE_IVS['Mixolydian'];
  // Ascending then back to root an octave up, played descending
  const asc = [...pattern.map(iv => base * Math.pow(2, iv / 12)), base * 2];
  const notes = [...asc].reverse();
  const dur = 60 / 220; // ~220 BPM scale tempo
  initAudio().then(ctx => {
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.connect(gain); gain.connect(getMasterBus(ctx));
      osc.type = 'sine'; osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * dur;
      gain.gain.setValueAtTime(0.22, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur * 0.9);
      osc.start(t0); osc.stop(t0 + dur + 0.05);
    });
  }).catch(err => {
    console.error('❌ Scale playback error:', err);
  });
}

// Keep each pitch above the selected root, even when note names wrap at C.
function libraryScaleFrequencies(noteNames, rootName) {
  const rootPc = NOTE_IDX[rootName];
  const rootHz = FREQ[rootName];
  return noteNames.map(n => rootHz * 2 ** (((NOTE_IDX[n] - rootPc + 12) % 12) / 12))
    .concat(rootHz * 2);
}

// LAYER 2C — Library scale playback (ascending from the selected tonic)
function playLibraryScale(noteNames, rootName = noteNames[0]) {
  if (!audioReady) {
    console.warn('⚠️ Audio not ready - attempting auto-enable for library scale playback');
    enableAudio();
    return;
  }
  const freqs = libraryScaleFrequencies(noteNames, rootName);
  const dur = 60 / 200;
  initAudio().then(ctx => {
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.connect(gain); gain.connect(getMasterBus(ctx));
      osc.type = 'sine'; osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * dur;
      gain.gain.setValueAtTime(0.22, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur * 0.85);
      osc.start(t0); osc.stop(t0 + dur + 0.05);
    });
  }).catch(err => {
    console.error('❌ Library scale playback error:', err);
  });
}

// ============================================================
// BEBOP SWING BACKING TRACK ENGINE
// Authentic jazz rhythm section: ride cymbal swing 8ths,
// hi-hat on 2 & 4, feathered kick, walking bass, shell comping
// ============================================================

function _bbRide(ctx, t, vol) {
  // Metallic cymbal ping via inharmonic sine partials
  [[3700, 0.35], [5600, 0.22], [8100, 0.13]].forEach(([f, decay]) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f;
    o.connect(g); g.connect(getMasterBus(ctx));
    g.gain.setValueAtTime(vol * 0.055, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    o.start(t); o.stop(t + decay + 0.01);
  });
}

function _bbHihat(ctx, t, vol) {
  // Natural closed hi-hat: two parallel bandpass-filtered noise streams
  // at cymbal resonance frequencies (~8kHz and ~12kHz), short decay.
  // Using two separate buffer sources avoids the harsh all-frequencies blast.
  const len = Math.floor(ctx.sampleRate * 0.08);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

  // Each band: independent BufferSource → BPF → Gain → output
  [[8200, 1.2, 0.07, 0.036], [12500, 0.9, 0.045, 0.024]].forEach(([freq, Q, gv, decay]) => {
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bpf = ctx.createBiquadFilter();
    bpf.type = 'bandpass'; bpf.frequency.value = freq; bpf.Q.value = Q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gv * vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    src.connect(bpf); bpf.connect(g); g.connect(getMasterBus(ctx));
    src.start(t); src.stop(t + decay + 0.01);
  });
}

function _bbKick(ctx, t, vol) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(110, t);
  o.frequency.exponentialRampToValueAtTime(42, t + 0.1);
  o.connect(g); g.connect(getMasterBus(ctx));
  g.gain.setValueAtTime(vol * 0.38, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  o.start(t); o.stop(t + 0.22);
}

function _bbBassNote(ctx, t, freq, dur, vel) {
  const peak = 0.32 * (vel == null ? 1 : vel);
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'triangle'; o.frequency.value = freq;
  o.connect(g); g.connect(getMasterBus(ctx));
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(peak, t + 0.014);
  g.gain.setValueAtTime(peak, t + dur * 0.72);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.92);
  o.start(t); o.stop(t + dur + 0.02);
}

function _bbCompNote(ctx, t, freq, dur, vel) {
  // One voice of a rootless comp chord (a short, soft piano stab).
  const peak = 0.075 * (vel == null ? 1 : vel);
  const d = Math.max(0.08, dur);
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine'; o.frequency.value = freq;
  o.connect(g); g.connect(getMasterBus(ctx));
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(peak, t + 0.011);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.start(t); o.stop(t + d + 0.02);
}

// Voice-leading state carried bar-to-bar so the walking bass and comp connect
// across the grid (reset in startPlayback / stopPlayback).
let _bbPrevBassMidi = null;
let _bbPrevCompTop  = null;
let _bbBarCounter   = 0;
let _bbSeed         = 0;

const _bbMidiToFreq = m => 440 * Math.pow(2, (m - 69) / 12);

// Render one bar of the BebopGroove engine's event plan to Web Audio. The
// musical decisions (swing, walking line, comp rhythm, humanization) live in
// js/bebopGroove.js; this function is a dumb renderer.
function playBebopBackingBar(root, chordSym, bpm, extra) {
  if (!audioReady || !audioContext) return;
  if (typeof BebopGroove === 'undefined') return; // module not yet loaded
  const ctx = audioContext;
  ctx.resume().catch(() => {});
  extra = extra || {};
  const feelSel = document.getElementById('bebopFeel');
  const feel = feelSel ? feelSel.value : 'medium';

  const plan = BebopGroove.buildBarPlan({
    root: root, chord: chordSym,
    nextRoot: extra.nextRoot, nextChord: extra.nextChord,
    bpm: bpm, barIndex: (extra.barIndex | 0), feel: feel,
    prevBassMidi: _bbPrevBassMidi, prevCompTop: _bbPrevCompTop, seed: _bbSeed
  });

  const bd = 60 / bpm;
  const t0 = ctx.currentTime + 0.03;
  const swing = plan.swing;

  plan.events.forEach(e => {
    const pos = e.beat + (e.eighth ? swing : 0) + (e.micro || 0);
    const t = t0 + pos * bd;
    if (t < ctx.currentTime) return;          // never schedule in the past
    const dur = (e.dur || 0.5) * bd;
    switch (e.voice) {
      case 'ride':  _bbRide(ctx, t, e.vel); break;
      case 'hihat': _bbHihat(ctx, t, e.vel); break;
      case 'kick':  _bbKick(ctx, t, e.vel); break;
      case 'bass':  _bbBassNote(ctx, t, _bbMidiToFreq(e.midi), dur, e.vel); break;
      case 'comp':  _bbCompNote(ctx, t, _bbMidiToFreq(e.midi), dur, e.vel); break;
    }
  });

  // Carry voice-leading anchors into the next bar.
  if (plan.bassMidi && plan.bassMidi.length) {
    _bbPrevBassMidi = plan.bassMidi[plan.bassMidi.length - 1];
  }
  if (plan.compVoicing && plan.compVoicing.length) {
    _bbPrevCompTop = Math.max.apply(null, plan.compVoicing);
  }
}

/* ============================================================
   FRETBOARD ENGINE — 3-mode display with fret position markers
============================================================ */
const STRING_NOTES = ['E','B','G','D','A','E'];
let lastBarData = null;
let prevBarData = null; // bar before the currently selected one (for voice leading)
let activeScalePractice = null; // selected library scale; separate from chord/bar harmony
let libraryLabelMode = 'notes'; // 'notes' | 'intervals' | 'steps'
function setActiveScalePractice(context) {
  if (!context && !activeScalePractice) return;
  if (context && activeScalePractice && context.name === activeScalePractice.name &&
      context.root === activeScalePractice.root && context.pcs.size === activeScalePractice.pcs.size &&
      [...context.pcs].every(pc => activeScalePractice.pcs.has(pc))) return;
  activeScalePractice = context;
  document.dispatchEvent(new Event('cp:pitch-context-change'));
}
let fbMode = 'chord'; // 'chord' | 'scale' | 'guide-tones' | 'function'
let audioMode = 'voicing'; // 'voicing' | 'scale'
let showScales = false;

/* ============================================================
   RESONANCE ENGINE STATE
============================================================ */
let resonanceModeEnabled = false;
let resonanceGravityMap  = null;
let resonanceLick        = null;
let resonanceLickPath    = [];   // FretboardNotePosition[] with fret<=12
let resonanceGhostTones  = [];
let resonancePulseMap    = [];
let resonanceLickFretEls = [];   // pre-computed DOM element refs per lick step
let showGravityArrows    = false;
let resonanceIsPlaying   = false;
let resonanceTimers      = [];
let resonanceLickSeed    = Date.now();
let resonanceLastKey     = null;
let resonanceLastScale   = null;
let resonanceLickLength  = 6;    // user-adjustable via slider (3–16)
let resonanceAutoPlay    = false; // auto-trigger lick on each new bar during playback
let fretboardResizeObserver = null; // ResizeObserver for arrow repositioning
let _sectionBarGroups    = null; // persisted after section generate, used by ZIP export

// Scale-name adapter: map app names → resonance engine IDs
const APP_SCALE_TO_RESONANCE_ID = {
  'Ionian':           'ionian',
  'Major Bebop':      'major_bebop',
  'Dominant Bebop':   'dominant_bebop',
  'Dorian Bebop':     'dorian_bebop',
  'Minor Bebop':      'dorian_bebop',
  'Harmonic Minor':   'harmonic_minor',
  'Harmonic Minor Bebop': 'harmonic_minor',
  'Altered':          'altered',
  'Dorian':           'dorian',
  'Mixolydian':       'mixolydian',
  'Lydian Dominant':  'lydian_dominant',
  'Diminished':       'diminished',
  'Locrian':          'locrian',
  'Phrygian':         'phrygian',
  'Lydian':           'lydian'
};

function mapAppScaleToResonanceScale(appScaleName) {
  const sk  = appScaleName.split('/')[0].trim();
  const id  = APP_SCALE_TO_RESONANCE_ID[sk] || sk.toLowerCase().replace(/ /g, '_');
  const ivs = SCALE_IVS[sk] || SCALE_IVS['Ionian'];
  return { id: id, intervals: ivs };
}

// Find a .fret DOM element by engine string number (1=low E … 6=high E) + fret number
function findFretEl(engineString, fretNum) {
  if (fretNum < 0 || fretNum > 12) return null;
  return _fretGrid.get(`${engineString}_${fretNum}`) || null;
}

function setResonanceStatus(msg) {
  const el = document.getElementById('resonanceStatus');
  if (el) el.textContent = msg;
}

/* ---- Lick note playback via Web Audio ---- */
const RE_FLAT_NAMES = ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];

function playLickNoteByMidi(midi, duration) {
  if (!audioContext || !audioReady) return;
  const noteName = RE_FLAT_NAMES[((midi % 12) + 12) % 12];
  const octave   = Math.floor(midi / 12) - 1;
  const baseFreq = FREQ[noteName] || 261.63;
  const freq     = baseFreq * Math.pow(2, octave - 4);
  const osc  = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.connect(gain); gain.connect(getMasterBus(audioContext));
  osc.type = 'triangle';
  osc.frequency.value = freq;
  const t0 = audioContext.currentTime;
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(0.22, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
  osc.start(t0); osc.stop(t0 + duration + 0.05);
}

/* ---- Lick step visual highlighting ---- */
function clearLickStepHighlights() {
  resonanceLickFretEls.forEach(function(fr) {
    if (fr) fr.classList.remove('lick-step-active');
  });
}

function highlightActiveLickStep(stepIdx) {
  clearLickStepHighlights();
  const fr = resonanceLickFretEls[stepIdx];
  if (fr) fr.classList.add('lick-step-active');
}

/* ---- Lick playback control ---- */
function stopResonanceLick() {
  resonanceIsPlaying = false;
  resonanceTimers.forEach(function(t) { clearTimeout(t); });
  resonanceTimers = [];
  clearLickStepHighlights();
  const btn = document.getElementById('resonancePlayBtn');
  if (btn) btn.textContent = '▶ Play Lick';
  window.reportTransportState?.(false, 'improvise');
}

async function playResonanceLick(opts) {
  // opts: optional { autoPlay: bool, bpm: number }
  const isAutoPlay  = opts && opts.autoPlay;
  const bpmForAuto  = (opts && opts.bpm) || 120;

  if (!resonanceLick || !resonanceLickPath.length) {
    setResonanceStatus('No lick available — click ↻ Regenerate Lick first.');
    return;
  }
  if (resonanceIsPlaying) { stopResonanceLick(); return; }

  const audioEnabled = await enableAudio();
  if (!audioEnabled) { setResonanceStatus('Audio blocked — tap screen first.'); return; }

  resonanceIsPlaying = true;
  document.getElementById('resonancePlayBtn').textContent = '⏸ Stop';
  window.reportTransportState?.(true, 'improvise');

  // When auto-playing during sequencer, scale step time to ~85% of bar duration
  let stepMs  = 380;
  let noteDur = 0.34;
  if (isAutoPlay) {
    const barMs = (60000 / bpmForAuto) * 4;
    stepMs  = Math.max(120, Math.floor(barMs / resonanceLick.notes.length * 0.85));
    noteDur = Math.max(0.08, stepMs / 1000 * 0.82);
  }

  resonanceLick.notes.forEach(function(note, i) {
    const t = setTimeout(function() {
      if (!resonanceIsPlaying) return;
      highlightActiveLickStep(i);
      playLickNoteByMidi(note.midi, noteDur);
      setResonanceStatus(
        'Playing ' + (i + 1) + '/' + resonanceLick.notes.length +
        ': ' + note.note + ' (' + note.degree + ')' +
        (note.isTense ? ' ←tense' : '')
      );
    }, i * stepMs);
    resonanceTimers.push(t);
  });

  const endT = setTimeout(function() {
    resonanceIsPlaying = false;
    clearLickStepHighlights();
    document.getElementById('resonancePlayBtn').textContent = '▶ Play Lick';
    window.reportTransportState?.(false, 'improvise');
    setResonanceStatus(
      '✓ Lick complete · ' + resonanceLick.notes.length + ' notes · ' +
      (resonanceLick.containsTenseNote ? 'tension resolved' : 'stable') +
      ' · ends on root: ' + (resonanceLick.endsOnRoot ? 'yes' : 'no')
    );
  }, resonanceLick.notes.length * stepMs + 200);
  resonanceTimers.push(endT);
}

/* ---- Gravity arrow SVG overlay ---- */
function renderGravityArrows() {
  const svg = document.getElementById('gravityArrowsSvg');
  svg.innerHTML = '';

  if (!showGravityArrows || !resonanceGravityMap || !resonanceGravityMap.arrows.length) return;

  const wrap = document.getElementById('fretboardWrap');
  if (!wrap) return;
  const wrapRect = wrap.getBoundingClientRect();
  if (!wrapRect.width) return;

  // Sync SVG size to wrapper
  svg.setAttribute('width', wrapRect.width);
  svg.setAttribute('height', wrapRect.height);

  // Arrowhead marker definition
  const defs    = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const marker  = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
  marker.setAttribute('id', 'res-ah'); marker.setAttribute('markerWidth', '8');
  marker.setAttribute('markerHeight', '6'); marker.setAttribute('refX', '8');
  marker.setAttribute('refY', '3'); marker.setAttribute('orient', 'auto');
  const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  poly.setAttribute('points', '0 0, 8 3, 0 6'); poly.setAttribute('fill', 'rgba(239,83,80,0.85)');
  marker.appendChild(poly); defs.appendChild(marker); svg.appendChild(defs);

  resonanceGravityMap.arrows.forEach(function(arrow) {
    // Prefer highlighted frets; fall back to any marked fret
    const fromFret = document.querySelector('.fret.hl[data-res-degree="' + arrow.fromDegree + '"]')
                  || document.querySelector('.fret[data-res-degree="' + arrow.fromDegree + '"]');
    const toFret   = document.querySelector('.fret.hl[data-res-degree="' + arrow.toDegree + '"]')
                  || document.querySelector('.fret[data-res-degree="' + arrow.toDegree + '"]');
    if (!fromFret || !toFret || fromFret === toFret) return;

    const fr1 = fromFret.getBoundingClientRect();
    const fr2 = toFret.getBoundingClientRect();
    const x1  = fr1.left + fr1.width  / 2 - wrapRect.left;
    const y1  = fr1.top  + fr1.height / 2 - wrapRect.top;
    const x2  = fr2.left + fr2.width  / 2 - wrapRect.left;
    const y2  = fr2.top  + fr2.height / 2 - wrapRect.top;

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1); line.setAttribute('y1', y1);
    line.setAttribute('x2', x2); line.setAttribute('y2', y2);
    line.setAttribute('stroke', 'rgba(239,83,80,0.75)');
    line.setAttribute('stroke-width', '2');
    line.setAttribute('stroke-dasharray', '4,3');
    line.setAttribute('marker-end', 'url(#res-ah)');
    svg.appendChild(line);
  });
}

/* ---- Overlay layers ---- */
function _applyGhostTones(ghostTones) {
  ghostTones.forEach(function(pos) {
    if (pos.fret > 12) return;
    const fr = findFretEl(pos.string, pos.fret);
    if (!fr || fr.classList.contains('hl')) return; // don't dim active highlights
    fr.classList.add('ghost-tone');
    fr.dataset.resGhost  = '1';
    fr.dataset.resDegree = pos.degree;
    fr.textContent = pos.noteName + '\n' + pos.degree;
  });
}

function _applyPulseMap(pulseMap) {
  const pcToStability = {};
  pulseMap.forEach(function(p) { pcToStability[p.pitchClass] = p.stability; });
  document.querySelectorAll('.fret.hl').forEach(function(fr) {
    const pc = parseInt(fr.dataset.idx, 10);
    if (isNaN(pc)) return;
    const stab = pcToStability[pc];
    if (stab) fr.setAttribute('data-pulse', stab);
  });
}

function _markResonanceDegrees(gravityMap) {
  const pcToDeg = {};
  gravityMap.notes.forEach(function(n) { pcToDeg[n.pitchClass] = n.degree; });
  _fretGrid.forEach(function(fr) {   // cached grid iteration (Map.forEach → value=<g.fret>)
    const pc = parseInt(fr.dataset.idx, 10);
    if (isNaN(pc)) return;
    const deg = pcToDeg[pc];
    if (deg) fr.dataset.resDegree = deg;
  });
}

function _applyLickPath(lickPath) {
  resonanceLickFretEls = lickPath.map(function(pos) {
    const fr = findFretEl(pos.string, pos.fret);
    if (fr) fr.classList.add('lick-step');
    return fr;
  });
}

/* ---- Main overlay entry point ---- */
function applyResonanceOverlays(root, scaleName) {
  if (!resonanceModeEnabled) return;
  if (!window.ResonanceEngine) {
    console.warn('[ResonanceEngine] Engine not loaded.');
    return;
  }

  const sk       = scaleName.split('/')[0].trim();
  const scaleObj = mapAppScaleToResonanceScale(sk);
  const keyChanged   = root !== resonanceLastKey;
  const scaleChanged = sk   !== resonanceLastScale;

  if (keyChanged || scaleChanged || !resonanceLick) {
    stopResonanceLick();
    try {
      const result = window.ResonanceEngine.runResonanceEngine({
        key:        root,
        scale:      scaleObj,
        lickLength: resonanceLickLength,
        seed:       resonanceLickSeed,
        showArrows: showGravityArrows
      });
      if (!result) {
        console.warn('[ResonanceEngine] No result for', root, sk);
        setResonanceStatus('⚠ Engine unavailable for this scale — showing base view.');
        return;
      }
      resonanceGravityMap = result.gravityMap;
      resonanceLick       = result.lick;
      resonanceLickPath   = result.activePath;
      resonanceGhostTones = result.ghostChordTones;
      resonancePulseMap   = result.pulseMap;
      resonanceLastKey    = root;
      resonanceLastScale  = sk;
      setResonanceStatus(
        '✓ ' + root + ' ' + sk + ' · ' +
        resonanceLick.notes.length + ' notes · ' +
        (resonanceLick.containsTenseNote ? 'tension present' : 'stable') +
        ' · ends on root: ' + (resonanceLick.endsOnRoot ? 'yes' : 'no')
      );
      // Auto-trigger lick playback when main sequencer is running
      if (isPlaying && resonanceAutoPlay) {
        const bpm = Math.max(40, Math.min(320,
          parseInt(document.getElementById('bpmInput').value) || 120));
        setTimeout(function() { playResonanceLick({ autoPlay: true, bpm: bpm }); }, 60);
      }
    } catch (err) {
      console.warn('[ResonanceEngine] Error:', err);
      setResonanceStatus('⚠ Engine error — check console.');
      return;
    }
  }

  // Apply overlay layers (order matters)
  _markResonanceDegrees(resonanceGravityMap);
  _applyGhostTones(resonanceGhostTones);
  _applyPulseMap(resonancePulseMap);
  _applyLickPath(resonanceLickPath);
  if (showGravityArrows) renderGravityArrows();
}

/* ---- Mode on/off ---- */
function activateResonanceMode() {
  resonanceModeEnabled = true;
  // Class-based arm state: the matching data-modes rule reveals this panel;
  // inline style.display='block' would override the mode cascade forever.
  const rp = document.getElementById('resonancePanel');
  rp.classList.add('is-armed'); rp.classList.remove('is-disarmed');
  window.updateResonanceLock?.();
  const fb = document.getElementById('fbSection');
  fb.classList.add('is-armed'); fb.classList.remove('is-disarmed');
  if (lastBarData) {
    showFretboard(lastBarData.root, lastBarData.scale, lastBarData.chord);
  } else {
    setResonanceStatus('Select a bar to activate the Resonance Engine.');
  }
}

function deactivateResonanceMode() {
  stopResonanceLick();
  resonanceModeEnabled = false;
  resonanceLastKey     = null;
  resonanceLastScale   = null;
  resonanceLick        = null;
  // Clear all resonance DOM markings
  _fretGrid.forEach(function(fr) {   // cached grid iteration (Map.forEach → value=<g.fret>)
    fr.classList.remove('ghost-tone', 'lick-step', 'lick-step-active');
    fr.removeAttribute('data-pulse');
    fr.removeAttribute('data-res-degree');
    fr.removeAttribute('data-res-ghost');
  });
  const svg = document.getElementById('gravityArrowsSvg');
  if (svg) { svg.innerHTML = ''; svg.setAttribute('width', 0); svg.setAttribute('height', 0); }
  const rpOff = document.getElementById('resonancePanel');
  rpOff.classList.add('is-disarmed'); rpOff.classList.remove('is-armed');
  window.updateResonanceLock?.();
  setResonanceStatus('');
}

function regenerateLick() {
  if (!resonanceModeEnabled) return;
  stopResonanceLick();
  resonanceLickSeed  = Date.now() + Math.floor(Math.random() * 99999);
  resonanceLick      = null; // force re-run
  resonanceLastKey   = null;
  resonanceLastScale = null;
  if (lastBarData) {
    showFretboard(lastBarData.root, lastBarData.scale, lastBarData.chord);
    setResonanceStatus('↻ New lick generated.');
  }
}

/* ---- ASCII guitar tab export ---- */
function generateAsciiTab(lickPath) {
  if (!lickPath || !lickPath.length) return '(no lick generated)';
  // Engine strings: 6=high-e, 5=B, 4=G, 3=D, 2=A, 1=low-E
  const STRING_LABELS = ['e', 'B', 'G', 'D', 'A', 'E'];
  const colWidth = Math.max(4, ...lickPath.map(function(p) {
    return p.fret.toString().length + 2; // at least 2 dash padding
  }));
  const rows = STRING_LABELS.map(function(label, ri) {
    const engineStr = 6 - ri; // e→6, B→5, G→4, D→3, A→2, E→1
    let line = label + '|';
    lickPath.forEach(function(pos) {
      if (pos.string === engineStr) {
        const f = pos.fret.toString();
        const pad = colWidth - f.length;
        const lp = Math.floor(pad / 2);
        line += '-'.repeat(lp) + f + '-'.repeat(pad - lp);
      } else {
        line += '-'.repeat(colWidth);
      }
    });
    return line + '|';
  });
  const degRow = '   ' + lickPath.map(function(pos) {
    const d = (pos.degree || '').slice(0, colWidth);
    const pad = colWidth - d.length;
    return ' '.repeat(Math.floor(pad / 2)) + d + ' '.repeat(pad - Math.floor(pad / 2));
  }).join('');
  return rows.join('\n') + '\n' + degRow;
}

/* ============================================================
   SECTION LICK GENERATOR
============================================================ */

// Compute sections from a tune's form + bar count (or explicit tune.sections)
function getSectionsForSong(tune) {
  if (tune && tune.sections) return tune.sections;
  const form = (tune && tune.form) || 'AABA';
  const bars = (tune && tune.bars) || 32;
  if (form === 'Blues') {
    return [
      { name: 'Phrase 1', startBar: 1,  endBar: 4 },
      { name: 'Phrase 2', startBar: 5,  endBar: 8 },
      { name: 'Phrase 3', startBar: 9,  endBar: bars }
    ];
  }
  const sectionLen = bars / form.length;
  const seen = {};
  return [...form].map(function(letter, i) {
    seen[letter] = (seen[letter] || 0) + 1;
    const name = seen[letter] > 1 ? letter + seen[letter] : letter;
    return { name: name, startBar: i * sectionLen + 1, endBar: (i + 1) * sectionLen };
  });
}

// Returns a gravity map for a chord root + scale name + key (chord root used as tonic)
function buildGravityMap(chordSymbol, scaleName, chordRoot) {
  if (!window.ResonanceEngine) return null;
  const scaleInfo = mapAppScaleToResonanceScale(scaleName || 'Ionian');
  return ResonanceEngine.buildGravityMap(chordRoot || 'C', scaleInfo);
}

// Generate licks for every bar in a section; returns array of barGroups
function generateSectionLicks(section, tune, targetKey, options) {
  if (!window.ResonanceEngine) return [];
  const notesPerBar = (options && options.notesPerBar) || resonanceLickLength;
  const seed = (options && options.seed) || resonanceLickSeed;

  // Collect chords for this section (4 chords per row, 1 bar each)
  const startRow = Math.floor((section.startBar - 1) / 4);
  const endRow   = Math.floor((section.endBar   - 1) / 4);
  const sectionChords = [];
  for (let r = startRow; r <= endRow; r++) {
    if (tune.progression[r]) {
      tune.progression[r].forEach(function(obj) {
        const t = transposeChord(obj, tune.key, targetKey);
        sectionChords.push(t);
      });
    }
  }

  const barGroups = [];
  sectionChords.forEach(function(chord, idx) {
    const rootMatch = chord.chord.match(/^([A-G][b#]?)/);
    const chordRoot = rootMatch ? rootMatch[1] : targetKey;
    const gm = buildGravityMap(chord.chord, chord.scale, chordRoot);
    if (!gm) return;
    const lick = ResonanceEngine.generateLick({
      gravityMap: gm,
      length: notesPerBar,
      seed: seed + idx * 997
    });
    if (!lick || !lick.notes || !lick.notes.length) return;
    const path = ResonanceEngine.mapLickToFretboard(lick, { maxFret: 12 });
    barGroups.push({ chordSymbol: chord.chord, scale: chord.scale, notes: lick.notes, path: path });
  });
  return barGroups;
}

// Render barGroups (fretboard positions) as 6-string ASCII tab with bar separators
function notesToTab(barGroups) {
  if (!barGroups || !barGroups.length) return '(no lick data)';
  const STRING_LABELS = ['e', 'B', 'G', 'D', 'A', 'E'];
  const colW = 3; // chars per note slot

  const rows = STRING_LABELS.map(function(label, ri) {
    const engineStr = 6 - ri; // e→6, B→5, G→4, D→3, A→2, E→1
    let line = label + '|';
    barGroups.forEach(function(bar) {
      bar.path.forEach(function(pos) {
        if (pos.string === engineStr) {
          const f = pos.fret.toString();
          const pad = colW - f.length;
          line += '-'.repeat(Math.floor(pad / 2)) + f + '-'.repeat(pad - Math.floor(pad / 2));
        } else {
          line += '-'.repeat(colW);
        }
      });
      line += '|';
    });
    return line;
  });

  // Chord symbol header row
  const chordRow = '  ' + barGroups.map(function(bar) {
    const barW = bar.path.length * colW + 1; // +1 for trailing |
    return bar.chordSymbol.padEnd(barW).slice(0, barW);
  }).join('');

  // Degree label footer row
  const degRow = '  ' + barGroups.map(function(bar) {
    return bar.path.map(function(pos) {
      const d = (pos.degree || '').slice(0, colW);
      return d.padEnd(colW);
    }).join('') + ' ';
  }).join('');

  return chordRow + '\n' + rows.join('\n') + '\n' + degRow;
}

/* ============================================================
   MULTI-FORMAT EXPORT
============================================================ */

// Escape special chars for XML text content
function _escXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Build alphaTex notation string from barGroups.
// alphaTex string numbering: 1=high-e, 6=low-E (opposite of engine: 6=high-e, 1=low-E).
function buildAlphaTexString(barGroups, title) {
  const lines = [];
  if (title) lines.push('\\title "' + title.replace(/"/g, '\\"') + '"');
  lines.push('\\tempo 120');
  lines.push('\\instrument 25'); // acoustic guitar (nylon)
  lines.push('.');
  barGroups.forEach(function(bar) {
    const comment = '// ' + bar.chordSymbol + (bar.scale ? ' · ' + bar.scale : '');
    const notes = bar.path.map(function(pos) {
      return pos.fret + '.' + (7 - pos.string); // engine→alphaTex string
    });
    lines.push(comment);
    lines.push(':8 ' + notes.join(' ') + ' |');
  });
  return lines.join('\n');
}

// Build a minimal MusicXML 3.1 document (guitar tab notation) from barGroups.
function buildMusicXmlString(barGroups, title) {
  // Standard guitar MIDI open strings, low→high: E2=40, A2=45, D3=50, G3=55, B3=59, E4=64
  // MusicXML staff-tuning line 1=high-e, line 6=low-E (opposite of engine string numbering)
  const TUNING_MIDI = [64, 59, 55, 50, 45, 40]; // index = xmlLine-1
  const TUNING_META = [
    {step:'E', octave:4}, {step:'B', octave:3}, {step:'G', octave:3},
    {step:'D', octave:3}, {step:'A', octave:2}, {step:'E', octave:2}
  ];
  // pitch class → {step, alter}
  const PC = [
    {step:'C', alter:0}, {step:'C', alter:1}, {step:'D', alter:0},
    {step:'E', alter:-1}, {step:'E', alter:0}, {step:'F', alter:0},
    {step:'F', alter:1}, {step:'G', alter:0}, {step:'A', alter:-1},
    {step:'A', alter:0}, {step:'B', alter:-1}, {step:'B', alter:0}
  ];
  function midiPitch(midi) {
    const pc = ((midi % 12) + 12) % 12;
    return Object.assign({}, PC[pc], { octave: Math.floor(midi / 12) - 1 });
  }

  const x = [];
  x.push('<?xml version="1.0" encoding="UTF-8"?>');
  x.push('<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN"');
  x.push('  "http://www.musicxml.org/dtds/partwise.dtd">');
  x.push('<score-partwise version="3.1">');
  if (title) x.push('  <work><work-title>' + _escXml(title) + '</work-title></work>');
  x.push('  <part-list>');
  x.push('    <score-part id="P1"><part-name>Guitar</part-name></score-part>');
  x.push('  </part-list>');
  x.push('  <part id="P1">');

  barGroups.forEach(function(bar, mi) {
    x.push('    <measure number="' + (mi + 1) + '">');
    if (mi === 0) {
      x.push('      <attributes>');
      x.push('        <divisions>2</divisions>');
      x.push('        <key><fifths>0</fifths></key>');
      x.push('        <time><beats>4</beats><beat-type>4</beat-type></time>');
      x.push('        <clef><sign>TAB</sign></clef>');
      x.push('        <staff-details>');
      x.push('          <staff-lines>6</staff-lines>');
      TUNING_META.forEach(function(t, ti) {
        x.push('          <staff-tuning line="' + (ti + 1) + '">');
        x.push('            <tuning-step>' + t.step + '</tuning-step>');
        x.push('            <tuning-octave>' + t.octave + '</tuning-octave>');
        x.push('          </staff-tuning>');
      });
      x.push('        </staff-details>');
      x.push('      </attributes>');
    }
    // Barline with chord annotation
    x.push('      <!-- ' + _escXml(bar.chordSymbol + (bar.scale ? ' · ' + bar.scale : '')) + ' -->');
    bar.path.forEach(function(pos) {
      const xmlStr = 7 - pos.string; // engine→MusicXML string
      const midi   = TUNING_MIDI[xmlStr - 1] + pos.fret;
      const p      = midiPitch(midi);
      x.push('      <note>');
      x.push('        <pitch><step>' + p.step + '</step>' +
        (p.alter !== 0 ? '<alter>' + p.alter + '</alter>' : '') +
        '<octave>' + p.octave + '</octave></pitch>');
      x.push('        <duration>1</duration><type>eighth</type>');
      x.push('        <notations><technical>');
      x.push('          <string>' + xmlStr + '</string>');
      x.push('          <fret>' + pos.fret + '</fret>');
      x.push('        </technical></notations>');
      x.push('      </note>');
    });
    x.push('    </measure>');
  });

  x.push('  </part>');
  x.push('</score-partwise>');
  return x.join('\n');
}

// Build a standard MIDI file (Format 0, GM1) from barGroups.
// Designed for maximum compatibility across all MIDI players and DAWs.
// Engine string numbering (6=high-e, 1=low-E) → open-string MIDI pitches.
function buildMidiFromBarGroups(barGroups, title, bpm) {
  bpm = bpm || 120;
  const TICKS      = 480;       // ticks per quarter note (standard; most players prefer this)
  const EIGHTH     = TICKS / 2; // 240 ticks = one eighth note
  // Open-string MIDI for each engine string number
  const OPEN_MIDI  = { 6: 64, 5: 59, 4: 55, 3: 50, 2: 45, 1: 40 };
  const usPerBeat  = Math.round(60000000 / bpm); // microseconds per quarter note

  // Big-endian helpers
  function u32(v) {
    return [(v >>> 24) & 0xFF, (v >>> 16) & 0xFF, (v >>> 8) & 0xFF, v & 0xFF];
  }
  function u16(v) { return [(v >>> 8) & 0xFF, v & 0xFF]; }

  // MIDI variable-length quantity encoding
  function varLen(v) {
    const b = [v & 0x7F];
    v = v >>> 7;
    while (v > 0) { b.unshift((v & 0x7F) | 0x80); v = v >>> 7; }
    return b;
  }

  // Meta text event helper: FF <type> <varlen> <ascii bytes>
  function textEvt(metaType, str) {
    const bytes = Array.from(str).map(function(c) { return c.charCodeAt(0) & 0x7F; });
    return [0x00, 0xFF, metaType].concat(varLen(bytes.length)).concat(bytes);
  }

  const track = [];

  // Track name (FF 03) — shown in DAW track headers
  if (title) track.push.apply(track, textEvt(0x03, title));

  // Tempo (FF 51) — must come before any notes
  track.push(
    0x00, 0xFF, 0x51, 0x03,
    (usPerBeat >>> 16) & 0xFF, (usPerBeat >>> 8) & 0xFF, usPerBeat & 0xFF
  );

  // Time signature 4/4 (FF 58): nn=4 dd=2(→4) cc=24 bb=8
  track.push(0x00, 0xFF, 0x58, 0x04, 0x04, 0x02, 0x18, 0x08);

  // GM1 System On SysEx (F0 7E 7F 09 01 F7) — resets all GM devices to defaults
  track.push(0x00, 0xF0, 0x05, 0x7E, 0x7F, 0x09, 0x01, 0xF7);

  // Channel 1 (0-indexed: 0) controller initialisation for widest player compat
  track.push(0x00, 0xB0, 0x07, 0x64); // CC 7: channel volume = 100
  track.push(0x00, 0xB0, 0x0A, 0x40); // CC 10: pan = centre (64)
  track.push(0x00, 0xB0, 0x0B, 0x7F); // CC 11: expression = max (127)
  track.push(0x00, 0xB0, 0x40, 0x00); // CC 64: sustain pedal off

  // Program change — GM program 25 = Acoustic Guitar (nylon), 0-indexed = 24 (0x18)
  track.push(0x00, 0xC0, 0x18);

  barGroups.forEach(function(bar) {
    // Text marker (FF 01) at bar start: shows chord/scale in DAW timeline
    var marker = (bar.chordSymbol || '') + (bar.scale ? ' [' + bar.scale + ']' : '');
    if (marker.trim()) track.push.apply(track, textEvt(0x01, marker));

    bar.path.forEach(function(pos) {
      var midi = Math.max(0, Math.min(127, (OPEN_MIDI[pos.string] || 64) + pos.fret));
      // Note on: delta=0, channel 1, note, velocity 100
      track.push(0x00, 0x90, midi, 0x64);
      // Note off: delta=EIGHTH ticks, channel 1, note, velocity 0
      track.push.apply(track, varLen(EIGHTH));
      track.push(0x80, midi, 0x00);
    });
  });

  // End of track (FF 2F)
  track.push(0x00, 0xFF, 0x2F, 0x00);

  // Assemble: MThd header + MTrk chunk
  var header = [
    0x4D, 0x54, 0x68, 0x64        // "MThd"
  ].concat(u32(6))                 // chunk length = 6
   .concat(u16(0))                 // format 0 = single track (widest compat)
   .concat(u16(1))                 // 1 track
   .concat(u16(TICKS));            // 480 ticks per quarter note

  var chunk = [
    0x4D, 0x54, 0x72, 0x6B        // "MTrk"
  ].concat(u32(track.length))      // byte length of track data
   .concat(track);

  return new Uint8Array(header.concat(chunk));
}

// Package ASCII tab + alphaTex + MusicXML into a ZIP and trigger download.
async function exportSectionZip(barGroups, baseName) {
  if (!barGroups || !barGroups.length) {
    showToast('No lick data to export — generate a section first.', 'warn', 3000);
    return false;
  }
  // JSZip is fetched on demand (see loadCdnLib) — it is only ever needed here
  // and in the .mxl / GP-container import paths, never to render the page.
  if (!window.JSZip) {
    try {
      await window.loadCdnLib('jszip');
    } catch (err) {
      console.error('[Export] JSZip failed to load.', err);
      showToast('ZIP library unavailable — check your connection.', 'error', 4000);
      return false;
    }
  }
  const zip   = new JSZip();
  const title = baseName.replace(/_/g, ' ');

  // Convert Uint8Array → binary string; JSZip {binary:true} is the most
  // reliable path for binary data across all JSZip 3.x environments.
  var _midiBytes = buildMidiFromBarGroups(barGroups, title, 120);
  var _midiBin   = Array.from(_midiBytes, function(b) { return String.fromCharCode(b); }).join('');

  zip.file(baseName + '_ascii.txt',  notesToTab(barGroups));
  zip.file(baseName + '.alphatex',   buildAlphaTexString(barGroups, title));
  zip.file(baseName + '.musicxml',   buildMusicXmlString(barGroups, title));
  zip.file(baseName + '.mid',        _midiBin, { binary: true });

  const blob = await zip.generateAsync({ type: 'blob' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url; a.download = baseName + '_tabs.zip';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return true;
}

// Populate section dropdown and show/hide the section panel
function updateSectionDropdown() {
  const panel = document.getElementById('sectionLickPanel');
  const sel   = document.getElementById('sectionSelect');
  const pre   = document.getElementById('sectionTabDisplay');
  const saveBtn = document.getElementById('sectionSaveTabBtn');
  if (!panel || !sel) return;

  const name = canonicalTuneTitle(tuneSel.value);
  const tune = SONGS[name];
  sel.innerHTML = '<option value="">— select section —</option>';
  if (pre) { pre.textContent = ''; pre.style.display = 'none'; }
  if (saveBtn) saveBtn.style.display = 'none';

  if (!tune) {
    panel.classList.add('is-disarmed'); panel.classList.remove('is-armed');
    return;
  }
  const sections = getSectionsForSong(tune);
  sections.forEach(function(s, i) {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = s.name + ' (bars ' + s.startBar + '\u2013' + s.endBar + ')';
    sel.appendChild(opt);
  });
  if (sections.length) {
    panel.classList.add('is-armed'); panel.classList.remove('is-disarmed');
  } else {
    panel.classList.add('is-disarmed'); panel.classList.remove('is-armed');
  }
}

/* ---- ResizeObserver for gravity arrows ---- */
function initFretboardResizeObserver() {
  const wrap = document.getElementById('fretboardWrap');
  if (!wrap || !window.ResizeObserver) return;
  if (fretboardResizeObserver) fretboardResizeObserver.disconnect();
  fretboardResizeObserver = new ResizeObserver(function() {
    if (showGravityArrows && resonanceModeEnabled) renderGravityArrows();
  });
  fretboardResizeObserver.observe(wrap);
}

const SVG_NS   = 'http://www.w3.org/2000/svg';
const _fretGrid = new Map(); // "engineString_fretNum" → <g.fret> element
const _pcIndex  = new Map(); // pitch-class (0-11) → [<g.fret> elements] for O(1) repaint by note

function buildFretboard() {
  const container = document.getElementById('fretboard');
  container.innerHTML = '';
  _fretGrid.clear();
  _pcIndex.clear();

  const FRETS      = 13;   // frets 0 (open) through 12
  const STRINGS    = 6;
  const STR_SPC    = 30;   // px between strings
  const FRET_SPC   = 58;   // px between fret lines
  const OPEN_SPC   = 38;   // px from left margin to nut (space for open strings)
  const ML = 42, MT = 22, MB = 38, MR = 16;
  const boardW = OPEN_SPC + FRET_SPC * FRETS;
  const W = ML + boardW + MR;
  const H = MT + STR_SPC * (STRINGS - 1) + MB;

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width',  '100%');
  // Responsive height comes from CSS (viewBox aspect ratio), never the SVG
  // presentation attribute: height="auto" is invalid and throws
  // "<svg> attribute height: Expected length, auto" on every render.
  svg.setAttribute('class',  'fb-svg');
  svg.setAttribute('role',   'img');
  svg.setAttribute('aria-label', 'Guitar fretboard');
  svg.style.display = 'block';
  svg.style.width   = '100%';
  svg.style.height  = 'auto';

  // ── Background ──────────────────────────────────────────────────────────
  const _bgDef = document.createElementNS(SVG_NS, 'defs');
  const _grad  = document.createElementNS(SVG_NS, 'linearGradient');
  _grad.setAttribute('id', 'fbWood'); _grad.setAttribute('x1','0%'); _grad.setAttribute('x2','100%');
  [['0%','#6b4423'],['40%','#5c3d1e'],['100%','#4a2e14']].forEach(([off,col]) => {
    const s = document.createElementNS(SVG_NS, 'stop');
    s.setAttribute('offset', off); s.setAttribute('stop-color', col); _grad.appendChild(s);
  });
  _bgDef.appendChild(_grad); svg.appendChild(_bgDef);
  const bg = document.createElementNS(SVG_NS, 'rect');
  bg.setAttribute('x','0'); bg.setAttribute('y','0');
  bg.setAttribute('width', W); bg.setAttribute('height', H);
  bg.setAttribute('fill', 'url(#fbWood)'); bg.setAttribute('rx','8');
  svg.appendChild(bg);

  // ── Nut ─────────────────────────────────────────────────────────────────
  const nutX = ML + OPEN_SPC;
  const nut = document.createElementNS(SVG_NS, 'rect');
  nut.setAttribute('x', nutX - 3); nut.setAttribute('y', MT);
  nut.setAttribute('width', 5); nut.setAttribute('height', STR_SPC * (STRINGS - 1));
  nut.setAttribute('fill', '#d4c8a0'); nut.setAttribute('rx', '1');
  svg.appendChild(nut);

  // ── Fret lines (1–12) ───────────────────────────────────────────────────
  for (let f = 1; f <= FRETS; f++) {
    const x = nutX + f * FRET_SPC;
    const fl = document.createElementNS(SVG_NS, 'rect');
    fl.setAttribute('x', x - 1); fl.setAttribute('y', MT);
    fl.setAttribute('width', 2); fl.setAttribute('height', STR_SPC * (STRINGS - 1));
    fl.setAttribute('fill', '#a08860'); fl.setAttribute('rx','1');
    svg.appendChild(fl);
  }

  // ── String lines ────────────────────────────────────────────────────────
  // STRING_NOTES[0]=high E (display row 0, top), STRING_NOTES[5]=low E (display row 5, bottom)
  const strokeW = [1.1, 1.4, 1.8, 2.2, 2.6, 3.1];
  STRING_NOTES.forEach((strNote, si) => {
    const y = MT + si * STR_SPC;
    const sl = document.createElementNS(SVG_NS, 'line');
    sl.setAttribute('x1', ML); sl.setAttribute('y1', y);
    sl.setAttribute('x2', ML + boardW); sl.setAttribute('y2', y);
    sl.setAttribute('stroke', '#c4a870'); sl.setAttribute('stroke-width', strokeW[si]);
    svg.appendChild(sl);
    // String name label at left
    const lbl = document.createElementNS(SVG_NS, 'text');
    lbl.setAttribute('x', ML - 6); lbl.setAttribute('y', y + 4);
    lbl.setAttribute('text-anchor', 'end'); lbl.setAttribute('fill', '#8a7060');
    lbl.setAttribute('font-size', '11'); lbl.setAttribute('font-weight', 'bold');
    lbl.setAttribute('font-family', 'sans-serif'); lbl.textContent = strNote;
    svg.appendChild(lbl);
  });

  // ── Position markers (dots below strings) ───────────────────────────────
  const dotY = MT + STR_SPC * (STRINGS - 1) + 14;
  [3, 5, 7, 9].forEach(f => {
    const cx = nutX + f * FRET_SPC - FRET_SPC / 2;
    const dot = document.createElementNS(SVG_NS, 'circle');
    dot.setAttribute('cx', cx); dot.setAttribute('cy', dotY);
    dot.setAttribute('r', '5'); dot.setAttribute('fill', '#7c5030');
    svg.appendChild(dot);
    const fn = document.createElementNS(SVG_NS, 'text');
    fn.setAttribute('x', cx); fn.setAttribute('y', dotY + 14);
    fn.setAttribute('text-anchor', 'middle'); fn.setAttribute('fill', '#6a5040');
    fn.setAttribute('font-size', '9'); fn.setAttribute('font-family', 'sans-serif');
    fn.textContent = f; svg.appendChild(fn);
  });
  // Double dot at fret 12
  const cx12 = nutX + 12 * FRET_SPC - FRET_SPC / 2;
  [-7, 7].forEach(dx => {
    const dot = document.createElementNS(SVG_NS, 'circle');
    dot.setAttribute('cx', cx12 + dx); dot.setAttribute('cy', dotY);
    dot.setAttribute('r', '4'); dot.setAttribute('fill', '#7c5030');
    svg.appendChild(dot);
  });
  const fn12 = document.createElementNS(SVG_NS, 'text');
  fn12.setAttribute('x', cx12); fn12.setAttribute('y', dotY + 14);
  fn12.setAttribute('text-anchor', 'middle'); fn12.setAttribute('fill', '#6a5040');
  fn12.setAttribute('font-size', '9'); fn12.setAttribute('font-family', 'sans-serif');
  fn12.textContent = '12'; svg.appendChild(fn12);

  // ── Fret cell groups ────────────────────────────────────────────────────
  // STRING_NOTES[si] is display row si; engine string = 6 - si
  STRING_NOTES.forEach((strNote, si) => {
    const engineString = 6 - si;
    const cy = MT + si * STR_SPC;

    for (let f = 0; f <= 12; f++) {
      const idx = (NOTE_IDX[strNote] + f) % 12;
      // Open strings: circle left of nut; fretted: between fret lines
      const cx = f === 0
        ? ML + OPEN_SPC / 2
        : nutX + f * FRET_SPC - FRET_SPC / 2;

      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'fret');
      g.dataset.idx  = idx;
      g.dataset.fp   = f;
      g.dataset.nf   = noteName(idx, true);
      g.dataset.ns   = noteName(idx, false);
      g.dataset.open = f === 0 ? strNote : '';

      const circle = document.createElementNS(SVG_NS, 'circle');
      circle.setAttribute('cx', cx); circle.setAttribute('cy', cy);
      circle.setAttribute('r', '13');
      circle.setAttribute('fill', 'transparent'); circle.setAttribute('stroke', 'none');
      g._circle = circle;

      const label = document.createElementNS(SVG_NS, 'text');
      label.setAttribute('x', cx); label.setAttribute('y', cy + 4);
      label.setAttribute('text-anchor', 'middle'); label.setAttribute('fill', '#fff');
      label.setAttribute('font-size', '10'); label.setAttribute('font-weight', 'bold');
      label.setAttribute('font-family', 'sans-serif');
      label.setAttribute('pointer-events', 'none');
      label.setAttribute('class', 'fret-label');
      // Open string: show note name as a dim indicator
      if (f === 0) { label.textContent = strNote; label.setAttribute('fill', '#6a5040'); }
      g._label = label;

      // Route g.textContent through the SVG text element.
      // The existing code uses "noteName\nlabel" two-line strings:
      // show only the interval label (second line) in the circle for clean visuals.
      Object.defineProperty(g, 'textContent', {
        get() { return label.textContent; },
        set(v) {
          label.textContent = '';
          const parts = String(v || '').split('\n').filter(p => p.trim());
          // Show interval label (2nd part if present, otherwise 1st)
          const display = parts.length >= 2 ? parts[1] : (parts[0] || '');
          label.textContent = display;
        },
        configurable: true
      });

      g.appendChild(circle); g.appendChild(label);
      svg.appendChild(g);

      // Register in O(1) lookup grid
      _fretGrid.set(`${engineString}_${f}`, g);
      // Also index by pitch-class so the pitch detector / fretboard repaint can
      // light cells by note without an O(F) document.querySelectorAll('.fret') scan.
      const _pc = parseInt(g.dataset.idx, 10);
      if (!isNaN(_pc)) {
        let bucket = _pcIndex.get(_pc);
        if (!bucket) { bucket = []; _pcIndex.set(_pc, bucket); }
        bucket.push(g);
      }
    }
  });

  container.appendChild(svg);
  // buildFretMarkers() is now a no-op (markers drawn inline above)
}

// LAYER 3 — Fret position markers (now drawn inline in SVG by buildFretboard)
function buildFretMarkers() {
  // no-op: markers are rendered directly inside the SVG fretboard
}

function clearFretboard() {
  // Clear lick step highlights before removing class refs
  clearLickStepHighlights();
  resonanceLickFretEls = [];
  _fretGrid.forEach(fr => {   // iterate cached grid (Map.forEach → value=<g.fret>); avoids a full-DOM .fret query
    fr.setAttribute('class', 'fret');
    if (fr._circle) {
      fr._circle.setAttribute('fill', 'transparent');
      fr._circle.setAttribute('stroke', 'none');
      fr._circle.setAttribute('opacity', '1');
    }
    if (fr._label) {
      fr._label.setAttribute('fill', fr.dataset.fp === '0' ? '#6a5040' : '#fff');
    }
    fr.textContent = fr.dataset.fp === '0' ? fr.dataset.open : '';
    fr.removeAttribute('aria-label');
    fr.removeAttribute('data-res-degree');
    fr.removeAttribute('data-pulse');
    delete fr.dataset.resDegree;
    delete fr.dataset.resGhost;
  });
  // Clear SVG arrows
  const svg = document.getElementById('gravityArrowsSvg');
  if (svg) { svg.innerHTML = ''; svg.setAttribute('width', 0); svg.setAttribute('height', 0); }
}

function updateFuncLegend() {
  const fl = document.getElementById('funcLegend');
  const gl = document.getElementById('guideToneLegend');
  const vl = document.getElementById('voiceLeadPanel');
  if (fl) fl.style.display = (fbMode === 'function')    ? 'flex'  : 'none';
  if (gl) gl.style.display = (fbMode === 'guide-tones') ? 'flex'  : 'none';
  if (vl && fbMode !== 'guide-tones') {
    vl.classList.add('is-disarmed'); vl.classList.remove('is-armed');
  }
}

// Guide tone intervals by chord quality [3rd, 7th] in semitones from root
const GT_IVLS = { maj7:[4,11], m7:[3,10], dom7:[4,10], halfdim:[3,10], dim:[3,9] };

function showFretboard(root, scaleName, chordSym) {
  setActiveScalePractice(null); // the visible fretboard is back to a lead-sheet bar
  clearFretboard();
  const fbEl = document.getElementById('fbSection');
  fbEl.classList.add('is-armed'); fbEl.classList.remove('is-disarmed');
  updateFuncLegend();
  const uf   = FLAT_KEYS.includes(root) || root.endsWith('b');
  const nKey = uf ? 'nf' : 'ns';
  let pattern, label;

  // Pre-compute guide tone intervals for this chord (used in both pattern + render)
  const _gtQuality            = normalizeChordQuality(chordSym);
  const [_gtThird, _gtSeventh]= GT_IVLS[_gtQuality] || [4, 10];

  if (fbMode === 'chord') {
    if (/Δ|maj7/i.test(chordSym))     { pattern=[0,4,7,11]; label=`${root} Maj7 — Chord Tones`; }
    else if (/m7b5|ø/.test(chordSym)) { pattern=[0,3,6,10]; label=`${root} m7♭5 — Chord Tones`; }
    else if (/dim/.test(chordSym))    { pattern=[0,3,6,9];  label=`${root} dim — Chord Tones`; }
    else if (/m7/.test(chordSym))     { pattern=[0,3,7,10]; label=`${root} m7 — Chord Tones`; }
    else                               { pattern=[0,4,7,10]; label=`${root} Dom7 — Chord Tones`; }
  } else if (fbMode === 'guide-tones') {
    pattern = [0, _gtThird, _gtSeventh];
    label   = `${root} Guide Tones  ·  3rd & 7th  ·  Voice Leading Mode`;
  } else {
    const sk = scaleName.split('/')[0].trim();
    pattern = SCALE_IVS[sk] || SCALE_IVS['Mixolydian'];
    label = fbMode === 'function'
      ? `${root} ${sk} — Functional Harmony`
      : `${root} ${sk} — Full Scale`;
  }
  document.getElementById('fbTitle').textContent = label;

  const ri  = NOTE_IDX[root] % 12;
  const tgt = new Set(pattern.map(i => (ri + i) % 12));

  _fretGrid.forEach(fr => {   // iterate cached grid (Map.forEach → value=<g.fret>); avoids a full-DOM .fret query
    const idx = parseInt(fr.dataset.idx, 10);
    if (isNaN(idx) || !tgt.has(idx)) return;
    const iv      = (idx - ri + 12) % 12;
    const noteTxt = fr.dataset[nKey] || fr.dataset.nf;
    fr.classList.add('hl');

    if (fbMode === 'guide-tones') {
      if (iv === _gtThird) {
        if (fr._circle) fr._circle.setAttribute('fill', '#3d006e');
        if (fr._label)  fr._label.setAttribute('fill', '#e040fb');
        fr.textContent      = noteTxt + '\n3';
      } else if (iv === _gtSeventh) {
        if (fr._circle) fr._circle.setAttribute('fill', '#00363a');
        if (fr._label)  fr._label.setAttribute('fill', '#26c6da');
        fr.textContent      = noteTxt + '\n7';
      } else { // root — ghost reference
        if (fr._circle) fr._circle.setAttribute('fill', 'rgba(255,152,0,0.35)');
        if (fr._label)  fr._label.setAttribute('fill', '#ff9800');
        fr.textContent      = noteTxt + '\nR';
      }
      if (iv === 0) fr.classList.add('rt');
    } else if (fbMode === 'function') {
      const fc = FUNC_CLASS[iv] || 'other';
      fr.textContent = noteTxt + '\n' + FUNC_LABEL[iv];
      if (fr._circle) fr._circle.setAttribute('fill', FUNC_COLORS[fc]);
      if (fr._label)  fr._label.setAttribute('fill', '#000');
      if (iv === 0) fr.classList.add('rt');
    } else {
      const iNm    = INT_NAMES[iv];
      const degree = intervalDegree(iv);
      fr.textContent = noteTxt + '\n' + `${degree} (${INT_NUMERIC[iv] || degree})`;
      if (fr._circle) fr._circle.setAttribute('fill', INT_COLORS[iNm] || '#4caf50');
      if (fr._label)  fr._label.setAttribute('fill', '#000');
      if (iv === 0) fr.classList.add('rt');
    }
  });

  // Ghost markers: previous chord's guide tone positions (guide-tones mode only)
  if (fbMode === 'guide-tones' && prevBarData && prevBarData.root) {
    const prevQ               = normalizeChordQuality(prevBarData.chord || '');
    const [pThird, pSeventh]  = GT_IVLS[prevQ] || [4, 10];
    const prevRI              = NOTE_IDX[prevBarData.root] || 0;
    const prevGT              = new Set([(prevRI + pThird) % 12, (prevRI + pSeventh) % 12]);
    const prevUF              = FLAT_KEYS.includes(prevBarData.root) || prevBarData.root.endsWith('b');
    _fretGrid.forEach(fr => {   // iterate cached grid (Map.forEach → value=<g.fret>); avoids a full-DOM .fret query
      const idx = parseInt(fr.dataset.idx, 10);
      if (isNaN(idx) || fr.classList.contains('hl') || !prevGT.has(idx)) return;
      fr.classList.add('gt-ghost');
      fr.textContent = (fr.dataset[prevUF ? 'nf' : 'ns'] || fr.dataset.nf) + '\n←';
    });
  }

  // ── Look-ahead: next bar's guide tones ──
  if (showLookAhead && nextBarData && nextBarData.root) {
    const nq = normalizeChordQuality(nextBarData.chord || '');
    const [n3, n7] = GT_IVLS[nq] || [4, 10];
    const nRI = NOTE_IDX[nextBarData.root] || 0;
    const nextGT = new Set([(nRI + n3) % 12, (nRI + n7) % 12]);
    const nUF = FLAT_KEYS.includes(nextBarData.root) || nextBarData.root.endsWith('b');
    _fretGrid.forEach(fr => {
      const idx = parseInt(fr.dataset.idx, 10);
      if (isNaN(idx) || fr.classList.contains('hl') || fr.classList.contains('gt-ghost') || !nextGT.has(idx)) return;
      fr.classList.add('gt-next');
      fr.textContent = (fr.dataset[nUF ? 'nf' : 'ns'] || fr.dataset.nf) + '\n→';
    });
  }

  // Apply resonance overlays if mode is active
  if (resonanceModeEnabled) applyResonanceOverlays(root, scaleName);

  // Update voice leading panel when in guide-tones mode
  if (fbMode === 'guide-tones') updateVoiceLeadingPanel(root, chordSym, _gtThird, _gtSeventh);
}

// Preserve the source scale's chromatic spelling for interval labels. A Major
// Bebop G# is #5, while an Ab in Harmonic Minor is b6 at the same fret.
const LIBRARY_INTERVAL_NAMES = {
  C:'R', 'C#':'#1', Db:'b2', D:'2', 'D#':'#2', Eb:'b3', E:'3', F:'4',
  'F#':'#4', Gb:'b5', G:'5', 'G#':'#5', Ab:'b6', A:'6', 'A#':'#6', Bb:'b7', B:'7'
};

// Scale Library fretboard display — notes and function relative to selected key
function showLibraryScale(scaleName, noteNames, rootName) {
  setActiveScalePractice({ name: scaleName, root: rootName,
    pcs: new Set(noteNames.map(n => NOTE_IDX[n])) });
  clearFretboard();
  const fbLib = document.getElementById('fbSection');
  fbLib.classList.add('is-armed'); fbLib.classList.remove('is-disarmed');
  document.getElementById('funcLegend').style.display = 'flex';
  const labelName = { notes: 'Note names', intervals: 'Intervals', steps: 'Scale steps' }[libraryLabelMode];
  document.getElementById('fbTitle').textContent = `📖 ${rootName} ${scaleName} — ${labelName}`;
  const rootIdx = NOTE_IDX[rootName] || 0;
  const noteSet = new Set(noteNames.map(n => (NOTE_IDX[n] + 12) % 12));
  const noteByPc = new Map(noteNames.map(n => [NOTE_IDX[n], n]));
  const steps = new Map(noteNames.map((n, i) => [NOTE_IDX[n], i + 1]));
  const catalogScale = typeof SCALE_LIBRARY === 'undefined' ? null
    : Object.values(SCALE_LIBRARY).flat().find(sc => sc.name === scaleName);
  const source = catalogScale || { root: rootName, notes: noteNames };
  const intervalLabels = new Map(source.notes.map(n => [
    (NOTE_IDX[n] - NOTE_IDX[source.root] + rootIdx + 12) % 12,
    LIBRARY_INTERVAL_NAMES[n]
  ]));
  const useFlats = FLAT_KEYS.includes(rootName) || rootName.endsWith('b');
  _fretGrid.forEach(fr => {   // iterate cached grid (Map.forEach → value=<g.fret>); avoids a full-DOM .fret query
    const idx = parseInt(fr.dataset.idx, 10);
    if (isNaN(idx) || !noteSet.has(idx)) return;
    const iv = (idx - rootIdx + 12) % 12;
    const fc = FUNC_CLASS[iv] || 'other';
    fr.classList.add('hl');
    const degree = intervalDegree(iv);
    const name = noteByPc.get(idx) || fr.dataset[useFlats ? 'nf' : 'ns'];
    const interval = intervalLabels.get(idx) || INT_NUMERIC[iv] || degree;
    fr.textContent = libraryLabelMode === 'intervals' ? interval
      : libraryLabelMode === 'steps' ? String(steps.get(idx)) : name;
    fr.setAttribute('aria-label', `${name}, interval ${interval}, step ${steps.get(idx)}`);
    if (fr._circle) fr._circle.setAttribute('fill', FUNC_COLORS[fc]);
    if (fr._label)  fr._label.setAttribute('fill', '#000');
    if (iv === 0) fr.classList.add('rt');
  });
}

/* ============================================================
   LAYER 4 — BEBOP SCALE LIBRARY
============================================================ */
const SCALE_LIBRARY = {
  "Bebop Scales":[
    {name:"Major Bebop",         notes:["C","D","E","F","G","G#","A","B"],       root:"C"},
    {name:"Dominant Bebop",      notes:["C","D","E","F","G","A","Bb","B"],       root:"C"},
    {name:"Minor Bebop",         notes:["C","D","Eb","E","F","G","A","Bb"],      root:"C"},
    {name:"Dorian Bebop",        notes:["C","D","Eb","E","F","G","A","Bb"],      root:"C"},
    {name:"Harmonic Minor Bebop",notes:["C","D","Eb","F","G","Ab","A","B"],      root:"C"}
  ],
  "Diatonic Modes":[
    {name:"Ionian (Major)",       notes:["C","D","E","F","G","A","B"],            root:"C"},
    {name:"Dorian",               notes:["C","D","Eb","F","G","A","Bb"],          root:"C"},
    {name:"Phrygian",             notes:["C","Db","Eb","F","G","Ab","Bb"],        root:"C"},
    {name:"Lydian",               notes:["C","D","E","F#","G","A","B"],           root:"C"},
    {name:"Mixolydian",           notes:["C","D","E","F","G","A","Bb"],           root:"C"},
    {name:"Aeolian (Nat. Minor)", notes:["C","D","Eb","F","G","Ab","Bb"],         root:"C"},
    {name:"Locrian",              notes:["C","Db","Eb","F","Gb","Ab","Bb"],       root:"C"}
  ],
  "Harmonic Minor & Modes":[
    {name:"Harmonic Minor",       notes:["C","D","Eb","F","G","Ab","B"],          root:"C"},
    {name:"Locrian ♮6",          notes:["C","Db","Eb","F","Gb","A","Bb"],        root:"C"},
    {name:"Ionian #5",            notes:["C","D","E","F","G#","A","B"],           root:"C"},
    {name:"Dorian #4",            notes:["C","D","Eb","F#","G","A","Bb"],         root:"C"},
    {name:"Phrygian Dominant",    notes:["C","Db","E","F","G","Ab","Bb"],         root:"C"},
    {name:"Lydian #2",            notes:["C","D#","E","F#","G","A","B"],          root:"C"},
    {name:"Altered Diminished",   notes:["C","Db","Eb","E","Gb","Ab","A"],        root:"C"}
  ],
  "Altered & Jazz Scales":[
    {name:"Altered (Superlocrian)",notes:["C","Db","Eb","E","Gb","Ab","Bb"],      root:"C"},
    {name:"Whole Tone",            notes:["C","D","E","F#","G#","A#"],            root:"C"},
    {name:"Diminished (H-W)",      notes:["C","Db","Eb","E","F#","G","A","Bb"],  root:"C"},
    {name:"Diminished (W-H)",      notes:["C","D","Eb","F","Gb","Ab","A","B"],   root:"C"},
    {name:"Lydian Dominant",       notes:["C","D","E","F#","G","A","Bb"],         root:"C"},
    {name:"Melodic Minor",         notes:["C","D","Eb","F","G","A","B"],          root:"C"}
  ]
};

// The catalog stores C-reference notes; keep the same interval order in every
// key, including its chromatic bebop passing notes and enharmonic root choices.
function transposeLibraryNotes(scale, targetRoot) {
  const semitones = (NOTE_IDX[targetRoot] - NOTE_IDX[scale.root] + 12) % 12;
  const useFlats = FLAT_KEYS.includes(targetRoot) || targetRoot.endsWith('b');
  const letters = 'CDEFGAB';
  const letterShift = (letters.indexOf(targetRoot[0]) - letters.indexOf(scale.root[0]) + 7) % 7;
  return scale.notes.map(n => {
    const pc = (NOTE_IDX[n] + semitones) % 12;
    const letter = letters[(letters.indexOf(n[0]) + letterShift) % 7];
    const delta = (pc - NOTE_IDX[letter] + 18) % 12 - 6;
    const spelled = delta === 0 ? letter : delta === 1 ? letter + '#' : delta === -1 ? letter + 'b' : null;
    // Extreme keys can require double accidentals. Prefer a short playable
    // chromatic spelling in those cases; NOTE_IDX still supplies the pitch.
    return spelled && NOTE_IDX[spelled] === pc ? spelled : noteName(pc, useFlats);
  });
}

function buildScaleLibrary() {
  const grid = document.getElementById('libGrid');
  const keySelect = document.getElementById('libraryKey');
  const root = () => keySelect?.value || 'C';
  const entries = [];
  let selected = null;
  grid.innerHTML = '';
  Object.entries(SCALE_LIBRARY).forEach(([catName, scales]) => {
    const cat = document.createElement('div'); cat.className = 'lib-cat';
    const title = document.createElement('div'); title.className = 'lib-cat-title';
    title.textContent = catName; cat.appendChild(title);
    scales.forEach(sc => {
      const item = document.createElement('button'); item.type = 'button';
      item.className = 'lib-item'; item.setAttribute('aria-pressed', 'false');
      const nm   = document.createElement('div'); nm.className = 'lib-name'; nm.textContent = sc.name;
      const nts  = document.createElement('div'); nts.className = 'lib-notes';
      nts.textContent = transposeLibraryNotes(sc, root()).join(' - ');
      const ivs = document.createElement('div'); ivs.className = 'lib-ivs';
      ivs.textContent = `Intervals: ${sc.notes.map(n => intervalDegree((NOTE_IDX[n] - NOTE_IDX[sc.root] + 12) % 12)).join(' - ')}`;
      item.append(nm, nts, ivs);
      item.addEventListener('click', () => {
        document.querySelectorAll('.lib-item.lib-active').forEach(el => {
          el.classList.remove('lib-active'); el.setAttribute('aria-pressed', 'false');
        });
        item.classList.add('lib-active'); item.setAttribute('aria-pressed', 'true');
        selected = sc;
        const notes = transposeLibraryNotes(sc, root());
        // showLibraryScale clears and repaints the cached fretboard cells.
        // Rebuilding the entire SVG on every tap was unnecessary on mobile.
        showLibraryScale(sc.name, notes, root());
        playLibraryScale(notes, root());
        // Scroll fretboard into view
        document.getElementById('fbSection').scrollIntoView({behavior:'smooth',block:'nearest'});
      });
      entries.push({ sc, nts });
      cat.appendChild(item);
    });
    grid.appendChild(cat);
  });
  keySelect?.addEventListener('change', () => {
    for (const { sc, nts } of entries) nts.textContent = transposeLibraryNotes(sc, root()).join(' - ');
    if (selected) showLibraryScale(selected.name, transposeLibraryNotes(selected, root()), root());
  });
  document.querySelectorAll('.lib-label-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!['notes', 'intervals', 'steps'].includes(btn.dataset.libLabel)) return;
      libraryLabelMode = btn.dataset.libLabel;
      document.querySelectorAll('.lib-label-btn').forEach(other => {
        const active = other === btn;
        other.classList.toggle('lib-view-active', active);
        other.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (selected) showLibraryScale(selected.name, transposeLibraryNotes(selected, root()), root());
    });
  });
}

/* ============================================================
   LEAD SHEET RENDERER
============================================================ */
function diffBadge(d) {
  if (!d) return '';
  const cls = d === 'Beginner' ? 'diff-b' : d === 'Intermediate' ? 'diff-i' : 'diff-a';
  return `<span class="${cls}">${d.charAt(0)}</span>`;
}

function renderLeadSheet(tuneName, targetKey) {
  const canonicalName = canonicalTuneTitle(tuneName);
  const tune = SONGS[canonicalName];
  if (!tune) return;
  stopPlayback();
  stopResonanceLick(); // ST4: cancel in-flight lick timers — they reference fret cells we're about to rebuild
  lastBarData = null;
  setActiveScalePractice(null);
  const fbHide = document.getElementById('fbSection');
  fbHide.classList.add('is-disarmed'); fbHide.classList.remove('is-armed');
  document.getElementById('funcLegend').style.display = 'none';

  const sheet = document.getElementById('sheet');
  sheet.innerHTML = '';

  const hdr = document.createElement('div'); hdr.className = 'tune-header';
  // escapeHtml on canonicalName/targetKey: imported tunes carry attacker-controlled names.
  hdr.innerHTML = `${escapeHtml(canonicalName)} &nbsp;—&nbsp; Key of ${escapeHtml(targetKey)} &nbsp;${diffBadge(tune.difficulty)}`;
  sheet.appendChild(hdr);

  const meta = document.createElement('div'); meta.className = 'tune-meta';
  meta.innerHTML = [['Form',tune.form],['Bars',tune.bars],['Structure',tune.structure],
    ['Style',tune.style],['Original Key',tune.key]].map(([l,v]) =>
    `<div class="meta-item"><span class="meta-lbl">${escapeHtml(l)}</span><span class="meta-val">${escapeHtml(v)}</span></div>`).join('');
  sheet.appendChild(meta);

  let bn = 1;
  tune.progression.forEach((row, ri) => {
    const lbl = getSectionLabel(tune.form, ri);
    if (lbl) { const ld = document.createElement('div'); ld.className = 'section-label'; ld.textContent = lbl; sheet.appendChild(ld); }
    const rowDiv = document.createElement('div'); rowDiv.className = 'row';
    row.forEach(obj => {
      const t = transposeChord(obj, tune.key, targetKey);
      const bar = document.createElement('div'); bar.className = 'bar';
      bar.dataset.root  = t.chord.match(/^([A-G][b#]?)/)?.[1] || 'C';
      bar.dataset.scale = t.scale;
      bar.dataset.chord = t.chord;
      bar.dataset.roman = t.roman;
      bar.dataset.section = lbl || '';
      bar.tabIndex = 0;
      bar.setAttribute('role', 'button');
      bar.setAttribute('aria-label', `Bar ${bn}: ${t.chord}, ${t.roman}, suggested scale ${t.scale}`);
      const num = document.createElement('div'); num.className = 'bar-number'; num.textContent = bn++;
      const ch  = document.createElement('div'); ch.className  = 'chord'; ch.textContent = t.chord;
      ch.tabIndex = 0;
      ch.setAttribute('role', 'button');
      ch.setAttribute('aria-label', `Open guitar voicings for ${t.chord}`);
      const ro  = document.createElement('div'); ro.className  = 'roman'; ro.textContent = t.roman;
      const sc  = document.createElement('div');
      sc.className = showScales ? 'scale-sug' : 'scale-sug hidden'; sc.textContent = t.scale;
      bar.append(num, ch, ro, sc);
      const selectBar = () => {
        if (isPlaying) {
          const allBars = Array.from(document.querySelectorAll('#sheet .bar'));
          playIdx = allBars.indexOf(bar);
        }
        document.querySelectorAll('.bar.active').forEach(b => b.classList.remove('active'));
        bar.classList.add('active');
        const { root, scale, chord } = bar.dataset;
        prevBarData = lastBarData; // capture previous for voice leading
        lastBarData = { root, scale, chord };
        // ST2 error boundary: a malformed chord (e.g. from an import) must not
        // leave the UI half-updated or break audio for the rest of the tune.
        try {
          // Audio mode toggle determines what plays on click
          if (audioMode === 'voicing') playChordVoicing(root, chord);
          else playScaleRun(root, scale);
          showFretboard(root, scale, chord);
          updateChordScaleAnalysis(bar);
        } catch (err) {
          console.error('Bar selection failed:', err);
          if (typeof showToast === 'function') showToast('Could not render this bar — see console.', 'error');
        }
      };
      bar.addEventListener('click', selectBar);
      ch.addEventListener('click', e => {
        e.stopPropagation();
        openChordVoicingsForSymbol(t.chord, ch);
      });
      ch.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          openChordVoicingsForSymbol(t.chord, ch);
        }
      });
      bar.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectBar();
        }
      });
      rowDiv.appendChild(bar);
    });
    sheet.appendChild(rowDiv);
  });
  applyPatternHighlights();
}

/* ============================================================
   PLAYBACK ENGINE (v6.0 preserved — always plays chord voicings)
============================================================ */
const loopSection = { enabled:false, startBar:null, endBar:null, currentLoop:0, maxLoops:Infinity };
let isPlaying = false, loopEnabled = false, playTimer = null, playIdx = 0;
let tempoTrainerEnabled = false, metronomeEnabled = false;
let currentTrainerTier = 0;
const tempoTrainerTiers = [80,120,160];

// ── v7.4 Real-Time Enhancement State ──────────────────────────────────
let _ramp = null;
let _lastPassClean = true;
let _barMask = null;
let _silentMode = 'off';
let nextBarData = null;
let showLookAhead = false;
let modulateEnabled = false;
let _keyStep = 0;
let _crState = 0; // 0=IDLE, 1=CALLING, 2=LISTENING, 3=JUDGING
let _crMatcher = null;
let _crSpeed = 1.0;
let _crEnabled = false;
let _crTimer = null;
let _barGrades = []; // pitch grades for current bar

const MOD_CYCLES = {
  fourths:  ['C','F','Bb','Eb','Ab','Db','Gb','B','E','A','D','G'],
  minor3rd: ['C','Eb','Gb','A'],
  halfStep: ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'],
  random:   null
};

function normalizeChordQuality(chordSym) {
  if (/m7b5|ø/.test(chordSym)) return 'halfdim';
  if (/dim/.test(chordSym)) return 'dim';
  if (/Δ|maj7/i.test(chordSym)) return 'maj7';
  if (/m7/.test(chordSym)) return 'm7';
  return 'dom7';
}

// Returns voice-leading type between two pitch classes (mod 12)
function calcVoiceLeading(fromPc, toPc) {
  const diff = ((toPc - fromPc) % 12 + 12) % 12;
  const min  = Math.min(diff, 12 - diff); // smallest semitone distance
  if (min === 0) return 'ct';  // common tone
  if (min === 1) return 'hs';  // half step
  if (min === 2) return 'ws';  // whole step
  return 'ls';                 // larger skip
}

// Render the voice-leading panel for the currently selected chord
function updateVoiceLeadingPanel(root, chordSym, third, seventh) {
  const panel = document.getElementById('voiceLeadPanel');
  const tonesRow = document.getElementById('vlTonesRow');
  const motionSec = document.getElementById('vlMotionSection');
  const chordLabel = document.getElementById('vlChordLabel');
  if (!panel || !tonesRow || !motionSec) return;

  const ri = NOTE_IDX[root] || 0;
  const thirdPc  = (ri + third)   % 12;
  const sevPc    = (ri + seventh) % 12;
  const uf       = FLAT_KEYS.includes(root) || root.endsWith('b');
  const noteArr  = uf ? FLAT_NAMES : SHARP_NAMES;

  chordLabel.textContent = chordSym;

  // Display current chord's guide tones
  tonesRow.innerHTML = `
    <span class="vl-gt-pill vl-third">3rd: <strong>${noteArr[thirdPc]}</strong></span>
    <span class="vl-gt-pill vl-seventh">7th: <strong>${noteArr[sevPc]}</strong></span>
  `;

  // Voice leading from previous chord
  if (prevBarData && prevBarData.root) {
    const pRi  = NOTE_IDX[prevBarData.root] || 0;
    const pQ   = normalizeChordQuality(prevBarData.chord || '');
    const [pT, pS] = GT_IVLS[pQ] || [4, 10];
    const pThirdPc = (pRi + pT) % 12;
    const pSevPc   = (pRi + pS) % 12;
    const pNoteArr = (FLAT_KEYS.includes(prevBarData.root) || prevBarData.root.endsWith('b')) ? FLAT_NAMES : SHARP_NAMES;

    const vlT = calcVoiceLeading(pThirdPc, thirdPc);
    const vlS = calcVoiceLeading(pSevPc,   sevPc);

    const TAG = { ct:'Common Tone', hs:'Half Step', ws:'Whole Step', ls:'Skip' };
    const prevChordLabel = prevBarData.chord || '?';

    motionSec.innerHTML = `
      <div class="vl-motion-row">
        <span class="vl-from-label">${prevChordLabel}</span>
        <span class="vl-arrow">→</span>
        <span class="vl-to-label">${chordSym}</span>
      </div>
      <div class="vl-motion-details">
        <span class="vl-motion-item">
          <span class="vl-dot vl-third-dot"></span>
          3rd: ${pNoteArr[pThirdPc]} → ${noteArr[thirdPc]}
          <span class="vl-tag vl-tag-${vlT}">${TAG[vlT]}</span>
        </span>
        <span class="vl-motion-item">
          <span class="vl-dot vl-seventh-dot"></span>
          7th: ${pNoteArr[pSevPc]} → ${noteArr[sevPc]}
          <span class="vl-tag vl-tag-${vlS}">${TAG[vlS]}</span>
        </span>
      </div>
    `;
  } else {
    motionSec.innerHTML = '<p class="vl-hint">← Click adjacent chords to see voice leading motion</p>';
  }

  panel.classList.add('is-armed'); panel.classList.remove('is-disarmed');
}

function updateChordScaleAnalysis(bar) {
  if (!bar) return;
  const chord = bar.dataset.chord || '';
  const quality = normalizeChordQuality(chord);
  const guide = CHORD_SCALE_GUIDE[quality] || CHORD_SCALE_GUIDE.dom7;
  const chordEl = document.getElementById('analysisChord');
  const scalesEl = document.getElementById('analysisScales');
  const notesEl = document.getElementById('analysisNotes');
  const tensionEl = document.getElementById('analysisTension');
  chordEl.textContent = `Chord: ${chord} (${quality})`;
  scalesEl.textContent = `Compatible scales: ${guide.primary.join(', ')} | options: ${guide.alternate.join(', ')}`;
  notesEl.innerHTML = `<span class="analysis-chip chip-color">Color tones: ${guide.color.join(', ')}</span><span class="analysis-chip chip-avoid">Avoid: ${guide.avoid.join(', ')}</span>`;
  tensionEl.innerHTML = `<span class="analysis-chip chip-tension">Tensions: ${guide.tension.join(', ')}</span> ${guide.resolution}`;
}

function detectPatterns(progressionBars) {
  const patterns = { iivi: new Set(), turnaround: new Set(), tritone: new Set() };
  for (let i = 0; i < progressionBars.length - 2; i++) {
    const a = progressionBars[i].dataset.roman || '';
    const b = progressionBars[i + 1].dataset.roman || '';
    const c = progressionBars[i + 2].dataset.roman || '';
    if (/ii/i.test(a) && /^V/i.test(b) && /^I/i.test(c)) [i, i+1, i+2].forEach(v => patterns.iivi.add(v));
  }
  for (let i = 0; i < progressionBars.length - 3; i++) {
    const seq = progressionBars.slice(i, i + 4).map(b => b.dataset.roman || '').join('|');
    if (/I.*VI.*ii.*V/i.test(seq)) [i, i+1, i+2, i+3].forEach(v => patterns.turnaround.add(v));
  }
  for (let i = 1; i < progressionBars.length; i++) {
    const prev = progressionBars[i - 1].dataset.root;
    const curr = progressionBars[i].dataset.root;
    if (prev && curr) {
      const iv = (NOTE_IDX[curr] - NOTE_IDX[prev] + 12) % 12;
      if (iv === 6) { patterns.tritone.add(i - 1); patterns.tritone.add(i); }
    }
  }
  return patterns;
}

function applyPatternHighlights() {
  const bars = Array.from(document.querySelectorAll('#sheet .bar'));
  bars.forEach(b => b.classList.remove('pattern-iivi','pattern-turnaround','pattern-tritone'));
  const patterns = detectPatterns(bars);
  patterns.iivi.forEach(i => bars[i]?.classList.add('pattern-iivi'));
  patterns.turnaround.forEach(i => bars[i]?.classList.add('pattern-turnaround'));
  patterns.tritone.forEach(i => bars[i]?.classList.add('pattern-tritone'));
}

function playMetronomeClick() {
  if (!metronomeEnabled) return;
  const metroEl = document.getElementById('metroIndicator');
  metroEl.classList.add('active','flash');
  setTimeout(() => metroEl.classList.remove('flash'), 100);
  const ctx = audioContext;
  if (!ctx) { console.warn('[Metronome] AudioContext not ready — tap screen to enable audio.'); return; }
  ctx.resume().then(() => {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'square'; osc.frequency.value = 1200;
    osc.connect(gain); gain.connect(getMasterBus(ctx));
    const t0 = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.08, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.08);
    osc.start(t0); osc.stop(t0 + 0.09);
  }).catch(e => console.warn('[Metronome] resume error:', e));
}

function updatePlaybackProgress(current, total) {
  const pct = total ? Math.max(0, Math.min(100, (current / total) * 100)) : 0;
  document.getElementById('playbackProgressFill').style.width = `${pct}%`;
}

function resolveLoopRange(bars) {
  const mode = document.getElementById('loopTargetSel').value;
  if (mode === 'bars') {
    const s = Math.max(1, parseInt(document.getElementById('loopStart').value) || 1);
    const e = Math.min(bars.length, parseInt(document.getElementById('loopEnd').value) || bars.length);
    return { start: Math.min(s,e) - 1, end: Math.max(s,e) - 1 };
  }
  if (mode === 'sectionA') {
    const idx = bars.findIndex(b => (b.dataset.section || '').startsWith('§ A'));
    if (idx === -1) return { start: 0, end: bars.length - 1 };
    const end = bars.findIndex((b,i) => i > idx && !(b.dataset.section || '').startsWith('§ A'));
    return { start: idx, end: (end === -1 ? bars.length : end) - 1 };
  }
  if (mode === 'sectionB') {
    const idx = bars.findIndex(b => /B|Bridge/.test(b.dataset.section || ''));
    if (idx >= 0) {
      const end = bars.findIndex((b,i) => i > idx && /§ A/.test(b.dataset.section || ''));
      return { start: idx, end: (end === -1 ? bars.length : end) - 1 };
    }
  }
  return { start: 0, end: bars.length - 1 };
}

function stopPlayback() {
  isPlaying = false;
  if (playTimer) { clearTimeout(playTimer); playTimer = null; }
  document.querySelectorAll('#sheet .bar.playing').forEach(b => b.classList.remove('playing'));
  document.querySelectorAll('#sheet .bar.loop-target').forEach(b => b.classList.remove('loop-target'));
  document.querySelectorAll('#sheet .bar.bar-muted').forEach(b => b.classList.remove('bar-muted'));
  document.querySelectorAll('#sheet .bar.bar-beat').forEach(b => b.classList.remove('bar-beat'));
  document.getElementById('playStatus').textContent = 'Stopped';
  document.getElementById('playBtn').textContent = '▶ Play';
  window.reportTransportState?.(false, 'learn');
  updatePlaybackProgress(0, 1);
  _ramp = null;
  _barMask = null;
  nextBarData = null;
  _barGrades = [];
  _bbPrevBassMidi = null;
  _bbPrevCompTop  = null;
}

async function runCountIn(beats, bpm) {
  for (let i = 0; i < beats; i++) {
    if (!isPlaying) return false;
    playMetronomeClick();
    document.getElementById('playStatus').textContent = `Count-in ${i + 1}/${beats}`;
    await new Promise(r => setTimeout(r, 60000 / bpm));
  }
  return true;
}

async function startPlayback() {
  let bars = Array.from(document.querySelectorAll('#sheet .bar'));
  if (!bars.length) { document.getElementById('playStatus').textContent = 'Generate a lead sheet first.'; return; }
  const audioEnabled = await enableAudio();
  if (!audioEnabled) {
    document.getElementById('playStatus').textContent = 'Audio is blocked until a user gesture enables it.';
    return;
  }
  const bpmInput = document.getElementById('bpmInput');
  if (tempoTrainerEnabled) {
    currentTrainerTier = 0;
    bpmInput.value = tempoTrainerTiers[currentTrainerTier];
  }
  stopResonanceLick(); // ST4: don't let a still-running standalone/auto lick overlap the sequencer
  isPlaying = true; playIdx = 0;
  loopSection.currentLoop = 0;
  _lastPassClean = true;
  _barGrades = [];
  _keyStep = 0;
  // Bebop groove: reset voice-leading state; seed once per session for variety.
  _bbPrevBassMidi = null;
  _bbPrevCompTop  = null;
  _bbBarCounter   = 0;
  _bbSeed         = (Date.now() >>> 0);

  // ── Tempo Ramp: init if enabled ──
  const rampBtn = document.getElementById('tempoRampBtn');
  if (rampBtn && rampBtn.getAttribute('aria-pressed') === 'true' && loopEnabled && typeof TempoRamp !== 'undefined') {
    const rCfg = {
      start:  parseInt(document.getElementById('rampStart').value) || 80,
      target: parseInt(document.getElementById('rampTarget').value) || 200,
      step:   parseInt(document.getElementById('rampStep').value) || 4,
      passesPerStep: parseInt(document.getElementById('rampPasses').value) || 2
    };
    _ramp = TempoRamp.createRamp(rCfg);
    bpmInput.value = rCfg.start;
    document.getElementById('gtBpm').value = rCfg.start;
  } else {
    _ramp = null;
  }

  // ── Silent Bars: build initial mask ──
  _silentMode = (document.getElementById('silentBarMode') || {}).value || 'off';
  if (_silentMode !== 'off' && typeof SilentBars !== 'undefined') {
    _barMask = SilentBars.buildMask(bars.length, _silentMode, 0.4, 0);
  } else {
    _barMask = null;
  }
  document.getElementById('playBtn').textContent = '⏸ Pause';
  window.reportTransportState?.(true, 'learn');
  const { start, end } = resolveLoopRange(bars);
  loopSection.startBar = start;
  loopSection.endBar = end;
  bars.forEach((b, i) => {
    b.classList.toggle('loop-target', loopEnabled && i >= start && i <= end);
  });
  if (!(await runCountIn(Math.max(0, parseInt(document.getElementById('countInInput').value) || 0), parseInt(bpmInput.value) || 120))) return;
  playIdx = loopEnabled ? start : 0;
  function tick() {
    if (!isPlaying) return;
    bars.forEach(b => { b.classList.remove('playing'); b.classList.remove('bar-beat'); });
    const loopEnd = loopEnabled ? loopSection.endBar : bars.length - 1;
    if (playIdx > loopEnd) {
      if (loopEnabled) {
        playIdx = loopSection.startBar;
        loopSection.currentLoop++;
        // ── Tempo Ramp: advance BPM on each loop pass ──
        if (_ramp) {
          const r = _ramp.pass(_lastPassClean);
          document.getElementById('bpmInput').value = r.bpm;
          document.getElementById('gtBpm').value    = r.bpm;
          if (r.event === 'advance') showToast('↑ ' + r.bpm + ' BPM', 'info', 900);
          if (r.event === 'target')  showToast('✓ ' + r.bpm + ' BPM — target hit', 'success');
          if (r.event === 'backoff') showToast('↓ ' + r.bpm + ' BPM — back off', 'warn', 900);
          _lastPassClean = true;
        }
        // ── Silent Bars: rebuild mask on each loop pass (progressive mode ramps) ──
        if (_silentMode !== 'off' && typeof SilentBars !== 'undefined') {
          _barMask = SilentBars.buildMask(bars.length, _silentMode, 0.4, loopSection.currentLoop);
        }
        // ── Per-chorus Modulation: rotate key at loop boundary ──
        if (modulateEnabled) {
          const cycleSel = document.getElementById('modulateCycle');
          const cycleKey = cycleSel ? cycleSel.value : 'fourths';
          let cycle = MOD_CYCLES[cycleKey];
          if (!cycle) {
            const keys = ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
            cycle = [keys[Math.floor(Math.random() * keys.length)]];
            _keyStep = -1;
          }
          _keyStep = (_keyStep + 1) % cycle.length;
          const nextKey = cycle[_keyStep];
          keySel.value = nextKey;
          renderLeadSheet(tuneSel.value, nextKey);
          bars = Array.from(document.querySelectorAll('#sheet .bar'));
          showToast('🔑 Now in ' + nextKey, 'info', 1500);
        }
      }
      else { stopPlayback(); return; }
    }
    const bar = bars[playIdx];
    bar.classList.add('playing');
    bar.scrollIntoView({behavior:'smooth',block:'nearest'});
    const { root, chord, scale } = bar.dataset;

    // ── Silent Bars: check mask before playing audio ──
    const audible = !_barMask || _barMask[playIdx] !== false;
    bar.classList.toggle('bar-muted', !audible);

    // ── Beat Pulse: flash the playing bar ──
    bar.classList.add('bar-beat');

    try {
      if (audible) {
        if (audioMode === 'bebop') {
          // Feed the next bar's chord so the walking bass can lead into it.
          const nb = bars[playIdx + 1] || (loopEnabled ? bars[loopSection.startBar] : null);
          playBebopBackingBar(root, chord, parseInt(document.getElementById('bpmInput').value) || 120, {
            nextRoot: nb ? nb.dataset.root : null,
            nextChord: nb ? nb.dataset.chord : null,
            barIndex: _bbBarCounter++
          });
        }
        else if (audioMode === 'voicing') playChordVoicing(root, chord);
        else playScaleRun(root, scale);
      }
      // Metronome always fires — silent bars must still have time
      if (metronomeEnabled || audioMode !== 'bebop') playMetronomeClick();
      else if (audioMode === 'bebop' && metronomeEnabled) playMetronomeClick();

      prevBarData = lastBarData;
      lastBarData = { root, scale, chord };

      // ── Look-Ahead: compute next bar data ──
      if (showLookAhead) {
        const nextIdx = playIdx + 1;
        const nextBar = bars[nextIdx] || (loopEnabled ? bars[loopSection.startBar] : bars[0]);
        nextBarData = nextBar ? { root: nextBar.dataset.root, scale: nextBar.dataset.scale, chord: nextBar.dataset.chord } : null;
        // Next-chord banner in transport
        const gtTgt = document.getElementById('gtTarget');
        if (gtTgt && nextBarData && nextBarData.chord) {
          gtTgt.textContent = (chord || root) + ' → ' + (nextBarData.chord || nextBarData.root);
        }
      } else {
        nextBarData = null;
      }

      // ── Pitch Scoring: reset per-bar grades ──
      _barGrades = [];

      updateChordScaleAnalysis(bar);
      if (document.getElementById('fbSection').classList.contains('is-armed')) showFretboard(root, scale, chord);
    } catch (err) {
      console.error('Playback tick failed on bar', playIdx + 1, err);
    }
    document.getElementById('playStatus').textContent =
      `♩ Bar ${playIdx + 1} / ${bars.length}${loopEnabled ? ` · Loop ${loopSection.currentLoop + 1}` : ''}${!audible ? ' · [silent]' : ''} · ${audioMode === 'voicing' ? 'Chord Audio' : audioMode === 'bebop' ? 'Bebop Groove 🥁' : 'Scale Audio'}`;
    updatePlaybackProgress(playIdx + 1, bars.length);
    playIdx++;
    const bpm = Math.max(40, Math.min(320, parseInt(document.getElementById('bpmInput').value) || 120));
    if (tempoTrainerEnabled && !loopEnabled && playIdx >= bars.length && currentTrainerTier < tempoTrainerTiers.length - 1) {
      currentTrainerTier++;
      document.getElementById('bpmInput').value = tempoTrainerTiers[currentTrainerTier];
      playIdx = 0;
    }
    playTimer = setTimeout(tick, (60000 / bpm) * 4);
  }
  tick();
}

/* ============================================================
   FILTER, STATS & PRINT (v6.0 preserved)
============================================================ */
function getFilteredTunes() {
  const form  = document.getElementById('filterForm').value;
  const diff  = document.getElementById('filterDiff').value;
  const style = document.getElementById('filterStyle').value;
  return Object.entries(SONGS).filter(([,t]) =>
    (!form || t.form === form) && (!diff || t.difficulty === diff) && (!style || t.style === style));
}
function populateFilters() {
  const forms  = [...new Set(Object.values(SONGS).map(t => t.form))].sort();
  const styles = [...new Set(Object.values(SONGS).map(t => t.style))].sort();
  forms.forEach(v  => { const o = document.createElement('option'); o.value = v; o.textContent = v; document.getElementById('filterForm').appendChild(o); });
  ['Beginner','Intermediate','Advanced'].forEach(v => { const o = document.createElement('option'); o.value = v; o.textContent = v; document.getElementById('filterDiff').appendChild(o); });
  styles.forEach(v => { const o = document.createElement('option'); o.value = v; o.textContent = v; document.getElementById('filterStyle').appendChild(o); });
}
function populateTuneDropdown(filtered = null) {
  const sel = document.getElementById('tuneSel'), active = sel.value;
  sel.innerHTML = '';
  (filtered || Object.entries(SONGS)).sort(([a],[b]) => a.localeCompare(b)).forEach(([name, t]) => {
    const o = document.createElement('option'); o.value = name;
    o.textContent = `${name}  (${t.key} · ${t.form} · ${t.difficulty.charAt(0)})`;
    sel.appendChild(o);
  });
  if ([...sel.options].some(o => o.value === active)) sel.value = active;
}
// SCALE_LIBRARY is static after load → count scales once instead of on every render.
const _SCALE_TOTAL = Object.values(SCALE_LIBRARY).reduce((a, c) => a + c.length, 0);

/* Write the canonical head count into every [data-tune-count] placeholder, so
   the hero tagline and the notation blurb cannot drift from the data again.
   The markup ships with the correct literal, so the copy still reads correctly
   if this never runs (script error, JS disabled) — this only keeps it true. */
function syncTuneCounts() {
  const nodes = document.querySelectorAll('[data-tune-count]');
  for (const el of nodes) el.textContent = String(PARKER_HEAD_COUNT);
}

function renderStats(entries = null) {
  // Accept the same [name, tune] entry pairs as before; default to all songs.
  const data = entries || Object.entries(SONGS);
  // Single O(S) pass replaces six independent .filter() scans over the song set.
  let beg = 0, int = 0, adv = 0, blues = 0, aaba = 0;
  for (const [, t] of data) {
    if (t.difficulty === 'Beginner')          beg++;
    else if (t.difficulty === 'Intermediate') int++;
    else if (t.difficulty === 'Advanced')     adv++;
    if (t.form === 'Blues')     blues++;
    else if (t.form === 'AABA') aaba++;
  }
  // <span>, not <div>: inline-level pills degrade to a wrapped inline row if the
  // flex rule is ever lost to the cascade again, instead of six full-width blocks
  // (which is exactly what happened before v7.16). Difficulty levels are spelled
  // out — "B 12" told a first-time reader nothing — and kept as three separate
  // nowrap pills so they wrap as a group at phone width rather than overflowing
  // one long pill. The colour association moves to a .stat-dot, leaving the
  // chunky .diff-* badges used by the dropdown annotations untouched.
  document.getElementById('statsBar').innerHTML = `
    <span class="stat-pill">🎷 <strong>${data.length}</strong> Tunes</span>
    <span class="stat-pill"><strong>${blues}</strong> Blues · <strong>${aaba}</strong> AABA</span>
    <span class="stat-pill"><i class="stat-dot stat-dot-b"></i><strong>${beg}</strong> Beginner</span>
    <span class="stat-pill"><i class="stat-dot stat-dot-i"></i><strong>${int}</strong> Intermediate</span>
    <span class="stat-pill"><i class="stat-dot stat-dot-a"></i><strong>${adv}</strong> Advanced</span>
    <span class="stat-pill">📖 <strong>${_SCALE_TOTAL}</strong> Scales</span>`;
}
function printLeadSheet() {
  const name = canonicalTuneTitle(document.getElementById('tuneSel').value);
  const key  = document.getElementById('keySel').value;
  const tune = SONGS[name];
  if (!tune) { alert('Generate a lead sheet first.'); return; }
  let html = `<style>*{box-sizing:border-box;}body{font-family:var(--font-mono);padding:10mm;margin:0;background:#fff;color:#000;}
    h1{text-align:center;font-size:20px;margin:0 0 4px;}.meta{text-align:center;font-size:10px;color:#555;border-bottom:1px solid #000;padding-bottom:6px;margin-bottom:8px;}
    .sl{font-size:9px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;margin:6px 0 2px;}.row{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;margin-bottom:1px;}
    .bar{border:1px solid #ccc;padding:4px;min-height:50px;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;}
    .bn{position:absolute;top:1px;left:2px;font-size:7px;color:#ccc;}.ch{font-size:17px;font-weight:bold;}.ro{font-size:8px;color:#555;margin-top:2px;}
    @page{size:A4 portrait;margin:12mm 10mm;}</style>

<h1>🎷 ${escapeHtml(name)}</h1><div class="meta">${escapeHtml(tune.description)} | Form: ${escapeHtml(tune.form)} | Key: ${escapeHtml(key)} | ${escapeHtml(tune.bars)} bars | ${escapeHtml(tune.difficulty)}</div>`;

let bn = 1;
tune.progression.forEach((row, ri) => {
const lbl = getSectionLabel(tune.form, ri);
if (lbl) html += `<div class="sl">${escapeHtml(lbl)}</div>`;
html += '<div class="row">';
row.forEach(obj => { const t = transposeChord(obj, tune.key, key);
html += `<div class="bar"><div class="bn">${bn++}</div><div class="ch">${escapeHtml(t.chord)}</div><div class="ro">${escapeHtml(t.roman)}</div></div>`; });
html += '</div>';
});
const w = window.open('','_blank','width=860,height=1120');
if (!w) { alert('Allow pop-ups to enable printing.'); return; }
w.document.write(`<!DOCTYPE html><html><head><title>${escapeHtml(name)}</title></head><body>${html}</body></html>`);
w.document.close(); w.focus(); setTimeout(() => w.print(), 350);
}

/* ============================================================
INITIALIZATION
============================================================ */
const tuneSel = document.getElementById('tuneSel');
const keySel  = document.getElementById('keySel');
const audioStatusEl = document.getElementById('audioStatus');

function setAudioStatus(message, ready = false) {
  if (!audioStatusEl) return;
  audioStatusEl.textContent = message;
  audioStatusEl.classList.toggle('ready', ready);
}

function unlockAudio() {
  enableAudio();
}

document.addEventListener('click', unlockAudio, { passive: true });
document.addEventListener('touchstart', unlockAudio, { passive: true });
document.addEventListener('keydown', unlockAudio);


['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B'].forEach(k => {
const o = document.createElement('option'); o.value = k; o.textContent = k;
keySel.appendChild(o);
});
populateFilters();
populateTuneDropdown();
renderStats();
syncTuneCounts();
buildFretboard();
buildScaleLibrary();
document.getElementById('openScaleLibraryBtn').addEventListener('click', () => {
  const panel = document.getElementById('scaleLibraryPanel');
  panel.open = true;
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
initFretboardResizeObserver();

function updateGpBadge() {
  const badge = document.getElementById('hdGpBadge');
  if (!badge) return;
  const match = window.hdHasGP && window.hdHasGP(tuneSel.value);
  badge.style.display = match ? '' : 'none';
}
document.getElementById('hdGpBadge').addEventListener('click', () => {
  if (window.hdAutoLoad) window.hdAutoLoad(tuneSel.value);
});
tuneSel.addEventListener('change', () => {
  const t = SONGS[canonicalTuneTitle(tuneSel.value)];
  if (t) { keySel.value = t.key; buildFretboard(); renderLeadSheet(tuneSel.value, t.key); updateSectionDropdown(); }
  updateGpBadge();
});
document.getElementById('generateBtn').addEventListener('click', () => {
  if (tuneSel.value) { buildFretboard(); renderLeadSheet(tuneSel.value, keySel.value); updateSectionDropdown(); }
  updateGpBadge();
});
document.getElementById('randomTune').addEventListener('click', () => {
  const entries = getFilteredTunes();
  if (!entries.length) return;
  const [name, t] = entries[Math.floor(Math.random() * entries.length)];
  tuneSel.value = name; keySel.value = t.key;
  buildFretboard(); renderLeadSheet(name, t.key);
  updateGpBadge();
});
document.getElementById('toggleScales').addEventListener('click', e => {
showScales = !showScales;
e.target.textContent = showScales ? 'Hide Scales' : 'Show Scales';
document.querySelectorAll('.scale-sug').forEach(s => { s.className = showScales ? 'scale-sug' : 'scale-sug hidden'; });
});

// 4-way fretboard mode cycle
document.getElementById('toggleMode').addEventListener('click', e => {
const modes  = ['chord','scale','guide-tones','function'];
const labels = ['Mode: Chord Tones','Mode: Full Scale','Mode: Guide Tones','Mode: Functional'];
fbMode = modes[(modes.indexOf(fbMode) + 1) % 4];
e.target.textContent = labels[modes.indexOf(fbMode)];
updateFuncLegend();
if (lastBarData) showFretboard(lastBarData.root, lastBarData.scale, lastBarData.chord);
});

// Audio mode toggle: chord voicing → scale run → bebop groove (cycles)
document.getElementById('toggleAudio').addEventListener('click', e => {
const modes = ['voicing', 'scale', 'bebop'];
audioMode = modes[(modes.indexOf(audioMode) + 1) % modes.length];
const labels = { voicing: '🎵 Audio: Chord', scale: '🎵 Audio: Scale', bebop: '🥁 Bebop Groove' };
e.target.textContent = labels[audioMode];
e.target.className = audioMode === 'bebop' ? 'btn-ok' : audioMode === 'scale' ? 'btn-audio-scale' : 'btn-sec';
});

// Bebop groove "feel" selector — persisted device-local (analogue of a
// werckmeister style: swing ratio, ride pattern, comp density, kick feel).
(function () {
  const sel = document.getElementById('bebopFeel');
  if (!sel) return;
  const KEY = 'cp_bebop_feel_v79';
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && sel.querySelector('option[value="' + saved + '"]')) sel.value = saved;
  } catch (_) { /* private mode: keep default */ }
  sel.addEventListener('change', () => {
    try { localStorage.setItem(KEY, sel.value); } catch (_) { /* ignore */ }
  });
})();

// Playback controls
document.getElementById('playBtn').addEventListener('click', () => { if (isPlaying) stopPlayback(); else startPlayback(); });
document.getElementById('stopBtn').addEventListener('click', stopPlayback);
document.getElementById('loopBtn').addEventListener('click', e => {
loopEnabled = !loopEnabled;
e.target.textContent = loopEnabled ? '🔁 Loop: ON' : '🔁 Loop: OFF';
e.target.classList.toggle('btn-loop-on', loopEnabled);
e.target.classList.toggle('btn-sec', !loopEnabled);
});

document.getElementById('tempoTrainerBtn').addEventListener('click', e => {
  tempoTrainerEnabled = !tempoTrainerEnabled;
  e.target.textContent = tempoTrainerEnabled ? 'Tempo Trainer: ON (80→120→160)' : 'Tempo Trainer: OFF';
  e.target.classList.toggle('btn-loop-on', tempoTrainerEnabled);
  e.target.classList.toggle('btn-sec', !tempoTrainerEnabled);
});

document.getElementById('metroBtn').addEventListener('click', e => {
  metronomeEnabled = !metronomeEnabled;
  e.target.textContent = metronomeEnabled ? 'Metronome: ON' : 'Metronome: OFF';
  e.target.classList.toggle('btn-loop-on', metronomeEnabled);
  e.target.classList.toggle('btn-sec', !metronomeEnabled);
  document.getElementById('metroIndicator').classList.toggle('active', metronomeEnabled);
});

// ---- Resonance Engine controls ----
document.getElementById('toggleResonance').addEventListener('click', e => {
  resonanceModeEnabled = !resonanceModeEnabled;
  e.target.textContent = resonanceModeEnabled ? '🎸 Resonance: ON' : '🎸 Resonance: OFF';
  e.target.classList.toggle('btn-resonance-on', resonanceModeEnabled);
  e.target.classList.toggle('btn-sec', !resonanceModeEnabled);
  if (resonanceModeEnabled) activateResonanceMode();
  else deactivateResonanceMode();
});

document.getElementById('resonanceRegenBtn').addEventListener('click', () => {
  regenerateLick();
});

document.getElementById('resonancePlayBtn').addEventListener('click', () => {
  playResonanceLick();
});

document.getElementById('resonanceStopBtn').addEventListener('click', () => {
  stopResonanceLick();
  setResonanceStatus('Stopped.');
});

document.getElementById('resonanceArrowsBtn').addEventListener('click', e => {
  showGravityArrows = !showGravityArrows;
  e.target.textContent = showGravityArrows ? 'Gravity Arrows: ON' : 'Gravity Arrows: OFF';
  e.target.classList.toggle('btn-resonance-on', showGravityArrows);
  e.target.classList.toggle('btn-sec', !showGravityArrows);
  if (resonanceModeEnabled && lastBarData) {
    if (showGravityArrows) renderGravityArrows();
    else {
      const svg = document.getElementById('gravityArrowsSvg');
      if (svg) { svg.innerHTML = ''; svg.setAttribute('width', 0); svg.setAttribute('height', 0); }
    }
  }
});

// Lick length slider
document.getElementById('lickLengthSlider').addEventListener('input', e => {
  resonanceLickLength = parseInt(e.target.value, 10);
  document.getElementById('lickLengthDisplay').textContent = resonanceLickLength + ' notes';
  if (resonanceModeEnabled) regenerateLick();
});

// Copy Tab
document.getElementById('resonanceCopyTabBtn').addEventListener('click', () => {
  if (!resonanceLickPath.length) {
    setResonanceStatus('No lick to copy — regenerate first.');
    return;
  }
  const tab = generateAsciiTab(resonanceLickPath);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(tab).then(() => {
      setResonanceStatus('✓ Tab copied to clipboard!');
      setTimeout(() => setResonanceStatus(''), 2200);
    }).catch(() => { alert('Guitar tab:\n\n' + tab); });
  } else {
    alert('Guitar tab:\n\n' + tab);
  }
});

document.getElementById('resonancePreviewBtn').addEventListener('click', () => {
  if (!resonanceLickPath.length) {
    if (typeof showToast === 'function') showToast('Generate a lick first', 'warn'); return;
  }
  if (!window.hdPreviewLick) { if (typeof showToast==='function') showToast('Player not ready', 'warn'); return; }
  // Wrap the single lick path as a barGroup so buildAlphaTexString can consume it
  const barGroups = [{ chordSymbol: 'Resonance Lick', scale: '', path: resonanceLickPath }];
  window.hdPreviewLick(buildAlphaTexString(barGroups, 'Resonance Lick'), 'Resonance Lick');
});

// Auto-play toggle
document.getElementById('resonanceAutoPlayBtn').addEventListener('click', e => {
  resonanceAutoPlay = !resonanceAutoPlay;
  e.target.textContent = resonanceAutoPlay ? 'Auto-play: ON' : 'Auto-play: OFF';
  e.target.classList.toggle('btn-resonance-on', resonanceAutoPlay);
  e.target.classList.toggle('btn-sec', !resonanceAutoPlay);
});

// ---- Section Lick Generator controls ----
document.getElementById('sectionGenBtn').addEventListener('click', function() {
  const name = canonicalTuneTitle(tuneSel.value);
  const tune = SONGS[name];
  if (!tune) { alert('Load a tune first.'); return; }
  const sIdxVal = document.getElementById('sectionSelect').value;
  if (sIdxVal === '') { alert('Select a section from the dropdown.'); return; }
  const sections = getSectionsForSong(tune);
  const section  = sections[parseInt(sIdxVal, 10)];
  if (!section) return;
  if (!window.ResonanceEngine) {
    alert('Resonance Engine not loaded.');
    return;
  }
  const targetKey   = keySel.value;
  const barGroups   = generateSectionLicks(section, tune, targetKey);
  const pre         = document.getElementById('sectionTabDisplay');
  const saveBtn     = document.getElementById('sectionSaveTabBtn');
  const exportBtn   = document.getElementById('sectionExportZipBtn');
  if (!barGroups.length) {
    pre.textContent = '(could not generate — ensure Resonance Engine is loaded)';
    pre.style.display = 'block';
    _sectionBarGroups = null;
    if (exportBtn) exportBtn.style.display = 'none';
    return;
  }
  _sectionBarGroups = barGroups;
  pre.textContent = notesToTab(barGroups);
  pre.style.display = 'block';
  saveBtn.style.display = '';
  if (exportBtn) exportBtn.style.display = '';
  const previewBtn = document.getElementById('sectionPreviewBtn');
  if (previewBtn) previewBtn.style.display = '';
  // Change button label so it's obvious you can re-run for a new lick variation
  this.textContent = '↻ Regenerate Lick';
});

document.getElementById('sectionSaveTabBtn').addEventListener('click', function() {
  const tab = document.getElementById('sectionTabDisplay').textContent;
  if (!tab) return;
  const name    = canonicalTuneTitle(tuneSel.value);
  const tune    = SONGS[name];
  const sIdxVal = document.getElementById('sectionSelect').value;
  const sections = tune ? getSectionsForSong(tune) : [];
  const sName   = (sections[parseInt(sIdxVal, 10)] || {}).name || 'section';
  const blob = new Blob([tab], { type: 'text/plain' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url;
  a.download = name.replace(/\s+/g, '_') + '_' + sName + '_lick.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

document.getElementById('sectionExportZipBtn').addEventListener('click', function() {
  if (!_sectionBarGroups || !_sectionBarGroups.length) {
    alert('Generate a section lick first.');
    return;
  }
  const name    = canonicalTuneTitle(tuneSel.value);
  const sIdxVal = document.getElementById('sectionSelect').value;
  const tune    = SONGS[name];
  const sections = tune ? getSectionsForSong(tune) : [];
  const sName   = (sections[parseInt(sIdxVal, 10)] || {}).name || 'section';
  const baseName = name.replace(/\s+/g, '_') + '_' + sName;
  exportSectionZip(_sectionBarGroups, baseName);
});

document.getElementById('sectionPreviewBtn').addEventListener('click', function() {
  if (!_sectionBarGroups || !_sectionBarGroups.length) return;
  if (!window.hdPreviewLick) { if (typeof showToast==='function') showToast('Player not ready', 'warn'); return; }
  const name    = canonicalTuneTitle(tuneSel.value);
  const sIdxVal = document.getElementById('sectionSelect').value;
  const tune    = SONGS[name];
  const sections = tune ? getSectionsForSong(tune) : [];
  const sName   = (sections[parseInt(sIdxVal, 10)] || {}).name || 'section';
  const title   = (name || 'Lick') + ' · ' + sName;
  window.hdPreviewLick(buildAlphaTexString(_sectionBarGroups, title), title);
});

document.getElementById('loopTargetSel').addEventListener('change', () => {
  const barsMode = document.getElementById('loopTargetSel').value === 'bars';
  // Toggle the whole .pb-field, not the two inputs: it carries the "Bars:"
  // label, which used to stay behind and sit against the next control labelling
  // nothing. One element in, one element out.
  const field = document.getElementById('loopBarsField');
  if (field) field.style.display = barsMode ? 'inline-flex' : 'none';
});

// Filters
document.getElementById('applyFilter').addEventListener('click', () => {
const entries = getFilteredTunes();
populateTuneDropdown(entries); renderStats(entries);
document.getElementById('filterResults').textContent = `Showing ${entries.length} of ${Object.keys(SONGS).length} tunes`;
});
document.getElementById('clearFilter').addEventListener('click', () => {
['filterForm','filterDiff','filterStyle'].forEach(id => document.getElementById(id).value = '');
populateTuneDropdown(); renderStats();
document.getElementById('filterResults').textContent = '';
});
document.getElementById('printBtn').addEventListener('click', printLeadSheet);

[
  ['tuneSel','Tune selector'],['keySel','Key selector'],['randomTune','Choose a random tune'],
  ['generateBtn','Generate lead sheet'],['toggleScales','Toggle scale suggestions'],['printBtn','Print lead sheet'],
  ['bpmInput','Playback tempo in BPM'],['playBtn','Play progression'],['stopBtn','Stop playback'],
  ['loopBtn','Toggle loop playback'],['loopTargetSel','Loop target'],['loopStart','Loop start bar'],['loopEnd','Loop end bar'],
  ['countInInput','Count-in beats'],['tempoTrainerBtn','Toggle tempo trainer'],['metroBtn','Toggle metronome'],
  ['toggleMode','Toggle fretboard mode'],['toggleAudio','Toggle audio mode'],
  ['toggleResonance','Toggle Resonance Engine'],
  ['resonanceRegenBtn','Regenerate lick'],['resonancePlayBtn','Play or stop lick'],
  ['resonanceStopBtn','Stop lick playback'],['resonanceArrowsBtn','Toggle gravity arrows'],
  ['resonanceCopyTabBtn','Copy lick as ASCII tab'],['resonanceAutoPlayBtn','Toggle lick auto-play during sequencer'],
  ['lickLengthSlider','Lick note count (3–16)'],
  ['sectionSelect','Select song section for lick generation'],
  ['sectionGenBtn','Generate section licks as ASCII tab'],
  ['sectionSaveTabBtn','Save section tab as text file'],
  ['sectionExportZipBtn','Download section lick as ZIP (ASCII tab, alphaTex, MusicXML)'],
  ['applyFilter','Apply tune filters'],['clearFilter','Clear tune filters'],['filterForm','Filter by form'],
  ['filterDiff','Filter by difficulty'],['filterStyle','Filter by style']
].forEach(([id,label]) => {
  const el = document.getElementById(id);
  if (el) el.setAttribute('aria-label', label);
});

// Load on startup
tuneSel.value = 'Anthropology'; keySel.value = 'Bb';
renderLeadSheet('Anthropology','Bb');
updateSectionDropdown();
updateGpBadge();
document.getElementById('loopTargetSel').dispatchEvent(new Event('change'));

/* ============================================================
   v7.1 ENHANCEMENTS — Toast · localStorage · Search · Keyboard
============================================================ */

// ── Toast notification system ──────────────────────────────
function showToast(msg, type = 'info', duration = 2500) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  const hide = () => {
    toast.style.animation = 'toastFadeOut 0.3s ease forwards';
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 320);
  };
  const timer = setTimeout(hide, duration);
  toast.addEventListener('click', () => { clearTimeout(timer); hide(); });
}

// ── localStorage preference persistence ────────────────────
const _PREFS_KEY = 'cp_songbook_v7_prefs';

function _savePrefs() {
  try {
    localStorage.setItem(_PREFS_KEY, JSON.stringify({
      tune: tuneSel.value,
      key:  keySel.value,
      bpm:  document.getElementById('bpmInput').value,
      showScales,
      audioMode
    }));
  } catch (e) { /* Storage might be blocked */ }
}

function _loadAndApplyPrefs() {
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(_PREFS_KEY) || '{}'); } catch (e) { return; }

  // Restore BPM
  const bpmVal = parseInt(prefs.bpm, 10);
  if (bpmVal >= 40 && bpmVal <= 320) document.getElementById('bpmInput').value = bpmVal;

  // Restore show-scales toggle
  if (typeof prefs.showScales === 'boolean' && prefs.showScales !== showScales) {
    document.getElementById('toggleScales').click();
  }

  // Restore audio mode (cycle the button the right number of times)
  if (prefs.audioMode && prefs.audioMode !== audioMode) {
    const modes = ['voicing', 'scale', 'bebop'];
    const cur  = modes.indexOf(audioMode);
    const tgt  = modes.indexOf(prefs.audioMode);
    if (tgt >= 0) {
      const steps = ((tgt - cur) + modes.length) % modes.length;
      for (let i = 0; i < steps; i++) document.getElementById('toggleAudio').click();
    }
  }

  // Restore last tune (only if valid)
  const savedTune = prefs.tune;
  if (savedTune && SONGS[canonicalTuneTitle(savedTune)]) {
    const savedKey = prefs.key || SONGS[canonicalTuneTitle(savedTune)].key || 'Bb';
    tuneSel.value = savedTune;
    keySel.value  = savedKey;
    buildFretboard();
    renderLeadSheet(savedTune, savedKey);
    updateSectionDropdown();
    updateGpBadge();
  }
}

// Wire up preference saving on relevant control changes
tuneSel.addEventListener('change', _savePrefs, { passive: true });
keySel.addEventListener('change', _savePrefs, { passive: true });
document.getElementById('bpmInput').addEventListener('change', _savePrefs, { passive: true });
// Also save after each generate
document.getElementById('generateBtn').addEventListener('click', _savePrefs, { passive: true });

// Restore preferences (runs once on load; may re-render the sheet)
_loadAndApplyPrefs();

/* ── Quick tune search ──────────────────────────────────────
   SEARCH_STATE_START
   Pure core: given a raw query and the match counts, describe what the search
   UI should show. No DOM, no globals, no side effects — unit-testable headless
   (tests/searchState.test.js). The renderer below is the only part that touches
   the page, which is also why a hostile query string can never reach innerHTML.
   ─────────────────────────────────────────────────────────── */
const SEARCH_QUERY_DISPLAY_MAX = 40;

function searchResultState(rawQuery, matched, total) {
  const q = (rawQuery == null ? '' : String(rawQuery)).trim();
  const t = Number.isFinite(total) && total > 0 ? Math.floor(total) : 0;
  const m = Number.isFinite(matched) && matched > 0 ? Math.floor(matched) : 0;

  // No query: the dropdown holds the whole songbook and the counter is blank.
  if (!q) return { mode: 'idle', countText: '', message: '', dropdownDisabled: false };

  // A pasted paragraph must not blow out the row; truncate for display only.
  const shown = q.length > SEARCH_QUERY_DISPLAY_MAX
    ? q.slice(0, SEARCH_QUERY_DISPLAY_MAX - 1) + '\u2026'
    : q;

  if (m === 0) {
    return {
      mode: 'empty',
      countText: '0 / ' + t,
      message: 'No tunes match \u201c' + shown + '\u201d',
      dropdownDisabled: true
    };
  }
  return { mode: 'results', countText: m + ' / ' + t, message: '', dropdownDisabled: false };
}
// SEARCH_STATE_END

(function initSearch() {
  const searchEl = document.getElementById('tuneSearch');
  const countEl  = document.getElementById('searchCount');
  const emptyEl  = document.getElementById('searchEmpty');
  const emptyMsg = document.getElementById('searchEmptyMsg');
  const clearBtn = document.getElementById('searchClearBtn');
  if (!searchEl) return;

  // Debounce: a burst of keystrokes collapses into one filter+dropdown rebuild
  // (~120 ms idle) instead of re-scanning all songs and rebuilding the <select>
  // on every character.
  let _searchTimer = null;
  searchEl.addEventListener('input', function () {
    const value = this.value;            // capture now — `this` is not the input inside the timer
    clearTimeout(_searchTimer);
    _searchTimer = setTimeout(() => runSearch(value), 120);
  });

  /* Apply a state from the pure core to the page. textContent only — the query
     is user input and must never reach innerHTML. */
  function applyState(state) {
    if (countEl) countEl.textContent = state.countText;
    if (emptyMsg) emptyMsg.textContent = state.message;
    if (emptyEl) emptyEl.classList.toggle('on', state.mode === 'empty');
    if (tuneSel) tuneSel.disabled = state.dropdownDisabled;
  }

  function runSearch(rawValue) {
    const q   = rawValue.toLowerCase().trim();
    const all = Object.entries(SONGS);
    if (!q) {
      populateTuneDropdown(null);
      applyState(searchResultState('', all.length, all.length));
      return;
    }
    const filtered = all.filter(([name, t]) =>
      name.toLowerCase().includes(q) ||
      (t.style  || '').toLowerCase().includes(q) ||
      (t.form   || '').toLowerCase().includes(q) ||
      (t.key    || '').toLowerCase().includes(q)
    );
    // On zero matches, leave the dropdown holding whatever it last showed and
    // disable it, rather than emptying it. An empty <select> reads as breakage,
    // and the tune still in it is the one the lead sheet is actually rendering.
    if (filtered.length > 0) populateTuneDropdown(filtered.length < all.length ? filtered : null);
    applyState(searchResultState(rawValue, filtered.length, all.length));
    // Auto-select first match
    if (filtered.length === 1) {
      tuneSel.value = filtered[0][0];
    }
  }

  function clearSearchBox(focus) {
    clearTimeout(_searchTimer);
    searchEl.value = '';
    runSearch('');                       // repopulates the dropdown with everything
    if (focus) { try { searchEl.focus(); } catch (e) {} }
  }

  /* Reset the search *chrome* without touching the dropdown's contents.
     The advanced-filter buttons repopulate the dropdown themselves, and their
     handlers are registered earlier, so they run first — a full clearSearchBox()
     here would repopulate with the whole songbook and silently wipe the filter
     the user just applied. */
  window.__cpResetSearchUi = function () {
    clearTimeout(_searchTimer);
    searchEl.value = '';
    applyState(searchResultState('', 0, 0));
  };

  if (clearBtn) clearBtn.addEventListener('click', () => clearSearchBox(true));
  // Escape clears the field. Safe to own here: both global Escape handlers bail
  // on `e.target.closest('input, …')`, so neither sees this key.
  searchEl.addEventListener('keydown', e => {
    if (e.key === 'Escape' && searchEl.value) { e.preventDefault(); e.stopPropagation(); clearSearchBox(true); }
  });

  // Clear search when a tune is selected from dropdown. Goes through
  // clearSearchBox so the empty-state row and the disabled dropdown are reset
  // too — this path used to leave both stranded.
  tuneSel.addEventListener('change', function () {
    if (searchEl.value) clearSearchBox(false);
  });
})();

// ── Keyboard shortcuts ─────────────────────────────────────
document.addEventListener('keydown', function kbShortcuts(e) {
  // Ignore when typing in form fields, or when the focused element handles the key itself.
  // Summary/[role=button]/[role=tab] and the file drop-zone all have their own Enter/Space
  // handlers — the previous tagName-only guard let Space double-fire (P1-4 in the audit).
  const t = e.target;
  if (t && t.closest && t.closest('input, select, textarea, [contenteditable="true"], summary, [role="button"], [role="tab"]')) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  switch (e.key) {
    case ' ':
      e.preventDefault();
      // Route through the global transport so the correct mode's player is targeted
      // (P1-5). The v7.3 capture-phase handler normally catches this first; if it
      // ever bails, this fallback still avoids the chord-grid-only bug.
      document.getElementById('gtPlayBtn')?.click();
      break;
    case 'Escape':
      document.getElementById('gtStopBtn')?.click();
      stopResonanceLick();
      break;
    case 'r':
    case 'R':
      if (!e.shiftKey) {
        e.preventDefault();
        document.getElementById('randomTune').click();
      }
      break;
    case 'g':
    case 'G':
      e.preventDefault();
      document.getElementById('generateBtn').click();
      break;
  }
});

// ── Enhanced random tune with toast confirmation ───────────
(function patchRandomTune() {
  const btn = document.getElementById('randomTune');
  if (!btn) return;
  btn.addEventListener('click', function () {
    const name = tuneSel.value;
    if (name) showToast(`🎲 ${name}`, 'info', 1800);
  }, { passive: true });
})();

// ── ZIP export feedback wrapper ───────────────────────────
// exportSectionZip() now fetches JSZip on demand and reports its own failure,
// so this wrapper only adds the success/failure toast around it.
const _origExportZip = exportSectionZip;
window.exportSectionZip = async function exportSectionZipEnhanced(barGroups, baseName) {
  try {
    // Falsy result = exportSectionZip already surfaced its own reason for bailing.
    if (await _origExportZip(barGroups, baseName)) {
      showToast('✓ ZIP downloaded!', 'success', 2000);
    }
  } catch (err) {
    console.error('ZIP export failed:', err);
    showToast('Export failed — see console for details.', 'error', 3500);
  }
};

// ── Tab copy → toast feedback ──────────────────────────────
(function patchTabCopy() {
  const btn = document.getElementById('resonanceCopyTabBtn');
  if (!btn) return;
  const origClick = btn.onclick;
  btn.addEventListener('click', function () {
    if (resonanceLickPath && resonanceLickPath.length) {
      // Toast confirmation in addition to status text
      setTimeout(() => showToast('📋 Tab copied to clipboard!', 'success', 2000), 100);
    }
  }, { passive: true });
})();

// Clear search box when advanced filters are applied or cleared
(function syncFilterWithSearch() {
  const clearSearch = () => {
    const si = document.getElementById('tuneSearch');
    if (!si || !si.value) return;
    if (typeof window.__cpResetSearchUi === 'function') { window.__cpResetSearchUi(); return; }
    const sc = document.getElementById('searchCount');
    si.value = ''; if (sc) sc.textContent = '';
  };
  ['applyFilter', 'clearFilter'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', clearSearch, { passive: true });
  });
})();

console.log(`🎷 Charlie Parker Songbook Trainer v${APP_VERSION} loaded`);
console.log(`📚 ${Object.keys(SONGS).length} tunes · ${Object.values(SCALE_LIBRARY).reduce((a,c)=>a+c.length,0)} scales`);

// ─── TUNE IMPORTER — Step 2 ──────────────────────────────────────────────────
(function() {
'use strict';

const IMPORT_STORE_KEY = 'cp_songbook_v7_imported';

// fifths → major key name
const FIFTHS_KEY = {
  '-7':'Cb','-6':'Gb','-5':'Db','-4':'Ab','-3':'Eb','-2':'Bb','-1':'F',
  '0':'C','1':'G','2':'D','3':'A','4':'E','5':'B','6':'F#','7':'C#'
};

// MusicXML kind content → chord quality suffix
// NOTE: 'major' = plain major triad (no 7th), NOT maj7
const MXML_KIND = {
  'major':'','minor':'m','dominant':'7',
  'major-seventh':'Δ7','minor-seventh':'m7',
  'dominant-seventh':'7','major-minor':'mΔ7',
  'diminished':'dim','diminished-seventh':'dim7',
  'half-diminished':'m7b5','augmented':'aug',
  'augmented-major-seventh':'augΔ7',
  'suspended-fourth':'sus4','suspended-second':'sus2',
  'power':'5','none':''
};

// Normalise the kind@text attribute (display string from notation software) → our suffix
function normKindText(txt) {
  const t = txt.replace(/\s/g,'').replace(/△/,'Δ');
  const map = {
    '':'', '5':'5',
    'm':'m','min':'m','mi':'m','-':'m',
    '7':'7',
    'm7':'m7','min7':'m7','mi7':'m7','-7':'m7',
    'maj7':'Δ7','ma7':'Δ7','M7':'Δ7','Δ7':'Δ7','Δ':'Δ7','maj':'Δ7',
    'dim':'dim','°':'dim','o':'dim',
    'dim7':'dim7','°7':'dim7','o7':'dim7',
    'm7b5':'m7b5','m7♭5':'m7b5','ø':'m7b5','ø7':'m7b5',
    'aug':'aug','+':'aug',
    'aug7':'aug7','+7':'aug7',
    'sus4':'sus4','sus':'sus4','sus2':'sus2',
  };
  return map[t] ?? t;
}

// Strip UUID/base64 suffix appended to filenames by some services
function cleanFilename(name) {
  return name
    .replace(/[_-][A-Za-z0-9]{10,}$/, '') // strip UUID-like suffix
    .replace(/_/g, ' ')
    .trim();
}

const ROMAN_NAMES = ['I','bII','II','bIII','III','IV','#IV','V','bVI','VI','bVII','VII'];

function scaleForQuality(q) {
  if (q.includes('Δ'))                      return 'Ionian';
  if (q.includes('m7b5') || q === 'ø')      return 'Locrian';
  if (q.includes('dim'))                    return 'Diminished';
  if (q.startsWith('m') || q.includes('min')) return 'Dorian';
  return 'Mixolydian';
}

function inferRoman(keyRoot, chordRoot, quality) {
  const ki = NOTE_IDX[keyRoot] ?? 0;
  const ci = NOTE_IDX[chordRoot] ?? (function(){
    const base = NOTE_IDX[chordRoot.replace(/[#b]/g,'')];
    return base !== undefined
      ? (chordRoot.endsWith('#') ? (base+1)%12 : (base-1+12)%12)
      : 0;
  })();
  const interval = ((ci - ki) % 12 + 12) % 12;
  const rn = ROMAN_NAMES[interval] || 'I';
  if (quality.includes('Δ'))              return rn + 'Δ7';
  if (quality.includes('m7b5'))           return rn + 'm7b5';
  if (quality.includes('dim'))            return rn + 'dim';
  if (quality.startsWith('m') && quality !== 'major') return rn + 'm7';
  return rn + '7';
}

// ── MusicXML ──────────────────────────────────────────────────────────────────
function parseMusicXML(xmlText) {
  const doc = new DOMParser().parseFromString(xmlText, 'text/xml');

  // ── Title: work-title → movement-title → largest credit-words → part-name
  let title = doc.querySelector('work-title')?.textContent?.trim() || '';
  if (!title) title = doc.querySelector('movement-title')?.textContent?.trim() || '';
  if (!title) {
    // MuseScore puts the title in credit-words; pick the longest non-numeric one
    const cw = [...doc.querySelectorAll('credit-words')]
      .map(el => el.textContent.trim())
      .filter(t => t.length > 1 && !/^\d+$/.test(t));
    title = cw.sort((a,b) => b.length - a.length)[0] || '';
  }
  if (!title) title = doc.querySelector('part-name')?.textContent?.trim() || 'Imported Tune';

  // ── Read FIRST part only (avoids counting treble+bass+chord staves as 3× bars)
  const firstPart = doc.querySelector('part') || doc;
  const measures  = firstPart.querySelectorAll('measure');

  // ── Key signature: scan measures until we find attributes>key>fifths
  let fifths = 0, mode = 'major';
  for (const m of measures) {
    const fe = m.querySelector('attributes key fifths');
    if (fe) {
      fifths = parseInt(fe.textContent) || 0;
      mode   = m.querySelector('attributes key mode')?.textContent?.trim() || 'major';
      break;
    }
  }
  const keyName = FIFTHS_KEY[String(fifths)] || 'C';

  // ── Tempo
  let bpm = 120;
  const soundEl = firstPart.querySelector('sound[tempo]') || doc.querySelector('sound[tempo]');
  if (soundEl) bpm = Math.round(parseFloat(soundEl.getAttribute('tempo'))) || 120;
  const perMin = doc.querySelector('per-minute');
  if (perMin && !soundEl) bpm = parseInt(perMin.textContent) || 120;

  // ── Collect chord changes: one per measure (first harmony element wins).
  //    If a measure has no harmony, carry forward the previous chord.
  const chords = [];
  let lastBeat = {chord:`${keyName}Δ7`, roman:'IΔ7', scale:'Ionian'};

  measures.forEach(measure => {
    const harmonies = measure.querySelectorAll('harmony');
    if (harmonies.length === 0) {
      chords.push({...lastBeat});
      return;
    }
    // Use the first harmony in the measure; ignore subsequent changes within bar
    const h      = harmonies[0];
    const step   = h.querySelector('root root-step')?.textContent?.trim() || 'C';
    const alter  = parseInt(h.querySelector('root root-alter')?.textContent?.trim() || '0');
    const root   = step + (alter === 1 ? '#' : alter === -1 ? 'b' : '');
    const kindEl = h.querySelector('kind');
    const kindContent = kindEl?.textContent?.trim() || 'major';
    const kindText    = kindEl?.getAttribute('text') ?? '';
    // Prefer kind@text (display string from notation software) over content mapping
    const q = kindText.trim() ? normKindText(kindText) : (MXML_KIND[kindContent] ?? '7');

    const chord = root + q;
    lastBeat = {chord, roman: inferRoman(keyName, root, q), scale: scaleForQuality(q)};
    chords.push({...lastBeat});
  });

  // Group into rows of 4
  const progression = [];
  for (let i = 0; i < chords.length; i += 4) progression.push(chords.slice(i, i + 4));

  const totalBars = chords.length || 32;
  const form = totalBars <= 12 ? 'Blues' : totalBars <= 32 ? 'AABA' : 'Custom';

  return {
    _parsedTitle: title, // surface for addImportedSong name selection
    key: keyName, form, bars: totalBars, bpm,
    difficulty: 'Custom', style: 'Imported', structure: 'Imported',
    description: `MusicXML import · ${totalBars} bars · ${keyName} ${mode}`,
    progression: progression.length ? progression : [[{chord:`${keyName}Δ7`,roman:'IΔ7',scale:'Ionian'}]]
  };
}

// ── MIDI ──────────────────────────────────────────────────────────────────────
function parseMIDI(buffer) {
  const bytes = new Uint8Array(buffer);
  let pos = 0;

  function r4()  { const v=(bytes[pos]<<24)|(bytes[pos+1]<<16)|(bytes[pos+2]<<8)|bytes[pos+3]; pos+=4; return v>>>0; }
  function r2()  { const v=(bytes[pos]<<8)|bytes[pos+1]; pos+=2; return v; }
  function r1()  { return bytes[pos++]; }
  function vlq() { let v=0,b; do{b=r1();v=(v<<7)|(b&0x7f);}while(b&0x80); return v; }

  if (r4() !== 0x4d546864) throw new Error('Not a valid MIDI file');
  r4(); // header length
  r2(); // format
  const ntracks  = r2();
  const division = r2() || 480;

  let title = 'Imported MIDI', tempo = 500000, keyFifths = 0;
  const noteEvents = [];

  for (let tr = 0; tr < ntracks; tr++) {
    if (pos + 8 > bytes.length) break;
    if (r4() !== 0x4d54726b) { pos += r4(); continue; } // skip non-MTrk
    const trackEnd = pos + r4();
    let tick = 0, runStatus = 0;

    while (pos < trackEnd) {
      tick += vlq();
      let st = bytes[pos];
      if (st & 0x80) { runStatus = st; pos++; } else { st = runStatus; }
      const type = st & 0xf0;

      if      (type === 0x90) { const p=r1(),v=r1(); if(v>0) noteEvents.push({tick,pitch:p}); }
      else if (type === 0x80) { r1(); r1(); }
      else if (type === 0xa0||type===0xb0||type===0xe0) { r1(); r1(); }
      else if (type === 0xc0||type===0xd0) { r1(); }
      else if (st === 0xff) {
        const mt = r1(), ml = vlq(), ms = pos;
        if (mt === 0x03 && tr === 0) {
          title = String.fromCharCode(...bytes.slice(pos, pos+ml)).trim() || title;
        } else if (mt === 0x51 && ml === 3) {
          tempo = (bytes[pos]<<16)|(bytes[pos+1]<<8)|bytes[pos+2];
        } else if (mt === 0x59 && ml === 2) {
          keyFifths = new Int8Array(bytes.buffer, pos, 1)[0];
        }
        pos = ms + ml;
      } else if (st === 0xf0 || st === 0xf7) { pos += vlq(); }
    }
    pos = trackEnd;
  }

  const bpm     = Math.round(60000000 / tempo);
  const keyName = FIFTHS_KEY[String(keyFifths)] || 'C';

  // Group notes into chord windows (half-bar width)
  const winTicks = division * 2;
  const groups = [];
  noteEvents.sort((a,b) => a.tick - b.tick);
  let i = 0;
  while (i < noteEvents.length) {
    const start = noteEvents[i].tick;
    const pcs   = new Set();
    while (i < noteEvents.length && noteEvents[i].tick < start + winTicks / 2) {
      pcs.add(noteEvents[i++].pitch % 12);
    }
    if (pcs.size >= 2) groups.push([...pcs].sort((a,b)=>a-b));
  }

  const CHORD_PATS = [
    {iv:[0,4,7,10],q:'7'},{iv:[0,4,7,11],q:'Δ7'},{iv:[0,3,7,10],q:'m7'},
    {iv:[0,3,6,10],q:'m7b5'},{iv:[0,3,6,9],q:'dim7'},
    {iv:[0,4,7],q:'Δ7'},{iv:[0,3,7],q:'m'}
  ];

  function matchChord(pcs) {
    const r0 = pcs[0];
    const normed = pcs.map(p => ((p-r0)%12+12)%12).sort((a,b)=>a-b);
    for (const {iv,q} of CHORD_PATS) {
      if (iv.every(x => normed.includes(x))) return {root:r0, q};
    }
    return {root: r0, q: '7'};
  }

  const progression = [];
  let row = [];
  groups.slice(0, 64).forEach(pcs => {
    const {root, q} = matchChord(pcs);
    const rootName  = noteName(root, FLAT_KEYS.includes(keyName) || keyName.endsWith('b'));
    const chord     = rootName + q;
    row.push({chord, roman: inferRoman(keyName, rootName, q), scale: scaleForQuality(q)});
    if (row.length === 4) { progression.push(row); row = []; }
  });
  if (row.length) progression.push(row);

  return {
    key: keyName, bpm,
    form: groups.length <= 12 ? 'Blues' : 'Custom',
    bars: groups.length || 32,
    difficulty: 'Custom', style: 'Imported', structure: 'Imported',
    description: `MIDI import · ${bpm} BPM · key of ${keyName} · ${groups.length} chord groups`,
    progression: progression.length
      ? progression
      : [[{chord:`${keyName}Δ7`,roman:'IΔ7',scale:'Ionian'}]]
  };
}

// ── GuitarPro binary header (title extraction) ────────────────────────────────
function parseGPHeader(buffer, filename) {
  try {
    const bytes = new Uint8Array(buffer);
    let pos = 31; // skip version string
    function readPascal() {
      if (pos >= bytes.length) return '';
      const len = bytes[pos++];
      const s   = String.fromCharCode(...bytes.slice(pos, pos + len)).trim();
      pos += Math.max(len, 40 - 1); // GP strings are padded to 40 bytes total
      return s;
    }
    const title  = readPascal() || filename.replace(/\.[^.]+$/, '');
    const artist = readPascal();
    const album  = readPascal();
    return { title, artist, album };
  } catch(e) {
    return { title: filename.replace(/\.[^.]+$/, ''), artist: '', album: '' };
  }
}

// ── Storage & list management ─────────────────────────────────────────────────
let IMPORTED_SONGS = {};

function saveImported() {
  try { localStorage.setItem(IMPORT_STORE_KEY, JSON.stringify(IMPORTED_SONGS)); } catch(e) {}
}

function renderImportedList() {
  const list = document.getElementById('importedList');
  if (!list) return;
  const names = Object.keys(IMPORTED_SONGS);
  if (!names.length) {
    list.innerHTML = '<p class="import-empty">No imported tunes yet.</p>';
    return;
  }
  list.innerHTML = names.map(n => {
    const t = IMPORTED_SONGS[n];
    const safeN = escapeHtml(n); // imported title is attacker-controlled — escape for both text and attribute contexts
    return `<div class="imported-item">
      <span class="imported-name">📁 ${safeN}</span>
      <span class="imported-meta">${escapeHtml(t.key)} · ${escapeHtml(t.bars)}b</span>
      <button class="btn btn-stop import-del" data-name="${safeN}" title="Remove imported tune" aria-label="Remove ${safeN}">✕</button>
    </div>`;
  }).join('');
  list.querySelectorAll('.import-del').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      delete IMPORTED_SONGS[name];
      delete SONGS[name];
      saveImported();
      populateTuneDropdown();
      renderStats();
      renderImportedList();
      showToast(`"${name}" removed`, 'info');
    });
  });
}

function addImportedSong(rawName, tuneObj) {
  let name = rawName.trim() || 'Imported Tune';
  let n = 1;
  while (SONGS[name]) name = `${rawName} (${++n})`;
  tuneObj._imported = true;
  IMPORTED_SONGS[name] = tuneObj;
  SONGS[name]          = tuneObj;
  saveImported();
  populateTuneDropdown();
  renderStats();
  renderImportedList();
  // Auto-select the imported tune
  const sel    = document.getElementById('tuneSel');
  const keySel = document.getElementById('keySel');
  if (sel)    sel.value    = name;
  if (keySel) keySel.value = tuneObj.key;
  if (typeof buildFretboard === 'function') buildFretboard();
  if (typeof renderLeadSheet === 'function') renderLeadSheet(name, tuneObj.key);
  if (typeof updateSectionDropdown === 'function') updateSectionDropdown();
  showToast(`"${name}" imported successfully`, 'success', 3000);
}

// ── File handler ──────────────────────────────────────────────────────────────
async function handleImportFile(file) {
  const ext      = file.name.split('.').pop().toLowerCase();
  const statusEl = document.getElementById('importStatus');
  statusEl.textContent = `Parsing "${file.name}"…`;
  statusEl.className   = 'import-status';

  try {
    if (ext === 'xml') {
      const text = await file.text();
      const tune = parseMusicXML(text);
      const name = tune._parsedTitle || cleanFilename(file.name.replace(/\.[^.]+$/, ''));
      addImportedSong(name, tune);
      statusEl.textContent = `✓ MusicXML · "${name}" · ${tune.bars} bars · key of ${tune.key}`;
      statusEl.className   = 'import-status import-ok';

    } else if (ext === 'mxl') {
      // .mxl is a zip container — fetch JSZip on demand (it is no longer bundled
      // into the initial page load) before unpacking.
      statusEl.textContent = `Loading ZIP support for "${file.name}"…`;
      await window.loadCdnLib('jszip');
      const zip = await JSZip.loadAsync(file);
      let xmlText;
      const containerFile = zip.file('META-INF/container.xml');
      if (containerFile) {
        const cText  = await containerFile.async('string');
        const cDoc   = new DOMParser().parseFromString(cText, 'text/xml');
        const rfPath = cDoc.querySelector('rootfile')?.getAttribute('full-path');
        if (rfPath) xmlText = await zip.file(rfPath)?.async('string');
      }
      if (!xmlText) {
        const xmlFile = Object.values(zip.files).find(f => f.name.endsWith('.xml') && !f.dir);
        if (xmlFile) xmlText = await xmlFile.async('string');
      }
      if (!xmlText) throw new Error('No MusicXML found inside .mxl archive');
      const tune = parseMusicXML(xmlText);
      const name = tune._parsedTitle || cleanFilename(file.name.replace(/\.[^.]+$/, ''));
      addImportedSong(name, tune);
      statusEl.textContent = `✓ MXL/MusicXML · "${name}" · ${tune.bars} bars · key of ${tune.key}`;
      statusEl.className   = 'import-status import-ok';

    } else if (ext === 'mid' || ext === 'midi') {
      const buf  = await file.arrayBuffer();
      const tune = parseMIDI(buf);
      addImportedSong(file.name.replace(/\.[^.]+$/, ''), tune);
      statusEl.textContent = `✓ MIDI · ${tune.bpm} BPM · ${tune.bars} chord groups · key of ${tune.key}`;
      statusEl.className   = 'import-status import-ok';

    } else if (['gp','gp3','gp4','gp5','gp6','gp7','gpx'].includes(ext)) {
      // Guitar Pro: load the real transcription straight into the alphaTab
      // Heads player so the MELODY plays accurately. alphaTab auto-detects the
      // format from the binary header — legacy binary (.gp3/.gp4/.gp5) and the
      // modern zip containers (.gp/.gp7/.gpx) are all handled natively.
      const buf   = await file.arrayBuffer();
      const bytes = new Uint8Array(buf);
      const isZip = bytes[0] === 0x50 && bytes[1] === 0x4B; // "PK" → GP6/7/8/GPX container

      // Best-effort title for the status line (and the Heads-player label).
      let title = cleanFilename(file.name.replace(/\.[^.]+$/, '')) || 'Imported head';
      if (isZip) {
        try {
          // Title extraction is a nicety, not a requirement: if JSZip can't be
          // fetched we still hand the buffer to alphaTab and fall back to the
          // filename, so the melody always loads.
          await window.loadCdnLib('jszip');
          const zip      = await JSZip.loadAsync(buf);
          const gpifFile = zip.file('Content/score.gpif')
                        || zip.file('score.gpif')
                        || Object.values(zip.files).find(f => f.name.endsWith('.gpif') && !f.dir);
          if (gpifFile) {
            const gpifDoc = new DOMParser().parseFromString(await gpifFile.async('string'), 'text/xml');
            title = (gpifDoc.querySelector('Title')?.textContent
                  || gpifDoc.querySelector('ScoreTitle')?.textContent || title).trim() || title;
          }
        } catch(_) {}
      } else if (!isZip) {
        try { title = parseGPHeader(buf, file.name).title || title; } catch(_) {}
      }

      if (typeof window.hdLoadArrayBuffer === 'function') {
        window.hdLoadArrayBuffer(buf, title);
        statusEl.textContent = `✓ Guitar Pro .${ext}: "${title}" loaded into the Heads player — press ▶ Play Head to hear the melody`;
        statusEl.className   = 'import-status import-ok';
      } else {
        statusEl.textContent = `✗ Heads player not ready — open the Parker Heads Library panel, then re-upload`;
        statusEl.className   = 'import-status import-err';
        showToast('Heads player not ready — try again in a moment', 'warn');
      }

    } else {
      throw new Error(`Unsupported format: .${ext}`);
    }
  } catch(err) {
    statusEl.textContent = `✗ ${err.message}`;
    statusEl.className   = 'import-status import-err';
    showToast(err.message, 'error');
  }
}

// ── Drop zone ─────────────────────────────────────────────────────────────────
(function setupImporter() {
  const zone      = document.getElementById('importDropZone');
  const fileInput = document.getElementById('importFileInput');
  if (!zone || !fileInput) return;

  zone.addEventListener('dragover',  e => { e.preventDefault(); zone.classList.add('drag-over'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('drag-over');
    const f = e.dataTransfer.files[0];
    if (f) handleImportFile(f);
  });
  zone.addEventListener('click', () => fileInput.click());
  zone.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); }
  });
  fileInput.addEventListener('change', () => {
    if (fileInput.files[0]) { handleImportFile(fileInput.files[0]); fileInput.value = ''; }
  });

  // Restore previously imported tunes from localStorage
  try {
    const raw = localStorage.getItem(IMPORT_STORE_KEY);
    if (raw) {
      IMPORTED_SONGS = JSON.parse(raw) || {};
      Object.assign(SONGS, IMPORTED_SONGS);
      populateTuneDropdown();
      renderStats();
    }
  } catch(e) {}

  renderImportedList();
})();

})(); // end importer IIFE

// ─── PRACTICE INTELLIGENCE ENGINE — Step 3 ───────────────────────────────────
(function() {
'use strict';

const DB_NAME   = 'cp_practice_v1';
const DB_VER    = 1;
const MIN_SECS  = 10; // minimum session length to log
let _db         = null;

// ── IndexedDB wrapper ─────────────────────────────────────────────────────────
function openDB() {
  if (_db) return Promise.resolve(_db);
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VER);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('sessions'))
        db.createObjectStore('sessions', {keyPath:'id', autoIncrement:true});
    };
    req.onsuccess = e => { _db = e.target.result; resolve(_db); };
    req.onerror   = () => reject(req.error);
  });
}
function dbAdd(rec) {
  return openDB().then(db => new Promise((res, rej) => {
    const tx = db.transaction('sessions','readwrite');
    tx.objectStore('sessions').add(rec).onsuccess = res;
    tx.onerror = () => rej(tx.error);
  }));
}
function dbGetAll() {
  return openDB().then(db => new Promise((res, rej) => {
    const tx  = db.transaction('sessions','readonly');
    const req = tx.objectStore('sessions').getAll();
    req.onsuccess = () => res(req.result);
    req.onerror   = () => rej(req.error);
  }));
}
// R4: reconcile the two historically-separate practice stores. Expose this
// store's reader, and a unified reader that merges BOTH stores through the pure,
// tested PracticeStore.mergeStores() so every dashboard shows one deduplicated
// timeline instead of a store-specific slice. Reads lazily so it does not care
// which module's globals were assigned first.
window.__cpStoreA_getAll = dbGetAll;
window.cpGetAllSessions = function () {
  const read = fn => (typeof fn === 'function' ? Promise.resolve().then(fn) : Promise.resolve([]));
  return Promise.all([
    read(window.__cpStoreA_getAll).catch(() => []),
    read(window.__cpStoreB_getAll).catch(() => [])
  ]).then(([a, b]) => window.PracticeStore
    ? window.PracticeStore.mergeStores(a || [], b || [])
    : (a || []).concat(b || []));
};
function dbClear() {
  return openDB().then(db => new Promise((res, rej) => {
    const tx = db.transaction('sessions','readwrite');
    tx.objectStore('sessions').clear().onsuccess = res;
    tx.onerror = () => rej(tx.error);
  }));
}

// ── Session tracking ──────────────────────────────────────────────────────────
let _sessStart = null, _sessTune = null, _sessKey = null, _sessBpm = null;

function practiceStart(tune, key, bpm) {
  practiceEnd(); // flush previous
  _sessStart = Date.now();
  _sessTune  = tune;
  _sessKey   = key;
  _sessBpm   = bpm;
}

function practiceEnd() {
  if (!_sessStart || !_sessTune) return;
  const duration = Math.round((Date.now() - _sessStart) / 1000);
  _sessStart = null;
  if (duration < MIN_SECS) return;
  const rec = {tune:_sessTune, key:_sessKey, bpm:_sessBpm,
                startTime: Date.now() - duration * 1000, duration};
  dbAdd(rec).then(() => {
    // Refresh the drills dashboard (renamed from duplicate id) if it's currently open.
    const panel = document.getElementById('practiceDrillsPanel');
    if (panel && panel.open) refreshDashboard();
    // ...and the Journal, which reads BOTH stores through cpGetAllSessions().
    // This write only lands in cp_practice_v1, so without this the journal's
    // export gate would still believe there is nothing to export and keep
    // Export/Backup disabled until a reload — denying access to a session that
    // does exist. practiceEnd() also fires on pagehide/beforeunload, where the
    // refresh is a harmless no-op.
    if (typeof window.__cpRefreshJournal === 'function') window.__cpRefreshJournal();
  }).catch(() => {});
  _sessTune = null;
}

function currentTune() {
  return canonicalTuneTitle(document.getElementById('tuneSel').value);
}
function currentBpm() {
  return parseInt(document.getElementById('bpmInput').value) || 120;
}

// ── Date helpers ──────────────────────────────────────────────────────────────
function sameDay(ts, ref) {
  const d = new Date(ts), r = new Date(ref);
  return d.getFullYear()===r.getFullYear() && d.getMonth()===r.getMonth() && d.getDate()===r.getDate();
}
function fmtWhen(ts) {
  if (sameDay(ts, Date.now()))            return 'Today ' + new Date(ts).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  if (sameDay(ts, Date.now() - 864e5))    return 'Yesterday';
  return new Date(ts).toLocaleDateString([],{month:'short',day:'numeric'});
}
function fmtDur(s) {
  return s >= 60 ? `${Math.floor(s/60)}m ${s%60}s` : `${s}s`;
}

// ── Dashboard renderer ────────────────────────────────────────────────────────
async function refreshDashboard() {
  // Read the reconciled timeline across both stores (R4); the normalized record
  // is a superset, so the s.startTime / s.duration reads below are unchanged.
  const sessions = await (window.cpGetAllSessions ? window.cpGetAllSessions() : dbGetAll()).catch(() => []);

  // Aggregate
  const counts = {}, lastSeen = {};
  let totalDur = 0;
  sessions.forEach(s => {
    counts[s.tune]   = (counts[s.tune] || 0) + 1;
    lastSeen[s.tune] = Math.max(lastSeen[s.tune] || 0, s.startTime);
    totalDur        += s.duration || 0;
  });

  // Streak
  const daySet = new Set(sessions.map(s => new Date(s.startTime).toDateString()));
  let streak = 0;
  for (let d = 0; d < 90; d++) {
    if (daySet.has(new Date(Date.now() - d * 864e5).toDateString())) streak++;
    else if (d > 0) break;
  }

  // Stats row
  document.getElementById('pracStats').innerHTML = [
    `🎷 <strong>${sessions.length}</strong> sessions`,
    `⏱ <strong>${Math.round(totalDur / 60)}</strong> min`,
    `🔥 <strong>${streak}</strong>-day streak`,
    `📚 <strong>${Object.keys(counts).length}</strong> tunes practiced`
  ].map(t => `<div class="prac-stat-pill">${t}</div>`).join('');

  // Needs attention
  const allBuiltIn = Object.keys(SONGS).filter(n => !SONGS[n]._imported);
  const unpracticed = allBuiltIn.filter(n => !counts[n]);
  const rare        = allBuiltIn.filter(n => counts[n] === 1);
  const needsList   = [...new Set([...unpracticed, ...rare])].slice(0, 8);
  const needsEl     = document.getElementById('pracNeeds');
  if (needsList.length) {
    needsEl.innerHTML =
      `<div class="prac-needs-label">Needs practice (${unpracticed.length} never · ${rare.length} once)</div>` +
      `<div class="prac-chips">${
        needsList.map(n => `<button class="prac-tune-chip" data-tune="${escapeHtml(n)}">${escapeHtml(n)}</button>`).join('')
      }</div>`;
    needsEl.querySelectorAll('.prac-tune-chip').forEach(btn => {
      btn.addEventListener('click', () => drillTune(btn.dataset.tune));
    });
  } else {
    needsEl.innerHTML = sessions.length
      ? '<div class="prac-needs-label" style="color:#4caf50">✓ All tunes practiced — keep it up!</div>'
      : '';
  }

  // Recent sessions table
  const recent  = [...sessions].reverse().slice(0, 12);
  const sessEl  = document.getElementById('pracSessions');
  if (!recent.length) {
    sessEl.innerHTML = '<p class="prac-empty">No sessions yet — play through tunes to start tracking.</p>';
  } else {
    sessEl.innerHTML =
      `<table class="prac-table" aria-label="Recent practice sessions">
        <thead><tr><th>Tune</th><th>Key</th><th>BPM</th><th>Duration</th><th>When</th></tr></thead>
        <tbody>${recent.map(s =>
          `<tr>
            <td class="prac-td-tune" title="${escapeHtml(s.tune)}">${escapeHtml(s.tune)}</td>
            <td>${escapeHtml(s.key)}</td><td>${escapeHtml(s.bpm)}</td>
            <td>${escapeHtml(fmtDur(s.duration))}</td>
            <td class="prac-td-when">${escapeHtml(fmtWhen(s.startTime))}</td>
          </tr>`
        ).join('')}</tbody>
      </table>`;
  }
}

// ── Drill: select a specific tune to practice ─────────────────────────────────
function drillTune(name) {
  const t = SONGS[name]; if (!t) return;
  const sel = document.getElementById('tuneSel');
  const ks  = document.getElementById('keySel');
  sel.value = name; ks.value = t.key;
  if (typeof buildFretboard     === 'function') buildFretboard();
  if (typeof renderLeadSheet    === 'function') renderLeadSheet(name, t.key);
  if (typeof updateSectionDropdown === 'function') updateSectionDropdown();
  practiceStart(name, t.key, currentBpm());
  showToast(`Drilling: ${name}`, 'info', 2500);
}

// ── Weighted random ────────────────────────────────────────────────────────────
// Runs as an *addition* to the base random handler, not a replacement (P1-6).
// The old code cloneNode()+replaceWith()'d the button, which silently discarded
// the original random pick, the toast patch, and updateGpBadge() — leaving the
// GP badge stale and making Random a no-op when cp_practice_v1 was empty.
// Now: base handler always fires, and if we have practice data we re-pick
// on top of it with the weighted algorithm.
async function weightedRandom() {
  const sessions = await dbGetAll().catch(() => []);
  if (!sessions.length) return; // no data → let the base random handler stand
  const counts   = {};
  sessions.forEach(s => { counts[s.tune] = (counts[s.tune] || 0) + 1; });

  const entries = getFilteredTunes();
  if (!entries.length) return;

  // Weight: never practiced = 4, once = 3, twice = 2, else = 1
  const weighted = [];
  entries.forEach(([name, t]) => {
    const c = counts[name] || 0;
    const w = c === 0 ? 4 : c === 1 ? 3 : c === 2 ? 2 : 1;
    for (let i = 0; i < w; i++) weighted.push([name, t]);
  });

  const [name, t] = weighted[Math.floor(Math.random() * weighted.length)];
  const sel = document.getElementById('tuneSel');
  const ks  = document.getElementById('keySel');
  sel.value = name; ks.value = t.key;
  if (typeof buildFretboard     === 'function') buildFretboard();
  if (typeof renderLeadSheet    === 'function') renderLeadSheet(name, t.key);
  if (typeof updateSectionDropdown === 'function') updateSectionDropdown();
  // Keep the GP badge fresh — the cloneNode-based implementation used to drop this.
  if (typeof updateGpBadge      === 'function') updateGpBadge();
  practiceStart(name, t.key, currentBpm());
  const msg = (counts[name] || 0) === 0 ? `"${name}" — never practiced!` : `"${name}"`;
  showToast(`🎲 ${msg}`, 'info', 2000);
}

// ── Suggest next (least recently practiced from filter) ───────────────────────
async function suggestNext() {
  const sessions = await dbGetAll().catch(() => []);
  const lastSeen = {};
  sessions.forEach(s => { lastSeen[s.tune] = Math.max(lastSeen[s.tune]||0, s.startTime); });

  const entries = getFilteredTunes();
  if (!entries.length) { showToast('No tunes match current filter', 'warn'); return; }

  const sorted = [...entries].sort(([na],[nb]) => (lastSeen[na]||0) - (lastSeen[nb]||0));
  const pool   = sorted.slice(0, Math.max(1, Math.ceil(sorted.length * 0.25)));
  const [name, t] = pool[Math.floor(Math.random() * pool.length)];
  drillTune(name);
  showToast(`💡 Suggested: ${name}${(lastSeen[name]||0) === 0 ? ' (never practiced)' : ''}`, 'success', 3000);
}

// ── Wire up ───────────────────────────────────────────────────────────────────
(function init() {
  // P1-6 fix: attach weightedRandom as an *addition*, never replacing the
  // button. cloneNode(true)+replaceWith() used to nuke the original random
  // handler (base pick + updateGpBadge) plus the toast patch. weightedRandom
  // itself now bails when there is no cp_practice_v1 data, so the base
  // handler's pick stands and the GP badge stays fresh.
  const rnd = document.getElementById('randomTune');
  if (rnd) rnd.addEventListener('click', weightedRandom);

  // Suggest & clear buttons
  document.getElementById('pracSuggest')?.addEventListener('click', suggestNext);
  document.getElementById('pracClear')?.addEventListener('click', async () => {
    if (!confirm('Clear all practice history?')) return;
    await dbClear();
    refreshDashboard();
    showToast('Practice history cleared', 'info');
  });

  // Open drills panel → render dashboard (renamed from duplicate practicePanel id)
  document.getElementById('practiceDrillsPanel')?.addEventListener('toggle', e => {
    if (e.target.open) refreshDashboard();
  });

  // Session tracking: start on tune change or generate
  const tuneSel = document.getElementById('tuneSel');
  tuneSel?.addEventListener('change', () => {
    const name = canonicalTuneTitle(tuneSel.value);
    const key  = document.getElementById('keySel').value;
    practiceStart(name, key, currentBpm());
  }, { passive: true });

  document.getElementById('generateBtn')?.addEventListener('click', () => {
    const name = canonicalTuneTitle(document.getElementById('tuneSel').value);
    const key  = document.getElementById('keySel').value;
    if (name !== _sessTune) practiceStart(name, key, currentBpm());
  }, { passive: true });

  // Flush on page hide (more reliable than beforeunload on mobile)
  window.addEventListener('pagehide',    practiceEnd, { passive: true });
  window.addEventListener('beforeunload', practiceEnd);
  // Also flush when visibility goes hidden (tab switch)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) practiceEnd();
  }, { passive: true });
})();

})(); // end practice IIFE

// ═══════════════════════════════════════════════════════════════════════════
// PARKER HEADS LIBRARY — alphaTab notation · SoundFont audio · fretboard sync
// ═══════════════════════════════════════════════════════════════════════════
(function alphaTabHeadsModule() {
  'use strict';

  // Notation files served via GitHub Pages from /docs/.
  // GP files: full transcriptions. XML files: omnibook_xml/ subdir (MusicXML).
  // alphaTab auto-detects format from headers / file extension.
  const OMNIBOOK_BASE = 'https://quantumq1981.github.io/Parker-songbook-tool/docs/';
  const OMNIBOOK_TUNES = [
    // ── GP transcriptions (full notation + tablature) ──────────────────
    { name: 'Anthropology',           file: 'Charlie Parker - Anthropology.gp5' },
    { name: 'Au Privave',             file: 'Charlie Parker - Au Privave.gp5' },
    { name: 'Bebop',                  file: 'Charlie Parker - Bebop.gp5' },
    { name: "Billie's Bounce",        file: 'Charlie Parker - Billies Bounce.gp4' },
    { name: 'Bloomdido',              file: 'Charlie Parker - Bloomdido.gp' },
    { name: 'Blues for Alice',        file: 'Charlie Parker - Blues For Alice (ver 2).gp5' },
    { name: 'Cheryl',                 file: 'parker_charlie-cheryl.gp4' },
    { name: 'Confirmation',           file: 'Charlie Parker - Confirmation.gp' },
    { name: 'Donna Lee',              file: 'Charlie Parker - Donna Lee.gp3' },
    { name: 'Lover Man',              file: 'Charlie Parker - Loverman.gp5' },
    { name: 'Moose the Mooche',       file: 'Charlie Parker - Moose The Mooche.gpx' },
    { name: "Now's the Time",         file: 'Charlie Parker - Nows The Time.gp5' },
    { name: 'Ornithology',            file: 'Charlie Parker - Ornithology.gp3' },
    { name: "Parker's Mood",          file: 'Charlie Parker - Parkers Mood.gp4' },
    { name: 'Yardbird Suite',         file: 'Charlie Parker - Yardbird Suite.gpx' },
    // ── MusicXML transcriptions (AutoImprov Omnibook collection) ───────
    { name: 'An Oscar for Treadwell', file: 'Charlie Parker - An Oscar For Treadwell.gp' },
    { name: 'Another Hairdo',         file: 'omnibook_xml/Another_Hairdo.xml' },
    { name: 'Back Home Blues',        file: 'omnibook_xml/Back_Home_Blues.xml' },
    { name: 'Barbados',               file: 'omnibook_xml/Barbados.xml' },
    { name: 'Bird Gets the Worm',     file: "omnibook_xml/Bird_Gets_The_Worm.xml" },
    { name: 'Blue Bird',              file: 'omnibook_xml/Blue_Bird.xml' },
    { name: 'Buzzy',                  file: 'omnibook_xml/Buzzy.xml' },
    { name: 'Card Board',             file: 'omnibook_xml/Card_Board.xml' },
    { name: 'Celerity',               file: 'omnibook_xml/Celerity.xml' },
    { name: 'Chasing the Bird',       file: 'omnibook_xml/Chasing_The_Bird.xml' },
    { name: 'Chi Chi',                file: 'omnibook_xml/Chi_Chi.xml' },
    { name: 'Cosmic Rays',            file: 'omnibook_xml/Cosmic_Rays.xml' },
    { name: 'Dewey Square',           file: 'omnibook_xml/Dewey_Square.xml' },
    { name: 'Diverse',                file: 'omnibook_xml/Diverse.xml' },
    { name: 'KC Blues',               file: 'omnibook_xml/KC_Blues.xml' },
    { name: 'Kim',                    file: 'omnibook_xml/Kim_1.xml' },
    { name: 'Ko-Ko',                  file: 'omnibook_xml/Ko_Ko.xml' },
    { name: 'Laird Baird',            file: 'omnibook_xml/Laird_Baird.xml' },
    { name: 'Marmaduke',              file: 'omnibook_xml/Marmaduke.xml' },
    { name: 'Mohawk',                 file: 'omnibook_xml/Mohawk_1.xml' },
    { name: 'My Little Suede Shoes',  file: 'omnibook_xml/My_Little_Suede_Shoes.xml' },
    { name: 'Passport',               file: 'Charlie Parker - Passport.gp' },
    { name: 'Perhaps',                file: 'omnibook_xml/Perhaps.xml' },
    { name: 'Red Cross',              file: 'omnibook_xml/Red_Cross.xml' },
    { name: 'Relaxing With Lee',      file: 'omnibook_xml/Relaxing_With_Lee.xml' },
    { name: 'Scrapple from the Apple',file: 'omnibook_xml/Scrapple_From_The_Apple.xml' },
    { name: 'Segment',                file: 'omnibook_xml/Segment.xml' },
    { name: 'Shawnuff',               file: 'omnibook_xml/Shawnuff.xml' },
    { name: 'Si Si',                  file: 'omnibook_xml/Si_Si.xml' },
    { name: 'Steeplechase',           file: 'omnibook_xml/Steeplechase.xml' },
    { name: 'The Bird',               file: 'omnibook_xml/The_Bird.xml' },
    { name: 'Thriving From a Riff',   file: 'omnibook_xml/Thriving_From_A_Riff.xml' },
    { name: 'Visa',                   file: 'omnibook_xml/Visa.xml' },
    { name: 'Warming Up a Riff',      file: 'omnibook_xml/Warming_Up_A_Riff.xml' },
    // ── AlphaTex chord charts (tunes without GP/XML transcription) ───────
    { name: "Relaxin' at Camarillo",  file: 'alphatex/relaxin_at_camarillo.alphatex' },
    { name: 'Embraceable You',        file: 'alphatex/embraceable_you.alphatex' },
    { name: 'Oh, Lady Be Good',       file: 'alphatex/oh_lady_be_good.alphatex' },
    { name: 'Crazeology',             file: 'alphatex/crazeology.alphatex' },
    { name: 'Ah-Leu-Cha',            file: 'alphatex/ah_leu_cha.alphatex' },
    { name: 'Cool Blues',             file: 'Charlie Parker - Cool Blues.gp' },
    { name: 'Constellation',          file: 'alphatex/constellation.alphatex' },
    { name: 'Celebrity',              file: 'alphatex/celebrity.alphatex' },
    { name: 'Drifting on a Reed',     file: 'alphatex/drifting_on_a_reed.alphatex' },
    { name: 'Leap Frog',              file: 'alphatex/leap_frog.alphatex' },
    { name: 'Little Willie Leaps',    file: 'alphatex/little_willie_leaps.alphatex' },
    { name: 'The Hymn',               file: 'alphatex/the_hymn.alphatex' },
    { name: 'Stupendous',             file: 'alphatex/stupendous.alphatex' },
    { name: 'Bongo Bop',              file: 'alphatex/bongo_bop.alphatex' },
    { name: 'Quasimodo',              file: 'alphatex/quasimodo.alphatex' },
    { name: 'Salt Peanuts',           file: 'alphatex/salt_peanuts.alphatex' },
    { name: "Tiny's Tempo",           file: 'Charlie Parker - Tinys Tempo.gp' },
    { name: 'Meandering',             file: 'alphatex/meandering.alphatex' },
  ];

  // ── alphaTab state ────────────────────────────────────────────────────
  let api            = null;   // AlphaTabApi instance
  let atReady        = false;  // SoundFont loaded
  let atScore        = null;   // parsed Score object
  let hdLoopOn       = false;
  let hdLoopStartM   = 1;
  let hdLoopEndM     = 4;
  let hdLoopStartTick= 0;
  let hdLoopEndTick  = Infinity;
  let hdTotalMeasures= 0;
  let hdFbOn         = true;
  let currentBtn     = null;   // button that triggered the current load
  let currentTuneName = '';    // display name for the current load

  // Pre-built look-up tables for O(1) fretboard updates at bebop tempos
  // Map<pitchClass(0-11), HTMLElement[]> and Map<"eng_fret", HTMLElement>
  let pcFretMap   = null;
  let keyFretMap  = null;  // "eng_fret" → element

  const IVL_NAMES = ['R','♭2','2','♭3','3','4','♭5','5','♭6','6','♭7','7'];
  const FLAT_NMS  = ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
  // alphaTab string numbering: 1=high E, 6=low E (GuitarPro convention)
  // Our engine numbering: 1=low E, 6=high E → engineStr = 7 - atStr
  const AT_OPEN_MIDI = { 1:64, 2:59, 3:55, 4:50, 5:45, 6:40 };

  // ── Build fret element look-up tables ────────────────────────────────
  // Called once at init and again whenever the fretboard is rebuilt
  // (MutationObserver watches #fretboard for childList changes)
  function buildFretMaps() {
    pcFretMap  = new Map();
    keyFretMap = new Map();
    document.querySelectorAll('.fret[data-idx]').forEach(fr => {
      const pc = parseInt(fr.dataset.idx, 10);
      if (!pcFretMap.has(pc)) pcFretMap.set(pc, []);
      pcFretMap.get(pc).push(fr);
    });
    if (typeof findFretEl === 'function') {
      for (let eng = 1; eng <= 6; eng++) {
        for (let f = 0; f <= 12; f++) {
          const el = findFretEl(eng, f);
          if (el) keyFretMap.set(`${eng}_${f}`, el);
        }
      }
    }
  }

  // ── Fretboard: clear all heads highlights ─────────────────────────────
  function hdClearFb() {
    if (pcFretMap) {
      pcFretMap.forEach(els => els.forEach(fr =>
        fr.classList.remove('hd-active','hd-best','hd-ghost','hd-rest')
      ));
    } else {
      document.querySelectorAll('.hd-active,.hd-best,.hd-ghost,.hd-rest').forEach(fr =>
        fr.classList.remove('hd-active','hd-best','hd-ghost','hd-rest')
      );
    }
  }

  // ── Fretboard: highlight beat from alphaTab playedBeatChanged event ───
  // Runs inside requestAnimationFrame — avoids layout thrashing at 200+ BPM
  function hdHighlightBeat(beat) {
    hdClearFb();
    if (!hdFbOn || !beat) return;
    const notes = beat.notes;
    if (!notes || !notes.length) return;

    const seen = new Set();
    notes.forEach(note => {
      if (!note || note.isTieDestination || note.fret == null || note.fret < 0) return;

      const atStr    = note.string;                   // alphaTab 1=high E
      const engineSt = 7 - atStr;                    // our engine 6=high E
      const fret     = note.fret;
      const bestKey  = engineSt + '_' + fret;

      // Exact string+fret highlight (bright) — using pre-built map, O(1)
      if (!seen.has(bestKey)) {
        seen.add(bestKey);
        const bestEl = keyFretMap ? keyFretMap.get(bestKey) : null;
        if (bestEl) {
          bestEl.classList.add(note.isGhost ? 'hd-ghost' : 'hd-best');
        }
      }

      // Pitch-class siblings (soft) — O(1) via pre-built map
      const midi = (AT_OPEN_MIDI[atStr] || 64) + fret;
      const pc   = ((midi % 12) + 12) % 12;
      const pcEls = pcFretMap ? pcFretMap.get(pc) : null;
      if (pcEls) pcEls.forEach(fr => {
        if (!fr.classList.contains('hd-best') && !fr.classList.contains('hd-ghost'))
          fr.classList.add('hd-active');
      });
    });
  }

  // ── Note display: updates from alphaTab beat data ─────────────────────
  function hdUpdateDisplay(beat) {
    const nameEl = document.getElementById('headNoteName');
    const intEl  = document.getElementById('headNoteInterval');
    const typeEl = document.getElementById('headNoteType');
    const measEl = document.getElementById('headNoteMeasure');
    if (!nameEl || !beat) return;

    // Measure number from beat's bar index
    if (beat.voice && beat.voice.bar != null) {
      measEl.textContent = 'M' + (beat.voice.bar.index + 1);
    }

    const notes = (beat.notes || []).filter(n => n && !n.isTieDestination && n.fret >= 0);
    if (!notes.length) {
      nameEl.textContent = '𝄽'; intEl.textContent = 'rest'; typeEl.textContent = ''; return;
    }

    const n    = notes[0];
    const midi = (AT_OPEN_MIDI[n.string] || 64) + n.fret;
    const pc   = ((midi % 12) + 12) % 12;
    nameEl.textContent = FLAT_NMS[pc];
    typeEl.textContent = notes.length > 1 ? '+' + (notes.length - 1) + ' voices' : '';

    if (typeof lastBarData !== 'undefined' && lastBarData?.root && typeof NOTE_IDX !== 'undefined') {
      const ri  = (NOTE_IDX[lastBarData.root] || 0) % 12;
      intEl.textContent = IVL_NAMES[((pc - ri + 12) % 12)] || '';
    } else {
      intEl.textContent = '';
    }
  }

  // ── Speed preference helpers ──────────────────────────────────────────
  let savedHdSpeed = 100;  // persisted across sessions

  function hdApplySpeed(val) {
    savedHdSpeed = val;
    if (api) api.playbackSpeed = val / 100;
    const slider = document.getElementById('hdSpeedSlider');
    const label  = document.getElementById('hdSpeedLabel');
    if (slider) slider.value = val;
    if (label)  label.textContent = val + '%';
    document.querySelectorAll('#headMelodyBar .hd-sp-btn').forEach(b =>
      b.classList.toggle('hd-sp-active', parseInt(b.dataset.speed) === val)
    );
    try {
      const p = JSON.parse(localStorage.getItem('cp_songbook_v7_prefs') || '{}');
      p.hdSpeed = val;
      localStorage.setItem('cp_songbook_v7_prefs', JSON.stringify(p));
    } catch(e) {}
  }

  // ── On-demand alphaTab gate ───────────────────────────────────────────
  // alphaTab is fetched by window.loadCdnLib() the first time the user asks for
  // a head, not at page load. Callers wrap their work in atEnsure(): if the
  // library is already present the call proceeds synchronously (preserving the
  // iOS user-gesture chain for AudioContext); otherwise the action is replayed
  // once the download finishes.
  let atLibPending = false;
  let pendingHeadRetry = null;
  let headRequest = 0;
  let headAbort = null;

  function beginHeadLoad() {
    ++headRequest;
    if (headAbort) headAbort.abort();
    headAbort = null;
    return headRequest;
  }

  function atEnsure(retry) {
    if (api) return true;
    if (window.alphaTab) { atInit(); return !!api; }
    if (atLibPending) { pendingHeadRetry = retry; return false; }
    if (typeof window.loadCdnLib !== 'function') {
      const msg = document.getElementById('atLoadingMsg');
      if (msg) msg.textContent = 'alphaTab unavailable — check network';
      return false;
    }
    atLibPending = true;
    pendingHeadRetry = retry;
    const bar     = document.getElementById('headMelodyBar');
    const wrap    = document.getElementById('atScoreWrap');
    const overlay = document.getElementById('atLoadingOverlay');
    const loadMsg = document.getElementById('atLoadingMsg');
    if (bar)     bar.classList.add('hd-visible');
    if (wrap)    { wrap.classList.remove('at-empty'); wrap.classList.add('at-loaded'); }
    if (overlay) overlay.classList.remove('at-hidden');
    if (loadMsg) loadMsg.textContent = 'Loading notation engine…';
    // Two-argument .then() on purpose: the rejection handler must see download
    // failures only. A trailing .catch() would also swallow anything retry()
    // throws and mislabel a renderer bug as a network problem.
    window.loadCdnLib('alphatab').then(
      () => {
        atLibPending = false;
        const latest = pendingHeadRetry;
        pendingHeadRetry = null;
        if (typeof latest === 'function') latest();
      },
      err => {
        atLibPending = false;
        pendingHeadRetry = null;
        console.warn('[Heads] alphaTab failed to load.', err);
        if (loadMsg) loadMsg.textContent = 'alphaTab unavailable — check network';
        if (typeof showToast === 'function') showToast('alphaTab unavailable — check network', 'error');
      }
    );
    return false;
  }

  // ── Initialize alphaTab API (lazy — triggered on first head load) ─────
  function atInit() {
    if (api || !window.alphaTab) {
      if (!window.alphaTab) {
        const msg = document.getElementById('atLoadingMsg');
        if (msg) msg.textContent = 'alphaTab unavailable — check network';
      }
      return;
    }
    const container = document.getElementById('atScore');
    if (!container) return;

    const overlay = document.getElementById('atLoadingOverlay');
    const loadMsg = document.getElementById('atLoadingMsg');
    if (overlay) overlay.classList.remove('at-hidden');
    if (loadMsg) loadMsg.textContent = 'Loading SoundFont…';

    // Render scale tuned per device — smaller on narrow phones so more measures fit
    const vw = window.innerWidth;
    const atScale = vw < 480 ? 0.72 : vw < 768 ? 0.80 : vw < 1024 ? 0.88 : 0.92;

    try {
      api = new alphaTab.AlphaTabApi(container, {
        display: {
          layoutMode: 1,       // 1 = Horizontal (GuitarPro-style linear scroll)
          staveProfile: 3,     // 3 = TabMixed (standard notation + TAB)
          scale: atScale
        },
        player: {
          enablePlayer: true,
          enableUserInteraction: true,
          soundFont: 'https://cdn.jsdelivr.net/npm/@coderline/alphatab@1.8.3/dist/soundfont/sonivox.sf2',
          scrollMode: 2,       // 2 = Continuous cursor following
          scrollElement: container  // scroll #atScore (not its overflow:hidden parent)
        }
      });
    } catch(err) {
      api = null;
      if (typeof showToast === 'function') showToast('alphaTab init error: ' + err.message, 'error');
      if (overlay) overlay.classList.add('at-hidden');
      return;
    }

    // Apply persisted speed immediately after API creation
    if (savedHdSpeed !== 100) api.playbackSpeed = savedHdSpeed / 100;

    // ── SoundFont ready ───────────────────────────────────────────────
    api.playerReady.on(() => {
      atReady = true;
      if (overlay) overlay.classList.add('at-hidden');
      if (typeof showToast === 'function') showToast('Player ready — SoundFont loaded', 'success', 1800);
    });

    // ── Score parsed ──────────────────────────────────────────────────
    api.scoreLoaded.on(score => {
      atScore = score;
      hdTotalMeasures = score.masterBars ? score.masterBars.length : 0;

      // Update button to loaded state
      if (currentBtn) {
        currentBtn.classList.remove('hd-loading');
        currentBtn.classList.add('hd-loaded');
        currentBtn.textContent = '✓ ' + currentTuneName;
      }

      // Update title with actual score title (may differ from button label)
      const titleEl = document.getElementById('headMelodyTitle');
      if (titleEl) titleEl.textContent = '🎵 ' + (score.title || currentTuneName);

      // Reset note display to ready state
      const ni = document.getElementById('headNoteInterval');
      if (ni) ni.textContent = 'Press Play';

      // Update loop UI
      const loopInfo = document.getElementById('hdLoopInfo');
      if (loopInfo) loopInfo.textContent = '(' + hdTotalMeasures + ' total)';
      const loopEnd = document.getElementById('hdLoopEnd');
      if (loopEnd) { loopEnd.value = Math.min(4, hdTotalMeasures); hdLoopEndM = Math.min(4, hdTotalMeasures); }

      if (typeof showToast === 'function')
        showToast((score.title || currentTuneName) + ' — ready', 'success', 1800);

      // ── Track selector ────────────────────────────────────────────────
      // GP files often have multiple tracks (melody, chords, bass, drums).
      // Default to rendering track 0 only (usually the melody line).
      // The selector lets the user switch to any track or view all.
      const trackRow  = document.getElementById('hdTrackRow');
      const trackBtns = document.getElementById('hdTrackBtns');
      if (trackRow && trackBtns) {
        trackBtns.innerHTML = '';
        const tracks = score.tracks || [];

        if (tracks.length > 1) {
          // Auto-select a melody track if one is named as such (e.g. Confirmation's
          // "Electric Bass (Melody)" vs "(Chords)"), otherwise default to all tracks.
          const melodyTrack = tracks.find(t =>
            t.name && t.name.toLowerCase().includes('melody')
          );
          const defaultTracks = melodyTrack ? [melodyTrack] : tracks;

          // "All" button — active only when no specific melody track auto-selected
          const allBtn = document.createElement('button');
          allBtn.className = 'hd-track-btn' + (melodyTrack ? '' : ' hd-tb-active');
          allBtn.textContent = 'All';
          allBtn.addEventListener('click', () => {
            trackBtns.querySelectorAll('.hd-track-btn').forEach(b => b.classList.remove('hd-tb-active'));
            allBtn.classList.add('hd-tb-active');
            api.renderTracks(tracks);
          });
          trackBtns.appendChild(allBtn);

          // One button per track
          tracks.forEach((track) => {
            const tb = document.createElement('button');
            const isDefault = track === melodyTrack;
            tb.className = 'hd-track-btn' + (isDefault ? ' hd-tb-active' : '');
            tb.textContent = track.name || ('Track ' + (tracks.indexOf(track) + 1));
            tb.addEventListener('click', () => {
              trackBtns.querySelectorAll('.hd-track-btn').forEach(b => b.classList.remove('hd-tb-active'));
              tb.classList.add('hd-tb-active');
              api.renderTracks([track]);
            });
            trackBtns.appendChild(tb);
          });

          trackRow.style.display = 'flex';
          api.renderTracks(defaultTracks);
        } else {
          trackRow.style.display = 'none';
        }
      }

      // Re-build fret maps in case fretboard was rebuilt
      buildFretMaps();
    });

    // ── Note event → fretboard + display (core sync loop) ────────────
    // requestAnimationFrame batches DOM mutations with browser paint cycle.
    // This prevents layout thrashing at bebop tempos (200+ BPM = 300ms/beat).
    api.playedBeatChanged.on(beat => {
      if (!beat) return;
      requestAnimationFrame(() => {
        hdHighlightBeat(beat);
        hdUpdateDisplay(beat);
      });
    });

    // ── Player state → button label ───────────────────────────────────
    api.playerStateChanged.on(args => {
      const playing = args.state === 1; // PlayerState.Playing = 1
      const btn = document.getElementById('headPlayBtn');
      if (btn) btn.textContent = playing ? '⏸ Pause' : '▶ Play Head';
      window.reportTransportState?.(playing, 'practice');
    });

    // ── Playback finished ─────────────────────────────────────────────
    api.playerFinished.on(() => {
      hdClearFb();
      const fill = document.getElementById('hdProgressFill');
      if (fill) fill.style.width = '0';
      const btn = document.getElementById('headPlayBtn');
      if (btn) btn.textContent = '▶ Play Head';
      window.reportTransportState?.(false, 'practice');
      if (hdLoopOn && api) setTimeout(() => api.play(), 60);
    });

    // ── Position changed → progress bar + loop enforcement ───────────
    // Loop is enforced by seeking api.tickPosition when endTick is crossed.
    // api.tickPosition is a read/write property — setting it seeks immediately.
    api.playerPositionChanged.on(args => {
      const pct = args.endTime > 0 ? (args.currentTime / args.endTime) * 100 : 0;
      const fill = document.getElementById('hdProgressFill');
      if (fill) fill.style.width = Math.min(100, pct) + '%';

      if (hdLoopOn && args.currentTick >= hdLoopEndTick && api) {
        api.tickPosition = hdLoopStartTick;
      }
    });

    // ── Error handler ─────────────────────────────────────────────────
    api.error.on(err => {
      const msg = (err && (err.message || err)) || 'unknown error';
      if (typeof showToast === 'function') showToast('alphaTab: ' + msg, 'error');
      if (overlay) overlay.classList.add('at-hidden');
      if (currentBtn) {
        currentBtn.classList.remove('hd-loading');
        currentBtn.classList.add('hd-error');
        currentBtn.textContent = '✗ ' + currentTuneName;
      }
    });

    buildFretMaps();

    // Rebuild maps whenever the fretboard DOM is replaced (key change etc.)
    const fb = document.getElementById('fretboard');
    if (fb) {
      new MutationObserver(() => { if (pcFretMap) buildFretMaps(); })
        .observe(fb, { childList: true });
    }
  }

  // ── Destroy instance cleanly (no orphaned audio contexts / listeners) ─
  function atDestroy() {
    beginHeadLoad();
    pendingHeadRetry = null;
    if (!api) return;
    try { api.stop(); } catch(e) {}
    try { api.destroy(); } catch(e) {}
    api = null; atReady = false; atScore = null;
    pcFretMap = null; keyFretMap = null;
    hdClearFb();
    const fill = document.getElementById('hdProgressFill');
    if (fill) fill.style.width = '0';
    const wrap = document.getElementById('atScoreWrap');
    if (wrap) { wrap.classList.add('at-empty'); wrap.classList.remove('at-loaded'); }
    const overlay = document.getElementById('atLoadingOverlay');
    if (overlay) overlay.classList.add('at-hidden');
  }

  // ── Convert measure index → tick position in loaded score ────────────
  function measureToTick(idx) {
    if (!atScore || !atScore.masterBars) return 0;
    const bar = atScore.masterBars[Math.max(0, Math.min(idx, atScore.masterBars.length - 1))];
    return bar ? bar.start : 0;
  }

  function refreshLoopTicks() {
    hdLoopStartTick = measureToTick(hdLoopStartM - 1);
    const nextBar   = atScore?.masterBars?.[hdLoopEndM];
    hdLoopEndTick   = nextBar ? nextBar.start : Infinity;
  }

  // ── Load a GuitarPro file into alphaTab via URL ────────────────────────
  // alphaTab fetches the binary file itself and auto-detects the format
  // from the binary header — no AlphaTex conversion required.
  // ── Keep the lead-sheet chart in sync with the loaded head ────────────
  // Selecting a head auto-selects its matching song chart so the chords on
  // screen follow the melody — one action instead of two. No-op when the head
  // has no matching chart or the chart is already selected (so no redundant
  // re-render, and no loop: #tuneSel's change handlers never load a head).
  function hdSyncChart(headName) {
    const sel = document.getElementById('tuneSel');
    if (!sel || !sel.options.length) return;
    const canon = (typeof canonicalTuneTitle === 'function')
      ? canonicalTuneTitle(headName) : headName;
    let match = null;
    for (const o of sel.options) {
      if (o.value === canon ||
          (typeof canonicalTuneTitle === 'function' && canonicalTuneTitle(o.value) === canon)) {
        match = o.value; break;
      }
    }
    if (!match || sel.value === match) return;
    sel.value = match;
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function hdFetch(tune, btn) {
    const requestId = beginHeadLoad();
    // Auto-select the matching lead-sheet chart first, independent of the audio
    // engine, so the chart follows the head even if alphaTab isn't ready yet.
    hdSyncChart(tune.name);
    // Downloads alphaTab on first use, then re-enters hdFetch with the same args.
    if (!atEnsure(() => hdFetch(tune, btn))) return;

    // Stop + clear any currently-loaded tune before switching
    try { api.stop(); } catch(e) {}
    hdClearFb();
    const trackRow = document.getElementById('hdTrackRow');
    if (trackRow) trackRow.style.display = 'none';

    currentBtn       = btn;
    currentTuneName  = tune.name;

    // Reset all other grid buttons to plain (unloaded) state
    document.querySelectorAll('.head-btn').forEach(b => {
      if (b !== btn) {
        b.classList.remove('hd-loaded', 'hd-loading', 'hd-error');
        if (b.dataset.tuneName) b.textContent = b.dataset.tuneName;
      }
    });

    if (btn) {
      btn.classList.remove('hd-error');
      btn.classList.add('hd-loading');
      btn.textContent = '⏳ ' + tune.name;
    }

    const bar     = document.getElementById('headMelodyBar');
    const titleEl = document.getElementById('headMelodyTitle');
    const wrap    = document.getElementById('atScoreWrap');
    const overlay = document.getElementById('atLoadingOverlay');
    const loadMsg = document.getElementById('atLoadingMsg');

    if (bar)     bar.classList.add('hd-visible');
    if (titleEl) titleEl.textContent = '🎵 ' + tune.name + ' — loading…';
    if (wrap)    { wrap.classList.remove('at-empty'); wrap.classList.add('at-loaded'); }
    if (overlay) overlay.classList.remove('at-hidden');
    if (loadMsg) loadMsg.textContent = 'Loading ' + tune.name + '…';

    // Reset note display
    const nd = document.getElementById('headNoteName');     if (nd) nd.textContent = '▶';
    const ni = document.getElementById('headNoteInterval'); if (ni) ni.textContent = 'Loading…';
    const nt = document.getElementById('headNoteType');     if (nt) nt.textContent = '';
    const nm = document.getElementById('headNoteMeasure');  if (nm) nm.textContent = '';

    // AlphaTex chord charts are fetched as text and loaded via api.tex().
    // All other formats (GP, MusicXML) are fetched as ArrayBuffer and loaded via api.load().
    const url = OMNIBOOK_BASE + encodeURIComponent(tune.file);
    const isAlphaTex = tune.file.endsWith('.alphatex');
    const controller = new AbortController();
    headAbort = controller;
    fetch(url, { signal: controller.signal })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return isAlphaTex ? r.text() : r.arrayBuffer(); })
      .then(data => {
        if (requestId === headRequest && api) isAlphaTex ? api.tex(data) : api.load(data);
      })
      .catch(err => {
        if (requestId !== headRequest || err.name === 'AbortError') return;
        if (currentBtn) {
          currentBtn.classList.remove('hd-loading');
          currentBtn.classList.add('hd-error');
          currentBtn.textContent = '✗ ' + currentTuneName;
        }
        if (bar)     bar.classList.remove('hd-visible');
        if (overlay) overlay.classList.add('at-hidden');
        if (typeof showToast === 'function') showToast('Could not load ' + currentTuneName + ': ' + err.message, 'error');
      }).finally(() => {
        if (headAbort === controller) headAbort = null;
      });
  }

  // ── Tune grid ─────────────────────────────────────────────────────────
  function hdRenderGrid(filter) {
    const grid    = document.getElementById('headsGrid');
    const countEl = document.getElementById('headsCount');
    if (!grid) return;
    grid.innerHTML = '';
    const f = (filter || '').toLowerCase();
    let n = 0;
    OMNIBOOK_TUNES.forEach(tune => {
      if (f && !tune.name.toLowerCase().includes(f)) return;
      n++;
      const btn = document.createElement('button');
      btn.className = 'head-btn';
      btn.setAttribute('aria-label', 'Load head: ' + tune.name);
      btn.dataset.tuneName = tune.name;
      btn.textContent = tune.name;
      btn.addEventListener('click', () => hdFetch(tune, btn));
      grid.appendChild(btn);
    });
    if (countEl) countEl.textContent = n + ' / ' + OMNIBOOK_TUNES.length;
  }

  // ── Import hook: render uploaded MusicXML as notation in the player ─────
  // Guitar Pro uploads are owned by the Import panel (handleImportFile →
  // window.hdLoadArrayBuffer); this hook only mirrors MusicXML uploads into
  // the player so the notation is visible alongside the parsed chord chart.
  function attachImportHook() {
    const fi = document.getElementById('importFileInput');
    if (!fi) return;
    fi.addEventListener('change', function() {
      const file = fi.files[0];
      if (!file) return;
      const ext = file.name.split('.').pop().toLowerCase();
      if (!['xml','mxl'].includes(ext)) return; // GP handled by handleImportFile
      const reader = new FileReader();
      reader.onload = ev => window.hdLoadArrayBuffer(ev.target.result, file.name.replace(/\.[^.]+$/, ''));
      reader.readAsArrayBuffer(file);
    }, { passive: true });
  }

  // ── Public API exposed to the rest of the page ────────────────────────

  // Load a local Guitar Pro / MusicXML ArrayBuffer straight into the player so
  // the melody plays accurately. Used by the Import panel (handleImportFile)
  // for uploaded .gp/.gp3/.gp4/.gp5/.gp7/.gpx files. alphaTab auto-detects the
  // format from the binary header — no AlphaTex conversion required.
  window.hdLoadArrayBuffer = function(buf, displayName) {
    beginHeadLoad();
    if (!atEnsure(() => window.hdLoadArrayBuffer(buf, displayName))) return;
    const name = (displayName || 'Imported head').toString();
    currentBtn      = null;
    currentTuneName = name;

    // Reset all grid buttons — this ad-hoc upload isn't one of them.
    document.querySelectorAll('.head-btn').forEach(b => {
      b.classList.remove('hd-loaded', 'hd-loading', 'hd-error');
      if (b.dataset.tuneName) b.textContent = b.dataset.tuneName;
    });

    const bar      = document.getElementById('headMelodyBar');
    const titleEl  = document.getElementById('headMelodyTitle');
    const wrap     = document.getElementById('atScoreWrap');
    const overlay  = document.getElementById('atLoadingOverlay');
    const loadMsg  = document.getElementById('atLoadingMsg');
    const trackRow = document.getElementById('hdTrackRow');

    if (bar)      bar.classList.add('hd-visible');
    if (titleEl)  titleEl.textContent = '🎵 ' + name + ' — loading…';
    if (wrap)     { wrap.classList.remove('at-empty'); wrap.classList.add('at-loaded'); }
    if (overlay)  overlay.classList.remove('at-hidden');
    if (loadMsg)  loadMsg.textContent = 'Loading ' + name + '…';
    if (trackRow) trackRow.style.display = 'none';

    const panel = document.getElementById('headsPanel');
    if (panel) panel.open = true;

    try { api.stop(); } catch(e) {}
    hdClearFb();
    api.load(buf); // ArrayBuffer / Uint8Array — alphaTab auto-detects format
  };

  // Returns the matching OMNIBOOK_TUNES entry for a tune name, or null.
  window.hdHasGP = function(tuneName) {
    if (!tuneName) return null;
    const lower = tuneName.toLowerCase().trim();
    return OMNIBOOK_TUNES.find(t =>
      lower.includes(t.name.toLowerCase()) || t.name.toLowerCase().includes(lower)
    ) || null;
  };

  // Open the Heads panel and load the GP file matching tuneName (if any).
  window.hdAutoLoad = function(tuneName) {
    const match = window.hdHasGP(tuneName);
    if (!match) return;
    const panel = document.getElementById('headsPanel');
    if (panel && !panel.open) panel.open = true;
    // No atInit() here — hdFetch() below runs atEnsure(), which downloads
    // alphaTab on demand and replays hdFetch once it is ready.
    // Find grid button for smooth visual feedback (may be null if filtered away)
    let btn = null;
    document.querySelectorAll('.head-btn').forEach(b => {
      if (b.dataset.tuneName === match.name) btn = b;
    });
    hdFetch(match, btn);
  };

  // Load an AlphaTex string into the player (for lick/section preview).
  window.hdPreviewLick = function(alphaTex, displayName) {
    const requestId = beginHeadLoad();
    const panel   = document.getElementById('headsPanel');
    const wasOpen = panel && panel.open;

    // Open the panel if needed — but DON'T call atInit/api.tex yet.
    // The <details> element paints asynchronously after panel.open = true,
    // so #atScore has zero dimensions until the next browser frame.
    if (panel && !panel.open) panel.open = true;

    function doLoad() {
      if (requestId !== headRequest) return;
      if (!atEnsure(doLoad)) return;
      try { api.stop(); } catch(e) {}
      hdClearFb();

      currentBtn      = null;
      currentTuneName = displayName || 'Lick';

      document.querySelectorAll('.head-btn').forEach(b => {
        b.classList.remove('hd-loaded', 'hd-loading', 'hd-error');
        if (b.dataset.tuneName) b.textContent = b.dataset.tuneName;
      });

      const bar      = document.getElementById('headMelodyBar');
      const titleEl  = document.getElementById('headMelodyTitle');
      const wrap     = document.getElementById('atScoreWrap');
      const overlay  = document.getElementById('atLoadingOverlay');
      const loadMsg  = document.getElementById('atLoadingMsg');
      const trackRow = document.getElementById('hdTrackRow');

      if (bar)      bar.classList.add('hd-visible');
      if (titleEl)  titleEl.textContent = '🎵 ' + currentTuneName;
      if (wrap)     { wrap.classList.remove('at-empty'); wrap.classList.add('at-loaded'); }
      if (overlay)  overlay.classList.remove('at-hidden');
      if (loadMsg)  loadMsg.textContent = 'Loading ' + currentTuneName + '…';
      if (trackRow) trackRow.style.display = 'none';

      // api.tex() is the explicit AlphaTex loader — api.load() treats strings as URLs
      if (typeof api.tex === 'function') {
        api.tex(alphaTex);
      } else {
        // Fallback for older alphaTab builds that don't expose tex()
        api.load('\\' + alphaTex.replace(/^\\/,''));
      }

      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    if (!wasOpen) {
      // Wait two animation frames so the browser paints the panel and
      // #atScore gets real dimensions before alphaTab tries to render into it.
      requestAnimationFrame(() => requestAnimationFrame(doLoad));
    } else {
      doLoad();
    }
  };

  // ── Wire up all controls ──────────────────────────────────────────────
  function hdInit() {
    hdRenderGrid('');

    // NOTE: atInit() is intentionally NOT called on panel toggle.
    // On iOS, the <details> toggle event fires asynchronously from the tap
    // and is no longer inside the user-gesture context — creating an
    // AudioContext there puts it in a suspended state that can't be resumed.
    // atInit() is only called from direct click handlers (hdFetch, hdAutoLoad,
    // hdPreviewLick) where iOS correctly treats it as a user gesture.
    document.getElementById('headsSearch')?.addEventListener('input', e => {
      hdRenderGrid(e.target.value);
    });

    // Play / Pause — called synchronously in a click handler so iOS
    // accepts this as a user gesture and allows audio context resume.
    document.getElementById('headPlayBtn')?.addEventListener('click', () => {
      if (!api) { if (typeof showToast === 'function') showToast('Load a head first', 'warn'); return; }
      // Explicitly resume the app's AudioContext on iOS before delegating to alphaTab
      if (typeof audioContext !== 'undefined' && audioContext && audioContext.state === 'suspended') {
        audioContext.resume().catch(() => {});
      }
      if (!atReady) {
        if (typeof showToast === 'function') showToast('Audio loading — try again in a moment', 'warn');
        // Still attempt play; alphaTab may handle the resume internally
      }
      api.playPause();
    });

    // Stop + reset position
    document.getElementById('headStopBtn')?.addEventListener('click', () => {
      if (!api) return;
      api.stop();
      hdClearFb();
      const fill = document.getElementById('hdProgressFill');
      if (fill) fill.style.width = '0';
    });

    // Loop toggle → recompute tick boundaries from current score
    document.getElementById('headLoopToggle')?.addEventListener('click', function() {
      hdLoopOn = !hdLoopOn;
      this.textContent = hdLoopOn ? '⟳ Loop: On' : '⟳ Loop: Off';
      this.classList.toggle('btn-loop-on', hdLoopOn);
      if (hdLoopOn && atScore) refreshLoopTicks();
    });

    // Fretboard highlight toggle
    document.getElementById('headFbToggle')?.addEventListener('click', function() {
      hdFbOn = !hdFbOn;
      this.textContent = hdFbOn ? '🎸 Fretboard: On' : '🎸 Fretboard: Off';
      if (!hdFbOn) hdClearFb();
    });

    // Restore persisted speed and sync UI before API exists
    try {
      const p = JSON.parse(localStorage.getItem('cp_songbook_v7_prefs') || '{}');
      if (p.hdSpeed) hdApplySpeed(parseInt(p.hdSpeed));
    } catch(e) {}

    // Tempo-scaling slider → api.playbackSpeed (0.25–1.5 range)
    document.getElementById('hdSpeedSlider')?.addEventListener('input', function() {
      hdApplySpeed(parseInt(this.value));
    });

    // Speed preset buttons
    document.querySelectorAll('#headMelodyBar .hd-sp-btn').forEach(btn => {
      btn.addEventListener('click', () => hdApplySpeed(parseInt(btn.dataset.speed)));
    });

    // Loop range inputs → refresh tick boundaries
    document.getElementById('hdLoopStart')?.addEventListener('input', e => {
      hdLoopStartM = Math.max(1, parseInt(e.target.value) || 1);
      if (hdLoopOn && atScore) refreshLoopTicks();
    });
    document.getElementById('hdLoopEnd')?.addEventListener('input', e => {
      hdLoopEndM = Math.max(1, parseInt(e.target.value) || 1);
      if (hdLoopOn && atScore) refreshLoopTicks();
    });

    // Stop head when user selects a different lead-sheet tune
    document.getElementById('tuneSel')?.addEventListener('change', () => {
      if (api) { api.stop(); hdClearFb(); }
    }, { passive: true });

    // Proper lifecycle teardown — destroy API on page unload to prevent
    // orphaned Web Audio contexts and detached DOM nodes
    window.addEventListener('pagehide', atDestroy, { passive: true });

    attachImportHook();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hdInit);
  } else {
    hdInit();
  }

})(); // end alphaTabHeadsModule

// ═══════════════════════════════════════════════════════════════════════════
// MAIN NOTATION VIEWER — AlphaTab standard notation + TAB in the lead sheet
// Provides tabbed switching between Chord Grid, Notation, and Tab views.
// Binds transposition to the global keySel dropdown via AlphaTab's
// transpositionPitches setting, and exposes playback controls for the viewer.
// ═══════════════════════════════════════════════════════════════════════════
(function alphaTabNotationModule() {
  'use strict';

  // Full catalog — GP files (preferred) + MusicXML for remaining tunes.
  // Mirrors the Heads Library panel catalog exactly.
  const OMNIBOOK_BASE = 'https://quantumq1981.github.io/Parker-songbook-tool/docs/';
  const OMNIBOOK_TUNES = [
    // ── GP transcriptions ──────────────────────────────────────────────
    { name: 'Anthropology',           file: 'Charlie Parker - Anthropology.gp5' },
    { name: 'Au Privave',             file: 'Charlie Parker - Au Privave.gp5' },
    { name: 'Bebop',                  file: 'Charlie Parker - Bebop.gp5' },
    { name: "Billie's Bounce",        file: 'Charlie Parker - Billies Bounce.gp4' },
    { name: 'Bloomdido',              file: 'Charlie Parker - Bloomdido.gp' },
    { name: 'Blues for Alice',        file: 'Charlie Parker - Blues For Alice (ver 2).gp5' },
    { name: 'Cheryl',                 file: 'parker_charlie-cheryl.gp4' },
    { name: 'Confirmation',           file: 'Charlie Parker - Confirmation.gp' },
    { name: 'Donna Lee',              file: 'Charlie Parker - Donna Lee.gp3' },
    { name: 'Lover Man',              file: 'Charlie Parker - Loverman.gp5' },
    { name: 'Moose the Mooche',       file: 'Charlie Parker - Moose The Mooche.gpx' },
    { name: "Now's the Time",         file: 'Charlie Parker - Nows The Time.gp5' },
    { name: 'Ornithology',            file: 'Charlie Parker - Ornithology.gp3' },
    { name: "Parker's Mood",          file: 'Charlie Parker - Parkers Mood.gp4' },
    { name: 'Yardbird Suite',         file: 'Charlie Parker - Yardbird Suite.gpx' },
    // ── MusicXML transcriptions (AutoImprov Omnibook collection) ───────
    { name: 'An Oscar for Treadwell', file: 'Charlie Parker - An Oscar For Treadwell.gp' },
    { name: 'Another Hairdo',         file: 'omnibook_xml/Another_Hairdo.xml' },
    { name: 'Back Home Blues',        file: 'omnibook_xml/Back_Home_Blues.xml' },
    { name: 'Barbados',               file: 'omnibook_xml/Barbados.xml' },
    { name: 'Bird Gets the Worm',     file: 'omnibook_xml/Bird_Gets_The_Worm.xml' },
    { name: 'Blue Bird',              file: 'omnibook_xml/Blue_Bird.xml' },
    { name: 'Buzzy',                  file: 'omnibook_xml/Buzzy.xml' },
    { name: 'Card Board',             file: 'omnibook_xml/Card_Board.xml' },
    { name: 'Celerity',               file: 'omnibook_xml/Celerity.xml' },
    { name: 'Chasing the Bird',       file: 'omnibook_xml/Chasing_The_Bird.xml' },
    { name: 'Chi Chi',                file: 'omnibook_xml/Chi_Chi.xml' },
    { name: 'Cosmic Rays',            file: 'omnibook_xml/Cosmic_Rays.xml' },
    { name: 'Dewey Square',           file: 'omnibook_xml/Dewey_Square.xml' },
    { name: 'Diverse',                file: 'omnibook_xml/Diverse.xml' },
    { name: 'KC Blues',               file: 'omnibook_xml/KC_Blues.xml' },
    { name: 'Kim',                    file: 'omnibook_xml/Kim_1.xml' },
    { name: 'Ko-Ko',                  file: 'omnibook_xml/Ko_Ko.xml' },
    { name: 'Laird Baird',            file: 'omnibook_xml/Laird_Baird.xml' },
    { name: 'Marmaduke',              file: 'omnibook_xml/Marmaduke.xml' },
    { name: 'Mohawk',                 file: 'omnibook_xml/Mohawk_1.xml' },
    { name: 'My Little Suede Shoes',  file: 'omnibook_xml/My_Little_Suede_Shoes.xml' },
    { name: 'Passport',               file: 'Charlie Parker - Passport.gp' },
    { name: 'Perhaps',                file: 'omnibook_xml/Perhaps.xml' },
    { name: 'Red Cross',              file: 'omnibook_xml/Red_Cross.xml' },
    { name: 'Relaxing With Lee',      file: 'omnibook_xml/Relaxing_With_Lee.xml' },
    { name: 'Scrapple from the Apple',file: 'omnibook_xml/Scrapple_From_The_Apple.xml' },
    { name: 'Segment',                file: 'omnibook_xml/Segment.xml' },
    { name: 'Shawnuff',               file: 'omnibook_xml/Shawnuff.xml' },
    { name: 'Si Si',                  file: 'omnibook_xml/Si_Si.xml' },
    { name: 'Steeplechase',           file: 'omnibook_xml/Steeplechase.xml' },
    { name: 'The Bird',               file: 'omnibook_xml/The_Bird.xml' },
    { name: 'Thriving From a Riff',   file: 'omnibook_xml/Thriving_From_A_Riff.xml' },
    { name: 'Visa',                   file: 'omnibook_xml/Visa.xml' },
    { name: 'Warming Up a Riff',      file: 'omnibook_xml/Warming_Up_A_Riff.xml' },
    // ── AlphaTex chord charts (tunes without GP/XML transcription) ───────
    { name: "Relaxin' at Camarillo",  file: 'alphatex/relaxin_at_camarillo.alphatex' },
    { name: 'Embraceable You',        file: 'alphatex/embraceable_you.alphatex' },
    { name: 'Oh, Lady Be Good',       file: 'alphatex/oh_lady_be_good.alphatex' },
    { name: 'Crazeology',             file: 'alphatex/crazeology.alphatex' },
    { name: 'Ah-Leu-Cha',            file: 'alphatex/ah_leu_cha.alphatex' },
    { name: 'Cool Blues',             file: 'Charlie Parker - Cool Blues.gp' },
    { name: 'Constellation',          file: 'alphatex/constellation.alphatex' },
    { name: 'Celebrity',              file: 'alphatex/celebrity.alphatex' },
    { name: 'Drifting on a Reed',     file: 'alphatex/drifting_on_a_reed.alphatex' },
    { name: 'Leap Frog',              file: 'alphatex/leap_frog.alphatex' },
    { name: 'Little Willie Leaps',    file: 'alphatex/little_willie_leaps.alphatex' },
    { name: 'The Hymn',               file: 'alphatex/the_hymn.alphatex' },
    { name: 'Stupendous',             file: 'alphatex/stupendous.alphatex' },
    { name: 'Bongo Bop',              file: 'alphatex/bongo_bop.alphatex' },
    { name: 'Quasimodo',              file: 'alphatex/quasimodo.alphatex' },
    { name: 'Salt Peanuts',           file: 'alphatex/salt_peanuts.alphatex' },
    { name: "Tiny's Tempo",           file: 'Charlie Parker - Tinys Tempo.gp' },
    { name: 'Meandering',             file: 'alphatex/meandering.alphatex' },
  ];

  // Resolve AlphaTab enum values at runtime so the code is safe across builds.
  // Fallback numerics match the @coderline/alphatab@1.8.3 StaveProfile / LayoutMode enums.
  const SP_SCORE = () => window.alphaTab?.StaveProfile?.Score        ?? 2;
  const SP_TAB   = () => window.alphaTab?.StaveProfile?.Tab          ?? 3;
  const LM_PAGE  = () => window.alphaTab?.LayoutMode?.Page           ?? 0;
  const LM_HORIZ = () => window.alphaTab?.LayoutMode?.Horizontal     ?? 1;

  let api            = null;   // AlphaTabApi instance (lazy-created)
  let atScore        = null;   // Parsed Score object
  let currentView    = 'grid'; // 'grid' | 'notation' | 'tab'
  let loadedTuneName = '';     // Friendly name of the currently loaded GP tune
  let pendingLoad    = null;   // { tune, semitones } deferred until atInit() completes
  let savedAtSpeed   = 100;   // persisted playback speed %
  let notationRequest = 0;
  let notationAbort = null;

  function invalidateNotationLoad() {
    ++notationRequest;
    if (notationAbort) notationAbort.abort();
    notationAbort = null;
    pendingLoad = null;
    atScore = null;
    loadedTuneName = '';
    return notationRequest;
  }

  // ── Speed helper ────────────────────────────────────────────────────────
  function atApplySpeed(val) {
    savedAtSpeed = val;
    if (api) api.playbackSpeed = val / 100;
    const slider = document.getElementById('atMainSpeedSlider');
    const label  = document.getElementById('atMainSpeedLabel');
    if (slider) slider.value = val;
    if (label)  label.textContent = val + '%';
    document.querySelectorAll('.at-sp-presets .hd-sp-btn').forEach(b =>
      b.classList.toggle('hd-sp-active', parseInt(b.dataset.speed) === val)
    );
    try {
      const p = JSON.parse(localStorage.getItem('cp_songbook_v7_prefs') || '{}');
      p.atSpeed = val;
      localStorage.setItem('cp_songbook_v7_prefs', JSON.stringify(p));
    } catch(e) {}
  }

  // ── Helpers ────────────────────────────────────────────────────────────

  // Semitone delta from originalKey → targetKey, mapped to [-5, +6]
  // NOTE_IDX is a const in the outer script scope — accessible directly, not via window.*
  function getSemitones(originalKey, targetKey) {
    if (!originalKey || !targetKey) return 0;
    const iv = ((NOTE_IDX[targetKey] - NOTE_IDX[originalKey]) % 12 + 12) % 12;
    return iv > 6 ? iv - 12 : iv;
  }

  // Look up the composed key for a tune from the global SONGS object
  // SONGS is a const in the outer script scope — accessible directly, not via window.*
  function getTuneOriginalKey(tuneName) {
    const name = typeof canonicalTuneTitle === 'function'
      ? canonicalTuneTitle(tuneName) : tuneName;
    return (SONGS[name] || SONGS[tuneName])?.key || null;
  }

  // Return the OMNIBOOK_TUNES entry matching a tune name, or null
  function findOmnibookTune(tuneName) {
    if (!tuneName) return null;
    const lower = tuneName.toLowerCase().trim();
    return OMNIBOOK_TUNES.find(t =>
      lower.includes(t.name.toLowerCase()) || t.name.toLowerCase().includes(lower)
    ) || null;
  }

  // ── AlphaTab initialization (lazy — called on first Notation/Tab open) ─
  // The library itself is also lazy: loadCdnLib('alphatab') fetches it on the
  // first call and then re-enters atInit(), which drains `pendingLoad`. The
  // overlay carries the "downloading" state so the wait is never silent.
  let atLibPending = false;

  function atShowUnavailable(text) {
    const msg = document.getElementById('atMainLoadMsg');
    if (msg) msg.textContent = text;
    const ov = document.getElementById('atMainOverlay');
    if (ov) ov.classList.remove('at-hidden');
  }

  function atInit() {
    if (api) return;

    if (!window.alphaTab) {
      if (atLibPending) return;
      if (typeof window.loadCdnLib !== 'function') {
        atShowUnavailable('alphaTab library unavailable — check network');
        return;
      }
      atLibPending = true;
      atShowUnavailable('Loading notation engine…');
      // Two-argument .then(): only download failures reach the second handler,
      // so a throw inside the re-entrant atInit() is not reported as a network
      // error (and stays visible as a real error).
      window.loadCdnLib('alphatab').then(
        () => { atLibPending = false; atInit(); },
        err => {
          atLibPending = false;
          console.warn('[Notation] alphaTab failed to load.', err);
          atShowUnavailable('alphaTab library unavailable — check network');
        }
      );
      return;
    }

    const container = document.getElementById('atMainScore');
    if (!container) return;

    const overlay = document.getElementById('atMainOverlay');
    const loadMsg = document.getElementById('atMainLoadMsg');
    if (overlay) overlay.classList.remove('at-hidden');
    if (loadMsg) loadMsg.textContent = 'Initializing notation engine…';

    const vw      = window.innerWidth;
    const scale   = vw < 480 ? 0.70 : vw < 768 ? 0.78 : vw < 1024 ? 0.88 : 0.92;
    const layout  = vw < 768 ? LM_HORIZ() : LM_PAGE();
    const profile = currentView === 'tab' ? SP_TAB() : SP_SCORE();

    try {
      api = new alphaTab.AlphaTabApi(container, {
        display: {
          layoutMode:   layout,
          staveProfile: profile,
          scale:        scale
        },
        player: {
          enablePlayer:          true,
          enableUserInteraction: true,
          soundFont: 'https://cdn.jsdelivr.net/npm/@coderline/alphatab@1.8.3/dist/soundfont/sonivox.sf2',
          scrollMode:    2,           // continuous cursor
          scrollElement: container
        }
      });
    } catch (err) {
      api = null;
      if (overlay) overlay.classList.add('at-hidden');
      if (typeof showToast === 'function') showToast('Notation viewer init error: ' + err.message, 'error');
      return;
    }

    // Apply persisted speed immediately after API creation
    if (savedAtSpeed !== 100) api.playbackSpeed = savedAtSpeed / 100;

    // SoundFont ready — hide spinner
    api.playerReady.on(() => {
      const ov = document.getElementById('atMainOverlay');
      if (ov) ov.classList.add('at-hidden');
    });

    // Score parsed — hide spinner, auto-select melody track in multi-track files
    api.scoreLoaded.on(score => {
      atScore = score;
      const ov = document.getElementById('atMainOverlay');
      if (ov) ov.classList.add('at-hidden');
      const tracks = score.tracks || [];
      if (tracks.length > 1) {
        const mel = tracks.find(t => t.name && t.name.toLowerCase().includes('melody'));
        if (mel) api.renderTracks([mel]);
      }
    });

    // Play state → button label
    api.playerStateChanged.on(args => {
      const btn = document.getElementById('atMainPlayBtn');
      if (btn) btn.textContent = args.state === 1 ? '⏸ Pause' : '▶ Play';
      window.reportTransportState?.(args.state === 1, 'notation');
    });

    api.playerFinished.on(() => {
      const btn = document.getElementById('atMainPlayBtn');
      if (btn) btn.textContent = '▶ Play';
      window.reportTransportState?.(false, 'notation');
    });

    // Error
    api.error.on(err => {
      const msg = (err && (err.message || err)) || 'unknown error';
      if (typeof showToast === 'function') showToast('Notation: ' + msg, 'error');
      const ov = document.getElementById('atMainOverlay');
      if (ov) ov.classList.add('at-hidden');
    });

    // Drain any load that was queued during init
    if (pendingLoad) {
      const { tune, semitones, requestId } = pendingLoad;
      pendingLoad = null;
      _fetchAndLoad(tune, semitones, requestId);
    }
  }

  // ── Fetch GP file and pass ArrayBuffer to api.load() ──────────────────
  function _fetchAndLoad(tune, semitones, requestId) {
    if (requestId !== notationRequest) return;
    const overlay = document.getElementById('atMainOverlay');
    const loadMsg = document.getElementById('atMainLoadMsg');
    if (overlay) overlay.classList.remove('at-hidden');
    if (loadMsg) loadMsg.textContent = 'Loading ' + tune.name + '…';

    const emptyEl = document.getElementById('atMainEmpty');
    if (emptyEl) emptyEl.style.display = 'none';

    const url = OMNIBOOK_BASE + encodeURIComponent(tune.file);
    const isAlphaTex = tune.file.endsWith('.alphatex');
    const controller = new AbortController();
    notationAbort = controller;
    fetch(url, { signal: controller.signal })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return isAlphaTex ? r.text() : r.arrayBuffer(); })
      .then(data => {
        if (!api || requestId !== notationRequest) return;
        if (isAlphaTex) {
          // AlphaTex chord charts are in concert pitch — transposition not applied
          api.settings.display.transpositionPitches = [0];
          api.updateSettings();
          api.tex(data);
        } else {
          if (semitones !== 0) {
            api.settings.display.transpositionPitches = [semitones];
            api.updateSettings();
          }
          api.load(data);
        }
        loadedTuneName = tune.name;
      })
      .catch(err => {
        if (requestId !== notationRequest || err.name === 'AbortError') return;
        if (overlay) overlay.classList.add('at-hidden');
        if (typeof showToast === 'function')
          showToast('Notation load failed: ' + err.message, 'error');
      }).finally(() => {
        if (notationAbort === controller) notationAbort = null;
      });
  }

  // ── Public: load notation for tuneName transposed to targetKey ─────────
  function loadNotation(tuneName, targetKey) {
    const requestId = invalidateNotationLoad();
    const tune    = findOmnibookTune(tuneName);
    const emptyEl = document.getElementById('atMainEmpty');

    if (!tune) {
      // No GP file for this tune — show the "not available" message
      if (emptyEl) emptyEl.style.display = '';
      document.getElementById('atMainOverlay')?.classList.add('at-hidden');
      return;
    }
    if (emptyEl) emptyEl.style.display = 'none';

    const origKey   = getTuneOriginalKey(tuneName) || targetKey || 'C';
    const semitones = getSemitones(origKey, targetKey || origKey);

    if (!api) {
      // Queue the load; atInit() will drain it once the instance is ready
      pendingLoad = { tune, semitones, requestId };
      atInit();
    } else {
      _fetchAndLoad(tune, semitones, requestId);
    }
  }

  // ── Apply live transposition to an already-loaded score ───────────────
  // Called when the user changes key via keySel without switching tunes.
  function applyTranspose(targetKey) {
    if (!api || !atScore || !loadedTuneName) return;
    const origKey   = getTuneOriginalKey(loadedTuneName) || targetKey;
    const semitones = getSemitones(origKey, targetKey);
    // One pitch offset per track; extend array to cover all tracks in the score
    const pitches = (atScore.tracks || [{ }]).map(() => semitones);
    api.settings.display.transpositionPitches = pitches;
    api.updateSettings();
    api.render();
  }

  // ── Change stave profile without reloading the score ──────────────────
  function setStaveProfile(view) {
    if (!api) return;
    api.settings.display.staveProfile = view === 'tab' ? SP_TAB() : SP_SCORE();
    api.updateSettings();
    api.render();
  }

  // ── Switch the visible view (chord grid / notation / tab) ─────────────
  function switchView(view) {
    if (!['grid', 'notation', 'tab'].includes(view)) return;
    const previousView = currentView;
    currentView = view;

    const sheet     = document.getElementById('sheet');
    const container = document.getElementById('alphatab-container');

    // Update ARIA + visual state of tab buttons
    document.querySelectorAll('.at-view-tab').forEach(t => {
      const active = t.dataset.view === view;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (view === 'grid') {
      if (pendingLoad || notationAbort) invalidateNotationLoad();
      if (previousView !== 'grid' && api) {
        try { api.stop(); } catch (e) {} // do not leave hidden notation playback running
        window.reportTransportState?.(false);
      }
      if (sheet)     sheet.classList.remove('is-disarmed');
      if (container) {
        container.classList.add('is-disarmed');
        container.classList.remove('is-armed');
      }
    } else {
      if (sheet)     sheet.classList.add('is-disarmed');
      if (container) {
        container.classList.add('is-armed');
        container.classList.remove('is-disarmed');
      }

      if (api && atScore) {
        // Score already loaded — just switch the rendering profile
        setStaveProfile(view);
      } else {
        // First open of Notation/Tab: load the currently selected tune
        const tuneSel = document.getElementById('tuneSel');
        const keySel  = document.getElementById('keySel');
        if (tuneSel?.value) loadNotation(tuneSel.value, keySel?.value);
      }
    }

    // Persist preference alongside existing localStorage prefs
    try {
      const prefs = JSON.parse(localStorage.getItem('cp_songbook_v7_prefs') || '{}');
      prefs.notationView = view;
      localStorage.setItem('cp_songbook_v7_prefs', JSON.stringify(prefs));
    } catch (e) {}
    document.dispatchEvent(new Event('cp:navigation'));
  }

  // Expose the view switcher + current-view read for the deep-link router.
  window.__cpApplyView = switchView;
  window.__cpGetView   = function () { return currentView; };

  // ── Wire up all controls ───────────────────────────────────────────────
  function atNotInit() {
    // Tab navigation buttons
    document.querySelectorAll('.at-view-tab').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Tune dropdown change → reload notation (small delay so keySel is updated first)
    document.getElementById('tuneSel')?.addEventListener('change', () => {
      if (currentView === 'grid') return;
      setTimeout(() => {
        const tuneSel = document.getElementById('tuneSel');
        const keySel  = document.getElementById('keySel');
        if (tuneSel?.value) loadNotation(tuneSel.value, keySel?.value);
      }, 60);
    }, { passive: true });

    // Generate button → reload notation for the newly generated sheet
    document.getElementById('generateBtn')?.addEventListener('click', () => {
      if (currentView === 'grid') return;
      const tuneSel = document.getElementById('tuneSel');
      const keySel  = document.getElementById('keySel');
      if (tuneSel?.value) loadNotation(tuneSel.value, keySel?.value);
    }, { passive: true });

    // Key change → transpose the loaded score, or replace an in-flight load.
    document.getElementById('keySel')?.addEventListener('change', e => {
      if (currentView === 'grid') return;
      if (!atScore) {
        const tuneName = document.getElementById('tuneSel')?.value;
        if (tuneName) loadNotation(tuneName, e.target.value);
      } else if (atScore) applyTranspose(e.target.value);
    }, { passive: true });

    // Play / Pause
    document.getElementById('atMainPlayBtn')?.addEventListener('click', () => {
      if (!api) {
        if (typeof showToast === 'function') showToast('Load a tune first', 'warn');
        return;
      }
      // Resume iOS AudioContext from a direct click handler (user-gesture context)
      if (typeof audioContext !== 'undefined' && audioContext?.state === 'suspended') {
        audioContext.resume().catch(() => {});
      }
      api.playPause();
    });

    // Stop
    document.getElementById('atMainStopBtn')?.addEventListener('click', () => {
      if (api) api.stop();
    });

    // Restore persisted speed
    try {
      const p = JSON.parse(localStorage.getItem('cp_songbook_v7_prefs') || '{}');
      if (p.atSpeed) atApplySpeed(parseInt(p.atSpeed));
    } catch(e) {}

    // Speed slider — api.playbackSpeed accepts 0.25–1.5
    document.getElementById('atMainSpeedSlider')?.addEventListener('input', function () {
      atApplySpeed(parseInt(this.value, 10));
    });

    // Speed preset buttons
    document.querySelectorAll('.at-sp-presets .hd-sp-btn').forEach(btn => {
      btn.addEventListener('click', () => atApplySpeed(parseInt(btn.dataset.speed)));
    });

    // Responsive resize → toggle Page / Horizontal layout mode
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!api) return;
        const newMode = window.innerWidth < 768 ? LM_HORIZ() : LM_PAGE();
        if (api.settings.display.layoutMode !== newMode) {
          api.settings.display.layoutMode = newMode;
          api.updateSettings();
          api.render();
        }
      }, 250);
    }, { passive: true });

    // Restore saved view preference (after initial lead-sheet render settles)
    try {
      const prefs = JSON.parse(localStorage.getItem('cp_songbook_v7_prefs') || '{}');
      if (prefs.notationView && prefs.notationView !== 'grid') {
        setTimeout(() => switchView(prefs.notationView), 0);
      }
    } catch (e) {}

    // Lifecycle cleanup — destroy API on unload to free AudioContext
    window.addEventListener('pagehide', () => {
      invalidateNotationLoad();
      if (!api) return;
      try { api.stop(); } catch (e) {}
      try { api.destroy(); } catch (e) {}
      api = null;
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', atNotInit);
  } else {
    atNotInit();
  }
})(); // end alphaTabNotationModule

// ═══════════════════════════════════════════════════════════════════════════
// REAL-TIME PITCH DETECTOR
// Uses getUserMedia + AudioWorklet (js/pitch-processor.js, YIN algorithm)
// to detect the fundamental frequency of the user's instrument in real time.
// Highlights the detected note on the fretboard, shows name + cents deviation,
// indicates whether the note is in the current bar's scale, and tracks an
// in-scale percentage across the session.
// Audio is processed entirely on-device — nothing leaves the browser.
// ═══════════════════════════════════════════════════════════════════════════
(function pitchModule() {
  'use strict';

  let pitchCtx   = null;  // dedicated AudioContext for pitch detection
  let micStream  = null;  // MediaStream from getUserMedia
  let workletNode = null; // AudioWorkletNode running the YIN processor
  let isListening = false;

  // In-scale tracking
  let _inCount  = 0;  // detected notes that landed in the current bar's scale
  let _totCount = 0;  // total detected notes this session

  // ── Frequency → note conversion ───────────────────────────────────────
  const NOTE_NAMES_SHARP = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
  const NOTE_NAMES_FLAT  = ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];

  function freqToNote(freq) {
    if (freq <= 0) return null;
    // Equal-tempered: A4 = 440 Hz = MIDI 69
    const raw    = 12 * Math.log2(freq / 440) + 69;
    const midi   = Math.round(raw);
    const cents  = Math.round((raw - midi) * 100);
    const pc     = ((midi % 12) + 12) % 12;
    return { pc, midi, cents, name: NOTE_NAMES_SHARP[pc], nameFlat: NOTE_NAMES_FLAT[pc] };
  }

  // Grade against the visible library scale when one is selected; otherwise
  // use the selected lead-sheet bar. A library scale has no chord/guide tones.
  function getScalePcs() {
    if (activeScalePractice) return activeScalePractice.pcs;
    if (typeof lastBarData === 'undefined' || !lastBarData) return null;
    const { root, scale } = lastBarData;
    if (!root || !scale) return null;
    const sk   = scale.split('/')[0].trim();
    const ivs  = (typeof SCALE_IVS !== 'undefined' && SCALE_IVS[sk]) || [0,2,4,5,7,9,11];
    const ri   = (typeof NOTE_IDX !== 'undefined' && NOTE_IDX[root]) ?? 0;
    return new Set(ivs.map(i => (ri + i) % 12));
  }

  // ── Fretboard: highlight detected pitch class ─────────────────────────
  // Track only the cells we lit last frame. At ~86 Hz this lets us toggle a
  // handful of elements instead of re-scanning all ~90 fret cells with
  // document.querySelectorAll('.fret') on every detected pitch.
  let _litCells = [];

  function highlightPc(pc) {
    for (let i = 0; i < _litCells.length; i++) _litCells[i].classList.remove('pitch-live');
    _litCells = [];
    // Pull the cells for this pitch-class straight from the prebuilt index — O(1) lookup, no DOM scan.
    const cells = (typeof _pcIndex !== 'undefined' && _pcIndex.get(pc)) || null;
    if (cells) {
      for (let i = 0; i < cells.length; i++) { cells[i].classList.add('pitch-live'); _litCells.push(cells[i]); }
    }
  }

  function clearHighlight() {
    for (let i = 0; i < _litCells.length; i++) _litCells[i].classList.remove('pitch-live');
    _litCells = [];
  }

  // ── UI update (called on each detected frequency) ─────────────────────
  // Pitch-display elements are static markup — resolve them once instead of
  // 5× getElementById on every detected pitch (~86 Hz).
  let _pels = null;
  function pitchEls() {
    if (_pels) return _pels;
    _pels = {
      noteEl:    document.getElementById('pitchNote'),
      centsEl:   document.getElementById('pitchCents'),
      inScaleEl: document.getElementById('pitchInScale'),
      meterEl:   document.getElementById('pitchMeterBar'),
      scoreEl:   document.getElementById('pitchScore'),
    };
    return _pels;
  }

  function onFrequency(freq) {
    const { noteEl, centsEl, inScaleEl, meterEl, scoreEl } = pitchEls();

    if (freq < 0) {
      // Silence / no pitch detected
      if (noteEl)  noteEl.textContent = '—';
      if (centsEl) centsEl.textContent = '±0¢';
      if (inScaleEl) { inScaleEl.textContent = ''; inScaleEl.className = 'pitch-inscale'; }
      clearHighlight();
      return;
    }

    const note = freqToNote(freq);
    if (!note) return;

    // Note name
    if (noteEl) noteEl.textContent = note.name;

    // Cents deviation with sign
    const sign = note.cents >= 0 ? '+' : '';
    if (centsEl) centsEl.textContent = sign + note.cents + '¢';

    // In-scale check
    const scalePcs = getScalePcs();
    if (scalePcs) {
      const inScale = scalePcs.has(note.pc);
      _totCount++;
      if (inScale) _inCount++;
      if (inScaleEl) {
        inScaleEl.textContent = inScale ? '✓ in scale' : '○ out of scale';
        inScaleEl.className   = 'pitch-inscale ' + (inScale ? 'in' : 'out');
      }
      // Running in-scale % meter
      const pct = _totCount > 0 ? Math.round((_inCount / _totCount) * 100) : 0;
      if (meterEl) {
        meterEl.style.width      = pct + '%';
        meterEl.style.background = pct >= 80 ? '#76ff03' : pct >= 60 ? '#ffeb3b' : '#ff5722';
      }
      if (scoreEl) scoreEl.textContent = pct + '% in-scale (' + _totCount + ' notes)';
    } else {
      if (inScaleEl) { inScaleEl.textContent = ''; inScaleEl.className = 'pitch-inscale'; }
    }

    // Fretboard highlight
    highlightPc(note.pc);

    // ── Pitch Scoring: grade each detected note against bar context ──
    if (!activeScalePractice && typeof PitchScoring !== 'undefined' && typeof lastBarData !== 'undefined' && lastBarData) {
      try {
        const bd = lastBarData;
        const ri = (typeof NOTE_IDX !== 'undefined' && NOTE_IDX[bd.root]) ?? 0;
        const sk = (bd.scale || '').split('/')[0].trim();
        const sivs = (typeof SCALE_IVS !== 'undefined' && SCALE_IVS[sk]) || [0,2,4,5,7,9,11];
        const sSet = new Set(sivs.map(function(i) { return (ri + i) % 12; }));
        const cq = typeof normalizeChordQuality === 'function' ? normalizeChordQuality(bd.chord || '') : 'dom7';
        const CHORD_IVS = { maj7: [0,4,7,11], m7: [0,3,7,10], dom7: [0,4,7,10], halfdim: [0,3,6,10], dim: [0,3,6,9] };
        const civs = CHORD_IVS[cq] || [0,4,7,10];
        const cSet = new Set(civs.map(function(i) { return (ri + i) % 12; }));
        var GT_MAP = { maj7: [4,11], m7: [3,10], dom7: [4,10], halfdim: [3,10], dim: [3,9] };
        var givs = GT_MAP[cq] || [4,10];
        var gSet = new Set(givs.map(function(i) { return (ri + i) % 12; }));
        var grade = PitchScoring.gradeNote(note.pc, note.cents, cSet, sSet, gSet);
        if (typeof _barGrades !== 'undefined') _barGrades.push(grade);
        if (!grade.weight && typeof _lastPassClean !== 'undefined') _lastPassClean = false;
      } catch (e) {}
    }

    // ── Call & Response: feed detected pitch to matcher ──
    if (typeof _crState !== 'undefined' && _crState === 2 && _crMatcher) {
      var crResult = _crMatcher.feed(note.pc);
      if (crResult === 'complete') {
        _crState = 3;
      }
    }
  }

  // ── Start microphone + AudioWorklet ───────────────────────────────────
  async function startListening() {
    if (!navigator.mediaDevices?.getUserMedia) {
      if (typeof showToast === 'function') showToast('Microphone API not supported in this browser', 'error');
      return;
    }
    if (!window.AudioWorklet) {
      if (typeof showToast === 'function') showToast('AudioWorklet not supported — try Chrome or Firefox', 'error');
      return;
    }

    try {
      micStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      });
    } catch (err) {
      const msg = err.name === 'NotAllowedError' ? 'Microphone access denied' : 'Could not access microphone: ' + err.message;
      if (typeof showToast === 'function') showToast(msg, 'error');
      return;
    }

    try {
      pitchCtx = new AudioContext({ latencyHint: 'interactive' });
      // Resolve the worklet path relative to the page URL so it works in both
      // GitHub Pages subdirectory and local-server setups.
      const workerUrl = new URL('./js/pitch-processor.js', document.baseURI).href;
      await pitchCtx.audioWorklet.addModule(workerUrl);
      const src = pitchCtx.createMediaStreamSource(micStream);
      workletNode = new AudioWorkletNode(pitchCtx, 'pitch-processor');
      workletNode.port.onmessage = e => onFrequency(e.data);
      src.connect(workletNode);
      // workletNode intentionally NOT connected to destination (silent monitoring)
      isListening = true;
    } catch (err) {
      stopListening();
      if (typeof showToast === 'function') showToast('Pitch detector init failed: ' + err.message, 'error');
    }
  }

  // ── Stop and clean up ─────────────────────────────────────────────────
  function stopListening() {
    isListening = false;
    if (workletNode) { try { workletNode.disconnect(); } catch(e) {} workletNode = null; }
    if (pitchCtx)    { try { pitchCtx.close(); }         catch(e) {} pitchCtx    = null; }
    if (micStream)   { micStream.getTracks().forEach(t => t.stop()); micStream = null; }
    clearHighlight();
    _inCount = 0; _totCount = 0;
    const display = document.getElementById('pitchDisplay');
    if (display) display.classList.remove('pd-active');
  }

  // ── Toggle button ─────────────────────────────────────────────────────
  function init() {
    const btn = document.getElementById('togglePitch');
    if (!btn) return;

    document.addEventListener('cp:pitch-context-change', () => {
      _inCount = 0; _totCount = 0;
      const meter = document.getElementById('pitchMeterBar');
      const score = document.getElementById('pitchScore');
      const inScale = document.getElementById('pitchInScale');
      if (meter) meter.style.width = '0%';
      if (score) score.textContent = '';
      if (inScale) { inScale.textContent = ''; inScale.className = 'pitch-inscale'; }
    });

    btn.addEventListener('click', async () => {
      if (isListening) {
        stopListening();
        btn.textContent = '🎤 Pitch: OFF';
        btn.classList.remove('btn-pitch-on');
      } else {
        btn.textContent = '⏳ Starting…';
        btn.disabled = true;
        await startListening();
        btn.disabled = false;
        if (isListening) {
          btn.textContent = '🎤 Pitch: ON';
          btn.classList.add('btn-pitch-on');
          const display = document.getElementById('pitchDisplay');
          if (display) display.classList.add('pd-active');
        } else {
          btn.textContent = '🎤 Pitch: OFF';
        }
      }
    });

    // Stop on page unload
    window.addEventListener('pagehide', stopListening, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(); // end pitchModule

// ═══════════════════════════════════════════════════════════════════════════
// PRACTICE SESSION TRACKER
// Logs tune / key / BPM / duration per practice session via IndexedDB.
// Drives the Practice Journal panel, streak counter, dropdown annotations,
// CSV export, and weighted-random tune selection (under-practiced tunes get
// up to 4× the probability of well-practised ones).
// ═══════════════════════════════════════════════════════════════════════════
(function practiceModule() {
  'use strict';

  // ── Thin IndexedDB wrapper ─────────────────────────────────────────────
  const DB_NAME = 'cp_practice_db', DB_VER = 1, STORE = 'sessions';
  let _db = null;

  function dbOpen() {
    if (_db) return Promise.resolve(_db);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) {
          const s = db.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
          s.createIndex('by_tune', 'tune');
          s.createIndex('by_date', 'date');
        }
      };
      req.onsuccess = e => { _db = e.target.result; resolve(_db); };
      req.onerror   = e => reject(e.target.error);
    });
  }

  function dbAdd(rec) {
    return dbOpen().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).add(rec).onsuccess = e => resolve(e.target.result);
      tx.onerror = e => reject(e.target.error);
    }));
  }

  function dbGetAll() {
    return dbOpen().then(db => new Promise((resolve, reject) => {
      const req = db.transaction(STORE, 'readonly').objectStore(STORE).getAll();
      req.onsuccess = e => resolve(e.target.result || []);
      req.onerror   = e => reject(e.target.error);
    }));
  }
  // R4: expose the canonical (journal) store so the unified reader and JSON
  // restore can reach it. This DB carries the richer shape (date, ts, indexes).
  window.__cpStoreB_getAll = dbGetAll;
  window.__cpStoreB_add    = dbAdd;

  // ── Helpers ────────────────────────────────────────────────────────────
  function fmtDuration(secs) {
    return Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
  }

  function todayStr() { return new Date().toISOString().slice(0, 10); }

  function calcStreak(sessions) {
    const dateSet = new Set(sessions.map(r => r.date).filter(Boolean));
    if (!dateSet.size) return 0;
    let streak = 0;
    const d = new Date();
    if (!dateSet.has(todayStr())) d.setDate(d.getDate() - 1); // allow gap for today
    while (dateSet.has(d.toISOString().slice(0, 10))) {
      streak++;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  // ── Session state ──────────────────────────────────────────────────────
  const MIN_SECS = 30;
  let _tune = null, _key = null, _bpm = null, _start = null, _ticker = null;
  let _sessionCounts = {}; // { tuneName: count } — refreshed after each dbGetAll()

  function sessionStart(tune, key, bpm) {
    sessionEnd(); // save any in-flight session first
    // Canonicalize the tune title so this DB (cp_practice_db) agrees with the
    // other one (cp_practice_v1) on keys — otherwise an aliased tune (e.g.
    // "Au Private 1" vs "Au Privave") splits into two rows across the two
    // dashboards, and "never practiced" sets diverge (P0-2 in the audit).
    if (typeof canonicalTuneTitle === 'function' && tune) {
      tune = canonicalTuneTitle(tune);
    }
    _tune = tune; _key = key; _bpm = bpm; _start = Date.now();
    const activeEl = document.getElementById('pjActive');
    const tuneEl   = document.getElementById('pjActiveTune');
    const timerEl  = document.getElementById('pjTimer');
    if (activeEl) activeEl.style.display = '';
    if (tuneEl)   tuneEl.textContent = tune;
    if (timerEl)  timerEl.textContent = '0:00';
    clearInterval(_ticker);
    _ticker = setInterval(() => {
      if (timerEl && _start) timerEl.textContent = fmtDuration(Math.floor((Date.now() - _start) / 1000));
    }, 1000);
  }

  function sessionEnd() {
    if (!_start) return;
    clearInterval(_ticker);
    const secs = Math.floor((Date.now() - _start) / 1000);
    const rec = { tune: _tune, key: _key, bpm: _bpm, duration: secs, date: todayStr(), ts: Date.now() };
    _start = null; _tune = null;
    const activeEl = document.getElementById('pjActive');
    if (activeEl) activeEl.style.display = 'none';
    if (secs < MIN_SECS) return; // ignore accidental tune clicks
    dbAdd(rec).then(() => refreshJournal()).catch(() => {});
  }

  // ── Journal rendering ──────────────────────────────────────────────────
  function refreshJournal() {
    // Reconciled read across both stores (R4). mergeStores already returns
    // newest-first, but sort defensively in case the fallback path is taken.
    (window.cpGetAllSessions ? window.cpGetAllSessions() : dbGetAll()).then(sessions => {
      sessions.sort((a, b) => (b.ts || 0) - (a.ts || 0));

      const totalSecs = sessions.reduce((s, r) => s + (r.duration || 0), 0);
      const h = Math.floor(totalSecs / 3600);
      const m = Math.floor((totalSecs % 3600) / 60);

      const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      set('pjTotalSessions', sessions.length);
      set('pjTotalTime', h + 'h ' + m + 'm');
      const streak = calcStreak(sessions);
      set('pjStreak', streak > 0 ? streak + ' day streak 🔥' : '');

      /* Finding 4: Export CSV and Backup were fully enabled above an empty
         table — a false affordance that produced an empty file. Gate them on
         having something to export, and hide the column header row so the
         empty state reads as "nothing here yet" rather than "a table failed
         to load". Restore stays enabled on purpose: merging a backup into an
         empty journal is precisely its use case. */
      const hasSessions = sessions.length > 0;
      for (const id of ['pjExportBtn', 'pjExportJsonBtn']) {
        const btn = document.getElementById(id);
        if (!btn) continue;
        btn.disabled = !hasSessions;
        btn.setAttribute('aria-disabled', String(!hasSessions));
      }
      const exportHint = document.getElementById('pjExportHint');
      if (exportHint) exportHint.style.display = hasSessions ? 'none' : '';
      const thead = document.getElementById('pjTableHead');
      if (thead) thead.hidden = !hasSessions;

      const tbody = document.getElementById('pjTableBody');
      if (tbody) {
        tbody.innerHTML = sessions.length
          ? sessions.slice(0, 10).map(r =>
              `<tr><td>${escapeHtml((r.date || '').slice(5).replace('-', '/'))}</td>` +
              `<td title="${escapeHtml(r.tune || '')}">${escapeHtml((r.tune || '—').slice(0, 22))}</td>` +
              `<td>${escapeHtml(r.key || '—')}</td><td>${escapeHtml(r.bpm || '—')}</td>` +
              `<td>${escapeHtml(fmtDuration(r.duration || 0))}</td></tr>`
            ).join('')
          : '<tr><td colspan="5" class="pj-empty">No sessions yet — generate a lead sheet to begin tracking</td></tr>';
      }

      // Build count map then annotate the tune dropdown
      _sessionCounts = {};
      sessions.forEach(r => { if (r.tune) _sessionCounts[r.tune] = (_sessionCounts[r.tune] || 0) + 1; });
      annotateDropdown();
    }).catch(() => {});
  }

  // Append session count to each dropdown option.
  // Uses dataset.baseName so re-annotation is idempotent after dropdown rebuilds.
  function annotateDropdown() {
    const sel = document.getElementById('tuneSel');
    if (!sel) return;
    Array.from(sel.options).forEach(opt => {
      if (!opt.dataset.baseName) opt.dataset.baseName = opt.textContent;
      const n = _sessionCounts[opt.value] || 0;
      opt.textContent = n > 0 ? opt.dataset.baseName + '  ×' + n : opt.dataset.baseName;
    });
  }

  // ── CSV export ─────────────────────────────────────────────────────────
  function exportCSV(sessions) {
    const rows = [['Date', 'Tune', 'Key', 'BPM', 'Duration (s)']];
    sessions.sort((a, b) => (b.ts || 0) - (a.ts || 0))
      .forEach(r => rows.push([r.date, r.tune, r.key, r.bpm, r.duration]));
    // Neutralise spreadsheet formula injection: a cell beginning with = + - @
    // (or a tab/CR) is treated as a formula by Excel/Sheets. Imported tune
    // titles are user-supplied, so prefix such cells with a single quote.
    const csvCell = v => {
      let s = String(v ?? '');
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    };
    const csv  = rows.map(r => r.map(csvCell).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = 'cp_practice_log.csv';
    document.body.appendChild(a); a.click();
    document.body.removeChild(a); URL.revokeObjectURL(url);
  }

  // ── JSON backup / restore (R4 — cross-device continuity seam) ───────────
  // Backup exports the reconciled timeline across both stores; restore merges a
  // backup into the canonical (journal) store, adding only sessions not already
  // present (idempotent — re-importing the same file is a no-op).
  function exportJSON() {
    (window.cpGetAllSessions ? window.cpGetAllSessions() : dbGetAll()).then(sessions => {
      const payload = {
        app: 'charlie-parker-songbook',
        kind: 'practice-journal-backup',
        version: 1,
        exportedAt: new Date().toISOString(),
        sessions: sessions
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement('a');
      a.href = url; a.download = 'cp_practice_backup.json';
      document.body.appendChild(a); a.click();
      document.body.removeChild(a); URL.revokeObjectURL(url);
      if (typeof showToast === 'function') showToast('⬇ Backed up ' + sessions.length + ' sessions', 'success');
    }).catch(() => { if (typeof showToast === 'function') showToast('Backup failed', 'error'); });
  }

  function importJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      let parsed;
      try { parsed = JSON.parse(reader.result); }
      catch (e) { if (typeof showToast === 'function') showToast('Restore failed — not valid JSON', 'error'); return; }
      const incoming = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.sessions) ? parsed.sessions : null);
      if (!incoming) { if (typeof showToast === 'function') showToast('Restore failed — no sessions found', 'error'); return; }
      const PS = window.PracticeStore;
      dbGetAll().then(existing => {
        const existingNorm = PS ? PS.dedupe(existing) : existing.slice();
        const toAdd = [];
        incoming.forEach(rec => {
          const n = PS ? PS.normalizeSession(rec) : rec;
          if (!n || !(n.duration > 0)) return;
          const dup = PS
            ? existingNorm.some(e => PS.isSameSession(e, n))
            : existingNorm.some(e => e.tune === n.tune && e.ts === n.ts);
          if (!dup) {
            toAdd.push({ tune: n.tune, key: n.key, bpm: n.bpm, duration: n.duration, date: n.date, ts: n.ts });
            existingNorm.push(n);
          }
        });
        return Promise.all(toAdd.map(r => dbAdd(r).catch(() => {}))).then(() => toAdd.length);
      }).then(added => {
        refreshJournal();
        if (typeof showToast === 'function') {
          showToast(added ? ('⬆ Restored ' + added + ' new session' + (added === 1 ? '' : 's')) : 'Nothing new to restore', added ? 'success' : 'info');
        }
      }).catch(() => { if (typeof showToast === 'function') showToast('Restore failed', 'error'); });
    };
    reader.readAsText(file);
  }

  // ── Weighted random pick ───────────────────────────────────────────────
  // Under-practiced tunes (0 sessions) get 4× the weight of well-practised ones (6+).
  function weightedPick(entries) {
    const pool = [];
    entries.forEach(pair => {
      const n = _sessionCounts[pair[0]] || 0;
      const w = n === 0 ? 4 : n <= 2 ? 3 : n <= 5 ? 2 : 1;
      for (let i = 0; i < w; i++) pool.push(pair);
    });
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // ── Wire up all controls ───────────────────────────────────────────────
  function init() {
    refreshJournal();

    // Export eligibility must track BOTH stores. refreshJournal() otherwise runs
    // only at init, after a journal-store write, and after Restore — so a session
    // written to cp_practice_v1 (practiceEnd, which fires on visibilitychange)
    // would leave Export/Backup disabled over data that is really there.
    window.__cpRefreshJournal = refreshJournal;
    document.addEventListener('cp:navigation', () => {
      if (document.body.getAttribute('data-active-mode') === 'journal') refreshJournal();
    });

    // CSV export — reconciled across both stores (R4)
    document.getElementById('pjExportBtn')?.addEventListener('click', () => {
      (window.cpGetAllSessions ? window.cpGetAllSessions() : dbGetAll()).then(exportCSV).catch(() => {});
    });

    // JSON backup / restore (R4)
    document.getElementById('pjExportJsonBtn')?.addEventListener('click', exportJSON);
    const importInput = document.getElementById('pjImportJsonInput');
    document.getElementById('pjImportJsonBtn')?.addEventListener('click', () => importInput?.click());
    importInput?.addEventListener('change', e => {
      const f = e.target.files && e.target.files[0];
      importJSON(f);
      e.target.value = ''; // allow re-importing the same file
    });

    // Start a session on Generate (fires after the existing render listener)
    document.getElementById('generateBtn')?.addEventListener('click', () => {
      const tune = document.getElementById('tuneSel')?.value;
      const key  = document.getElementById('keySel')?.value;
      const bpm  = parseInt(document.getElementById('bpmInput')?.value || '120', 10);
      if (tune) sessionStart(tune, key, bpm);
    }, { passive: true });

    // End session when the tune selector changes (user switched tunes)
    document.getElementById('tuneSel')?.addEventListener('change', sessionEnd, { passive: true });

    // Weighted random — capture phase fires BEFORE the original bubble listener.
    // Only intercepts when we have enough session data to apply weights meaningfully.
    document.getElementById('randomTune')?.addEventListener('click', function(e) {
      if (!Object.keys(_sessionCounts).length) return; // no data yet — fall through to original
      e.stopImmediatePropagation();
      const entries = typeof getFilteredTunes === 'function' ? getFilteredTunes() : [];
      if (!entries.length) return;
      const [name, t] = weightedPick(entries);
      const tuneSel = document.getElementById('tuneSel');
      const keySel  = document.getElementById('keySel');
      const bpm     = parseInt(document.getElementById('bpmInput')?.value || '120', 10);
      if (tuneSel) tuneSel.value = name;
      if (keySel)  keySel.value  = t.key;
      if (typeof buildFretboard        === 'function') buildFretboard();
      if (typeof renderLeadSheet       === 'function') renderLeadSheet(name, t.key);
      if (typeof updateSectionDropdown === 'function') updateSectionDropdown();
      if (typeof updateGpBadge         === 'function') updateGpBadge();
      if (typeof showToast             === 'function') showToast('🎲 ' + name + ' (weighted random)', 'info');
      sessionStart(name, t.key, bpm);
    }, true); // capture: true — fires before the original listener

    // MutationObserver: re-annotate the dropdown whenever it's rebuilt by
    // populateTuneDropdown() (e.g. after filter apply, search, or import).
    const sel = document.getElementById('tuneSel');
    if (sel) {
      new MutationObserver(() => annotateDropdown()).observe(sel, { childList: true });
    }

    // End the session cleanly on page unload
    window.addEventListener('pagehide', sessionEnd, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(); // end practiceModule

// ── Progressive Web App: service worker registration + offline indicator ───
(function pwaInit() {
  // Service worker — only available over HTTPS (or localhost)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js')
        .catch(err => console.warn('SW registration failed:', err));
    });
  }

  // Offline / online banner
  const banner = document.getElementById('offlineBanner');
  function updateOnlineStatus() {
    if (!banner) return;
    banner.classList.toggle('offline-visible', !navigator.onLine);
  }
  window.addEventListener('online',  updateOnlineStatus, { passive: true });
  window.addEventListener('offline', updateOnlineStatus, { passive: true });
  updateOnlineStatus(); // set correct state on initial load
})();

/* ============================================================
   v7.4 REAL-TIME PRACTICE ENHANCEMENTS
   - Tempo Ramp toggle + UI
   - Silent Bars mode select
   - Look-ahead guide tones toggle
   - Per-chorus Modulation toggle
   - Stand Mode toggle + wake lock
   - Call & Response state machine
   ============================================================ */
(function practiceEnhancements() {
  'use strict';

  // ── Tempo Ramp toggle ──
  const rampBtn = document.getElementById('tempoRampBtn');
  const rampCtrl = document.getElementById('rampControls');
  if (rampBtn) {
    rampBtn.addEventListener('click', function () {
      const on = rampBtn.getAttribute('aria-pressed') !== 'true';
      rampBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (rampCtrl) rampCtrl.classList.toggle('active', on);
    });
  }

  // ── Look-ahead toggle ──
  const laBtn = document.getElementById('lookAheadBtn');
  if (laBtn) {
    laBtn.addEventListener('click', function () {
      showLookAhead = !showLookAhead;
      laBtn.setAttribute('aria-pressed', showLookAhead ? 'true' : 'false');
      if (lastBarData && document.getElementById('fbSection').classList.contains('is-armed')) {
        showFretboard(lastBarData.root, lastBarData.scale, lastBarData.chord);
      }
    });
  }

  // ── Modulation toggle ──
  const modBtn = document.getElementById('modulateBtn');
  const modCycle = document.getElementById('modulateCycle');
  if (modBtn) {
    modBtn.addEventListener('click', function () {
      modulateEnabled = !modulateEnabled;
      modBtn.setAttribute('aria-pressed', modulateEnabled ? 'true' : 'false');
      if (modCycle) modCycle.style.display = modulateEnabled ? '' : 'none';
      _keyStep = 0;
    });
  }

  // ── Stand Mode ──
  let _wakeLock = null;
  const standBtn = document.getElementById('gtStandModeBtn');
  async function enterStandMode() {
    document.body.classList.add('stand-mode');
    standBtn.setAttribute('aria-pressed', 'true');
    standBtn.textContent = 'Exit Stand';
    try { _wakeLock = await navigator.wakeLock?.request('screen'); } catch (e) {}
    document.addEventListener('visibilitychange', async function standVis() {
      if (!document.hidden && document.body.classList.contains('stand-mode')) {
        try { _wakeLock = await navigator.wakeLock?.request('screen'); } catch (e) {}
      }
    });
  }
  function exitStandMode() {
    document.body.classList.remove('stand-mode');
    standBtn.setAttribute('aria-pressed', 'false');
    standBtn.textContent = 'Stand';
    if (_wakeLock) { try { _wakeLock.release(); } catch (e) {} _wakeLock = null; }
  }
  if (standBtn) {
    standBtn.addEventListener('click', function () {
      if (document.body.classList.contains('stand-mode')) exitStandMode();
      else enterStandMode();
    });
  }

  // ── Call & Response ──
  const crBtn = document.getElementById('gtCallResponseBtn');
  const crStatusEl = document.getElementById('crStatus');
  function setCrStatus(msg) {
    if (crStatusEl) {
      crStatusEl.textContent = msg;
      crStatusEl.classList.toggle('active', !!msg);
    }
  }

  async function crCycle() {
    if (!_crEnabled || typeof resonanceLick === 'undefined' || !resonanceLick || !resonanceLick.length) {
      setCrStatus('Generate a lick first (Improvise mode)');
      return;
    }
    _crState = 1; // CALLING
    setCrStatus('Listen…');
    if (typeof playResonanceLick === 'function') await playResonanceLick();

    _crMatcher = CallResponse.createMatcher(resonanceLick.map(function(n) { return ((n.midi % 12) + 12) % 12; }));
    _crState = 2; // LISTENING
    setCrStatus('Your turn…');

    var windowMs = resonanceLick.length * 420 + 1500;
    _crTimer = setTimeout(function () {
      if (_crState !== 2) return;
      var ok = _crMatcher.progress() >= 0.75;
      _lastPassClean = ok;
      if (typeof showToast === 'function') showToast(ok ? '✓ Got it' : '↻ Again, slower', ok ? 'success' : 'warn');
      if (!ok && _crSpeed > 0.5) _crSpeed -= 0.1;
      _crState = 0;
      if (_crEnabled) crCycle();
    }, windowMs);
  }

  if (crBtn) {
    crBtn.addEventListener('click', function () {
      _crEnabled = !_crEnabled;
      crBtn.setAttribute('aria-pressed', _crEnabled ? 'true' : 'false');
      if (_crEnabled) {
        crCycle();
      } else {
        _crState = 0;
        if (_crTimer) { clearTimeout(_crTimer); _crTimer = null; }
        setCrStatus('');
      }
    });
  }

  console.log('✅ v7.4 practice enhancements initialised');
})();

/* ============================================================
   v7.3 UX REFACTOR RUNTIME
   - Workflow mode router (Learn/Practice/Improvise/Journal)
   - Global transport router (dispatches to legacy buttons)
   - Speed / BPM synchronization
   - AudioContext consent overlay
   - aria-pressed toggle standardization
   - Prerequisite hint activation
   - Toast aria-live tiering
   ============================================================ */
(function uxRefactor() {
  'use strict';

  /* ── 1. AudioContext consent gate ─────────────────────────── */
  const consent = document.getElementById('audioConsentOverlay');
  const consentBtn = document.getElementById('audioConsentBtn');
  function dismissConsent() {
    document.body.classList.add('audio-ready');
    if (consent) consent.style.display = 'none';
    // Existing document-level unlockAudio handler will fire on the same click.
  }
  if (consentBtn) consentBtn.addEventListener('click', dismissConsent);
  // Also dismiss on any other user interaction (backwards compatible with existing unlock).
  ['click', 'touchstart', 'keydown'].forEach(evt =>
    document.addEventListener(evt, function once() {
      dismissConsent();
      document.removeEventListener(evt, once);
    }, { passive: true, capture: true }));

  /* ── 2. Workflow mode router ──────────────────────────────── */
  const MODE_HINTS = {
    learn:     'Read the lead sheet, hear each chord, and see the fretboard visualiser.',
    practice:  'Play along with notation, tab, and Parker head melodies at your tempo.',
    improvise: 'Generate licks, explore Bebop scales, and export section tabs.',
    journal:   'Track sessions, get drill suggestions, and review practice tips.'
  };
  const TRANSPORT_TARGETS = {
    learn:     'Learn · Chord Grid',
    practice:  'Practice · Notation / Head',
    improvise: 'Improvise · Resonance Lick',
    journal:   '—'
  };

  function activeSheetView() {
    return window.__cpGetView?.() || 'grid';
  }
  function updateTransportTarget() {
    const mode = document.body.getAttribute('data-active-mode');
    const target = document.getElementById('gtTarget');
    if (target) target.textContent = mode === 'learn' && activeSheetView() !== 'grid'
      ? 'Learn · Notation / Tab' : TRANSPORT_TARGETS[mode] || '—';
  }

  // ── Mode tablist keyboard navigation (UX audit finding 5) ────────────────
  // MODE_TABLIST_KEYS_START
  /**
   * Resolve a keypress to the tab index focus should move to.
   *
   * Pure — no DOM, no globals — so the traversal rules are unit-testable
   * headlessly and the listener below stays a thin adapter over them.
   *
   * Horizontal-tablist contract only: Left / Right / Home / End. ArrowUp and
   * ArrowDown are deliberately NOT claimed. The default `aria-orientation` is
   * horizontal, and below 560px this nav is a 2x2 grid on a phone, where
   * swallowing Up/Down would break page scrolling for exactly the keyboard
   * users this fix exists for.
   *
   * @param   {string}      key      KeyboardEvent.key
   * @param   {number}      current  index of the currently focused tab
   * @param   {number}      count    number of tabs in the list
   * @returns {number|null}          target index, or null if the key is not ours
   */
  function rovingTabTarget(key, current, count) {
    if (!Number.isInteger(count) || count < 1) return null;
    // A non-integer or out-of-range `current` degrades to the first tab rather
    // than producing NaN and sending focus nowhere.
    const cur = Number.isInteger(current) && current >= 0 && current < count
      ? current : 0;
    switch (key) {
      case 'ArrowRight': return (cur + 1) % count;
      case 'ArrowLeft':  return (cur - 1 + count) % count;
      case 'Home':       return 0;
      case 'End':        return count - 1;
      default:           return null;
    }
  }
  // MODE_TABLIST_KEYS_END

  /**
   * Put the single tab stop on `idx` and take it off every other tab.
   *
   * The roving tabindex follows FOCUS, not selection. That distinction is the
   * whole point of the pattern: `tabindex="0"` marks where Tab enters the
   * composite and, crucially, which element Tab and Shift+Tab leave FROM.
   * Driving it from aria-selected alone left the arrow-focused tab at
   * tabindex="-1" while the selected tab kept "0", so Tab from an
   * arrow-focused tab jumped back into the tablist instead of out of it
   * (Journal selected + Home + Tab landed on Journal again). Caught in review
   * on PR #175.
   */
  function setRovingTabStop(tabs, idx) {
    for (let i = 0; i < tabs.length; i++) {
      tabs[i].setAttribute('tabindex', i === idx ? '0' : '-1');
    }
  }

  function setActiveMode(mode) {
    if (!MODE_HINTS[mode]) mode = 'learn';
    document.body.setAttribute('data-active-mode', mode);
    document.querySelectorAll('.mode-nav-btn').forEach(b => {
      const on = b.dataset.mode === mode;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      // Roving tabindex (finding 5): exactly one tab sits in the page tab order,
      // so Tab enters the tablist once and arrows move within it — the movement
      // the role="tab" markup has always promised assistive tech. Selecting a
      // tab also focuses it (click, or Enter/Space on an arrow-focused tab), so
      // anchoring the tab stop to the selection here agrees with the focus-led
      // updates in the keydown handler rather than fighting them.
      b.setAttribute('tabindex', on ? '0' : '-1');
    });
    const hint = document.getElementById('modeHint');
    if (hint) hint.textContent = MODE_HINTS[mode];
    updateTransportTarget();
    // Disable transport controls in Journal mode — there's no playback target.
    const play = document.getElementById('gtPlayBtn');
    const stop = document.getElementById('gtStopBtn');
    const loop = document.getElementById('gtLoopBtn');
    [play, stop, loop].forEach(b => {
      if (!b) return;
      if (mode === 'journal') b.setAttribute('disabled', '');
      else b.removeAttribute('disabled');
    });
    // Auto-stop any active playback when switching modes to prevent audible collisions.
    try { document.getElementById('stopBtn')?.click(); } catch (e) {}
    try { document.getElementById('atMainStopBtn')?.click(); } catch (e) {}
    try {
      if (window.hdStop) window.hdStop();
      if (typeof stopResonanceLick === 'function') stopResonanceLick();
    } catch (e) {}
    // Everything was just stopped, so the new mode starts from a truthful
    // "not playing". (No-op on the very first call — the transport router
    // below has not defined this yet, which is why it is optional-called.)
    window.reportTransportState?.(false);
    // Journal hides the whole transport (see .global-transport[data-modes]), which
    // makes two still-live controls unreachable rather than merely useless. Both
    // are released here, by clicking their own buttons so the existing handlers
    // own the teardown (wake lock, timers, aria-pressed, status text).
    //   - Stand mode: #gtStandModeBtn is its ONLY toggle. Leaving it on while the
    //     bar is hidden would strand the user in a stripped-down view with no way
    //     out. It is meaningless in Journal anyway — there is no chord grid here.
    //   - Call & Response: a running cycle holds the microphone and keeps firing
    //     timers against a resonance lick this mode cannot show.
    if (mode === 'journal') {
      try {
        if (document.body.classList.contains('stand-mode')) {
          document.getElementById('gtStandModeBtn')?.click();
        }
      } catch (e) {}
      try {
        if (_crEnabled) document.getElementById('gtCallResponseBtn')?.click();
      } catch (e) {}
    }
    // Refresh the drills dashboard if entering Journal mode.
    if (mode === 'journal' && typeof refreshDashboard === 'function') {
      try { refreshDashboard(); } catch (e) {}
    }
    try { localStorage.setItem('cp_active_mode_v73', mode); } catch (e) {}
    document.dispatchEvent(new Event('cp:navigation'));
  }
  document.querySelectorAll('.mode-nav-btn').forEach(b =>
    b.addEventListener('click', () => setActiveMode(b.dataset.mode)));
  // Arrow-key traversal of the tablist. Delegated to the nav so it keeps working
  // if the buttons are ever re-rendered.
  const modeNavEl = document.querySelector('nav.mode-nav');
  if (modeNavEl) {
    modeNavEl.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const tabs = Array.prototype.slice.call(
        modeNavEl.querySelectorAll('.mode-nav-btn'));
      const cur = tabs.indexOf(document.activeElement);
      if (cur < 0) return;
      const next = rovingTabTarget(e.key, cur, tabs.length);
      if (next === null) return;   // not a key we own — leave it alone
      e.preventDefault();
      // Move the tab stop with the focus BEFORE focusing, so Tab/Shift+Tab from
      // the newly focused tab leave the tablist instead of jumping back to the
      // still-selected one. aria-selected is deliberately untouched here.
      setRovingTabStop(tabs, next);
      // MANUAL activation: the arrow moves focus only; the tab is not selected
      // until Enter/Space, which the native <button> already handles (the global
      // Space/Escape transport handler bails on [role="tab"]). Automatic
      // activation is the other half of the ARIA pattern, and is wrong here:
      // setActiveMode stops all playback and re-renders, so arrowing past a tab
      // to reach another would kill the user's audio on the way through.
      tabs[next].focus();
    });
  }
  // Restore last active mode; default Learn on first load.
  let initialMode = 'learn';
  try { initialMode = localStorage.getItem('cp_active_mode_v73') || 'learn'; } catch (e) {}
  setActiveMode(initialMode);
  // Expose the mode setter so the deep-link router (end of script) can drive it
  // without reaching into this IIFE's scope — same window-hook pattern the
  // AlphaTab loader (hdLoadArrayBuffer) and transport mirror (reportTransportState) use.
  window.__cpApplyMode = setActiveMode;
  document.addEventListener('cp:navigation', updateTransportTarget);

  /* ── 3. Global transport router ───────────────────────────── */
  // Route the global Play/Stop/Loop to the correct legacy handler by mode.
  const gtPlay = document.getElementById('gtPlayBtn');
  const gtStop = document.getElementById('gtStopBtn');
  const gtLoop = document.getElementById('gtLoopBtn');
  const gtBpm  = document.getElementById('gtBpm');
  const gtSpd  = document.getElementById('gtSpeed');
  const gtSpdV = document.getElementById('gtSpeedVal');

  function currentMode() { return document.body.getAttribute('data-active-mode') || 'learn'; }

  /* ── 3a. Transport state mirror ───────────────────────────────
     The transport must never assert a state it has not observed.

     Previously routePlay() flipped its own label to "⏸ Pause" unconditionally,
     so clicking Play in Practice mode with no head loaded produced a toast
     ("Load a head first"), played nothing, and *still* showed "⏸ Pause" with
     aria-pressed="true" — the app's most-used control misreporting system
     state to sighted users and screen readers alike.

     Now each engine reports its real state here, at the same points where it
     already updates its own legacy button, and the global button renders from
     that and from nothing else. If a target refuses to start, nothing reports
     and the button correctly keeps saying "▶ Play". */
  let transportPlaying = false;

  function renderTransport() {
    if (!gtPlay) return;
    gtPlay.textContent = transportPlaying ? '⏸ Pause' : '▶ Play';
    gtPlay.setAttribute('aria-pressed', transportPlaying ? 'true' : 'false');
    gtPlay.setAttribute('aria-label', transportPlaying ? 'Pause' : 'Play');
  }

  /**
   * Report real playback state from an engine.
   * @param {boolean} playing
   * @param {'learn'|'practice'|'improvise'} [source] the mode this engine backs.
   *   Reports from an engine that is not the active mode's target are ignored —
   *   routeStop() broadcasts to every engine, and the already-idle ones must not
   *   overwrite the state of the one that actually matters.
   */
  window.reportTransportState = function (playing, source) {
    const mode = currentMode();
    if (source === 'notation') {
      if (!['learn', 'practice'].includes(mode) || activeSheetView() === 'grid') return;
    } else if (source === 'learn' && (mode !== 'learn' || activeSheetView() !== 'grid')) return;
    else if (source === 'practice' && (mode !== 'practice' || activeSheetView() !== 'grid')) return;
    else if (source && source !== mode) return;
    const next = !!playing;
    if (next === transportPlaying) return;
    transportPlaying = next;
    renderTransport();
  };
  renderTransport();

  function routePlay() {
    const m = currentMode();
    if (m === 'learn') {
      document.getElementById(activeSheetView() === 'grid' ? 'playBtn' : 'atMainPlayBtn')?.click();
    } else if (m === 'practice') {
      // Route to AlphaTab main viewer when Notation or Tab tab is active,
      // otherwise fall back to the Parker Heads player.
      if (activeSheetView() !== 'grid') {
        document.getElementById('atMainPlayBtn')?.click();
      } else {
        document.getElementById('headPlayBtn')?.click();
      }
    } else if (m === 'improvise') {
      document.getElementById('resonancePlayBtn')?.click();
    }
    // Deliberately no optimistic label flip here. The dispatched engine reports
    // its real state through reportTransportState(); if it refused to start
    // (nothing generated, no head loaded, audio still blocked) nothing reports
    // and the button keeps saying "▶ Play", which is the truth.
  }
  function routeStop() {
    document.getElementById('stopBtn')?.click();
    document.getElementById('headStopBtn')?.click();
    document.getElementById('atMainStopBtn')?.click();
    document.getElementById('resonanceStopBtn')?.click();
    // Stop is unconditional, so asserting the stopped state is safe here.
    window.reportTransportState(false);
  }
  gtPlay?.addEventListener('click', routePlay);
  gtStop?.addEventListener('click', routeStop);
  gtLoop?.addEventListener('click', () => {
    // Delegate to the legacy loop button, then mirror aria-pressed on the global pill.
    document.getElementById('loopBtn')?.click();
    const legacy = document.getElementById('loopBtn');
    const on = legacy && /ON/i.test(legacy.textContent);
    gtLoop.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  /* ── 4. Speed / BPM synchronization ───────────────────────── */
  function syncBpm(val) {
    const v = Math.max(40, Math.min(320, parseInt(val, 10) || 120));
    if (gtBpm.value !== String(v)) gtBpm.value = v;
    const legacy = document.getElementById('bpmInput');
    if (legacy && legacy.value !== String(v)) {
      legacy.value = v;
      legacy.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
  function syncSpeed(pct) {
    const p = Math.max(25, Math.min(150, parseInt(pct, 10) || 100));
    gtSpd.value = p;
    gtSpdV.textContent = p + '%';
    // Forward to head player and AlphaTab main player speed sliders.
    const hd = document.getElementById('hdSpeedSlider');
    if (hd && hd.value !== String(p)) {
      hd.value = p;
      hd.dispatchEvent(new Event('input', { bubbles: true }));
    }
    const at = document.getElementById('atMainSpeedSlider');
    if (at && at.value !== String(p)) {
      at.value = p;
      at.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
  gtBpm?.addEventListener('change', () => syncBpm(gtBpm.value));
  gtBpm?.addEventListener('input',  () => syncBpm(gtBpm.value));
  gtSpd?.addEventListener('input',  () => syncSpeed(gtSpd.value));
  // Mirror legacy changes back into global bar.
  document.getElementById('bpmInput')?.addEventListener('change', e => syncBpm(e.target.value));
  document.getElementById('hdSpeedSlider')?.addEventListener('input', e => syncSpeed(e.target.value));
  document.getElementById('atMainSpeedSlider')?.addEventListener('input', e => syncSpeed(e.target.value));
  syncBpm(gtBpm.value);
  syncSpeed(gtSpd.value);

  /* ── 5. aria-pressed toggle standardization ───────────────── */
  // For toggle-pill buttons that wrap legacy text-swapping toggles,
  // reflect state from the legacy button label into aria-pressed each click.
  function bindPillToLegacy(pillId, legacyId, onRegex) {
    const pill = document.getElementById(pillId);
    const legacy = document.getElementById(legacyId);
    if (!pill || !legacy || pill === legacy) return;
    // If pill and legacy are the same node (e.g. metroBtn upgraded in place), skip.
  }
  // Wire the in-place upgraded pills: metroBtn, tempoTrainerBtn, toggleResonance,
  // togglePitch, resonanceArrowsBtn, resonanceAutoPlayBtn — their existing click
  // handlers still fire and mutate .textContent, but we now derive aria-pressed
  // from the legacy on/off signal. A MutationObserver watches the label change.
  const pillIds = [
    'metroBtn', 'tempoTrainerBtn', 'toggleResonance', 'togglePitch',
    'resonanceArrowsBtn', 'resonanceAutoPlayBtn'
  ];
  // Classes the legacy handlers toggle in lockstep with their label text. These
  // are the load-bearing state signal: unlike the text, they survive the label
  // normalisation below.
  const PILL_ON_CLASSES = ['btn-loop-on', 'btn-resonance-on', 'btn-pitch-on'];
  const PILL_OBS = { childList: true, characterData: true, subtree: true,
                     attributes: true, attributeFilter: ['class'] };
  const LEGACY_ON  = /:\s*on\b/i;
  const LEGACY_OFF = /:\s*off\b/i;

  pillIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const label = el.dataset.toggleLabel;
    let mo = null;

    const derivePressed = () => {
      // Class first: it is the one signal the label rewrite cannot destroy.
      if (PILL_ON_CLASSES.some(c => el.classList.contains(c))) return true;
      const t = el.textContent || '';
      if (LEGACY_ON.test(t))  return true;
      if (LEGACY_OFF.test(t)) return false;
      // Text already normalised and no class is set — keep the last derived
      // value rather than guessing "off". (togglePitch passes through a
      // transient "⏳ Starting…" label that carries no state either way.)
      return el.getAttribute('aria-pressed') === 'true';
    };

    const update = () => {
      // Detach before writing. This function rewrites the label, and those
      // writes are themselves childList mutations — left observed they re-enter
      // update() forever. Observer callbacks are microtasks, so that queue never
      // drains, the main thread never returns to the event loop, and the tab
      // hard-freezes on the first click of any pill.
      if (mo) mo.disconnect();
      try {
        const pressed = derivePressed() ? 'true' : 'false';
        if (el.getAttribute('aria-pressed') !== pressed) {
          el.setAttribute('aria-pressed', pressed);
        }
        if (label) {
          // A legacy handler assigning el.textContent wipes the span out, so
          // rebuild it instead of flattening the pill to a bare text node.
          let span = el.querySelector('.toggle-label');
          if (!span) {
            el.textContent = '';
            span = document.createElement('span');
            span.className = 'toggle-label';
            el.appendChild(span);
          }
          // Assigning textContent replaces the child text node even when the
          // string is identical, so this guard is what keeps the write count at
          // zero once the label has settled.
          if (span.textContent !== label) span.textContent = label;
        }
      } finally {
        if (mo) { mo.takeRecords(); mo.observe(el, PILL_OBS); }
      }
    };

    update();                       // initial sync, before the observer exists
    mo = new MutationObserver(update);
    mo.observe(el, PILL_OBS);
    // Also update after the legacy click handler has run.
    el.addEventListener('click', () => setTimeout(update, 0));
  });

  /* ── 6. Section Lick prerequisite enablement ──────────────── */
  const sectionGen = document.getElementById('sectionGenBtn');
  const sectionPost = ['sectionSaveTabBtn', 'sectionExportZipBtn', 'sectionPreviewBtn']
    .map(id => document.getElementById(id));
  const sectionPrereq = document.getElementById('sectionLickPrereq');
  function enableSectionPostActions(enable) {
    sectionPost.forEach(b => {
      if (!b) return;
      if (enable) {
        b.removeAttribute('disabled');
        b.removeAttribute('aria-disabled');
      } else {
        b.setAttribute('disabled', '');
        b.setAttribute('aria-disabled', 'true');
      }
    });
    if (sectionPrereq) sectionPrereq.style.display = enable ? 'none' : '';
  }
  sectionGen?.addEventListener('click', () => setTimeout(() => {
    // If any post-action button was un-hidden by legacy code, enable them now.
    const anyVisible = sectionPost.some(b => b && b.style.display !== 'none');
    enableSectionPostActions(anyVisible);
    // Ensure they remain visible (legacy toggled display:none).
    sectionPost.forEach(b => { if (b) b.style.display = ''; });
  }, 100));

  /* ── 7. Resonance Engine prerequisite state ───────────────────
     Two distinct blockers stand between Improvise mode and lick generation,
     and each gets its own message and its own one-click way out:
       a) no bar has been selected yet  → go to Learn and pick one
       b) a bar is selected but the engine is off → switch it on
     The in-panel #resonancePrereq stays as-is for the case where the panel is
     open but the bar selection was cleared. */
  const resonancePrereq = document.getElementById('resonancePrereq');
  const resLocked       = document.getElementById('resonanceLocked');
  const resLockedMsg    = document.getElementById('resonanceLockedMsg');
  const resLockedBtn    = document.getElementById('resonanceLockedAction');

  function hasSelectedBar() {
    return typeof lastBarData !== 'undefined' && !!lastBarData;
  }
  function resonanceIsActive() {
    return typeof resonanceModeEnabled !== 'undefined' && !!resonanceModeEnabled;
  }

  function updateResonancePrereq() {
    if (resonancePrereq) {
      resonancePrereq.style.display = hasSelectedBar() ? 'none' : '';
    }
    if (!resLocked || !resLockedMsg || !resLockedBtn) return;

    if (resonanceIsActive()) {
      // The real panel is up; the stand-in must not double it.
      resLocked.style.display = 'none';
      return;
    }
    // Clearing the inline value hands visibility back to [data-modes], so the
    // card appears in Improvise mode only.
    resLocked.style.display = '';

    if (!hasSelectedBar()) {
      resLockedMsg.innerHTML =
        'Lick generation is built around <strong>one chord at a time</strong>. ' +
        'Pick a bar on the chord grid in Learn mode and the engine will open here.';
      resLockedBtn.textContent = '📖 Go to Learn and pick a bar';
      resLockedBtn.dataset.action = 'learn';
    } else {
      resLockedMsg.innerHTML =
        'Ready to generate over <strong>' + escapeHtml(lastBarData.chord || '') + '</strong>. ' +
        'Switch the engine on to map gravity and build licks.';
      resLockedBtn.textContent = '🎸 Turn on the Resonance Engine';
      resLockedBtn.dataset.action = 'enable';
    }
  }

  window.updateResonanceLock = updateResonancePrereq;

  resLockedBtn?.addEventListener('click', () => {
    if (resLockedBtn.dataset.action === 'enable') {
      // Delegate to the existing toggle so its pill state stays in sync.
      document.getElementById('toggleResonance')?.click();
      updateResonancePrereq();
      return;
    }
    setActiveMode('learn');
    // A saved Notation/Tab view hides the bar picker; show the chord grid.
    window.__cpApplyView?.('grid');
    // Nothing to pick a bar from yet — render the sheet first.
    if (!document.querySelector('#sheet .bar')) {
      document.getElementById('generateBtn')?.click();
    }
    requestAnimationFrame(() => {
      document.getElementById('sheet')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  // Re-check whenever either blocker could have changed.
  document.addEventListener('click', e => {
    if (!e.target.closest) return;
    if (e.target.closest('.bar') || e.target.closest('#toggleResonance') ||
        e.target.closest('.mode-nav-btn')) {
      setTimeout(updateResonancePrereq, 50);
    }
  });
  updateResonancePrereq();

  /* ── 8. Toast aria-live tiering ───────────────────────────── */
  // Override showToast to elevate errors to assertive live-region announcement.
  if (typeof window.showToast === 'function') {
    const original = window.showToast;
    window.showToast = function(msg, type = 'info', duration = 2500) {
      const container = document.getElementById('toastContainer');
      if (container) {
        // Elevate to assertive briefly for errors only; polite otherwise.
        if (type === 'error') {
          container.setAttribute('role', 'alert');
          container.setAttribute('aria-live', 'assertive');
        } else {
          container.setAttribute('role', 'status');
          container.setAttribute('aria-live', 'polite');
        }
      }
      return original(msg, type, duration);
    };
  }

  /* ── 9. Route Space/Escape through global transport (capture, pre-empt legacy) ─ */
  // Capture-phase + stopImmediatePropagation prevents the older learn-only kbShortcuts
  // (index.html:5132) from double-firing chord-grid playback in Practice/Improvise modes.
  document.addEventListener('keydown', e => {
    const t = e.target;
    // While the guided tour is open, let it own Space/Escape (and don't start
    // playback behind the dimmed overlay).
    if (document.querySelector('.tour-backdrop')) return;
    // Same widened guard as legacy kbShortcuts — anything with its own Enter/Space
    // handler (details summary, drop-zone role=button, tab list) must own the key.
    if (t && t.closest && t.closest('input, select, textarea, [contenteditable="true"], summary, [role="button"], [role="tab"]')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Space') {
      e.preventDefault();
      e.stopImmediatePropagation();
      routePlay();
    } else if (e.key === 'Escape') {
      e.stopImmediatePropagation();
      routeStop();
    }
  }, { capture: true });

  console.log('✅ v7.3 UX refactor initialised — mode:', initialMode);
})();

/* ══════════════════════════════════════════════════════════════════════════
   Deep-link router (R1) — serialize {mode, tune, key, view} into location.hash
   so any app state is bookmarkable, refresh-durable, and shareable.

   Design contract:
   • Router-not-replacer: inbound state is applied by driving the SAME pipelines
     the UI uses (tuneSel/keySel `change` events, window.__cpApplyMode/View),
     never by reimplementing render/audio logic.
   • Hash > localStorage: a shared link overrides the recipient's last session.
     No hash → existing prefs restore is untouched, then the URL is seeded so it
     is shareable even without hand-authored params.
   • replaceState outbound (no history spam, does not fire `hashchange`);
     `hashchange` inbound for manual URL edits / bookmark loads.
   • _applyingHash guards the apply→change→write→apply re-entrancy loop.
   ══════════════════════════════════════════════════════════════════════════ */
(function deepLinkRouter() {
  const VIEWS = ['grid', 'notation', 'tab'];
  let _applyingHash = false;
  let _routerReady  = false;
  let _writeTimer   = null;

  function parseHash() {
    // Tolerate '#', '#/', or empty. URLSearchParams handles +/%xx decoding.
    const raw = (location.hash || '').replace(/^#\/?/, '');
    if (!raw) return null;
    const p = new URLSearchParams(raw);
    const out = {};
    if (p.has('mode')) out.mode = p.get('mode');
    if (p.has('tune')) out.tune = p.get('tune');
    if (p.has('key'))  out.key  = p.get('key');
    if (p.has('view')) out.view = p.get('view');
    return out;
  }

  function keyIsValid(k) {
    return !!k && Array.prototype.some.call(keySel.options, o => o.value === k);
  }

  function applyHash() {
    const s = parseHash();
    if (!s) return;
    _applyingHash = true;
    try {
      // 1. Mode first — governs which panels the rest of the state renders into.
      if (s.mode) window.__cpApplyMode && window.__cpApplyMode(s.mode);

      // 2. Tune — canonicalize, verify it exists, then reuse the change pipeline.
      if (s.tune) {
        const canon = (typeof canonicalTuneTitle === 'function')
          ? canonicalTuneTitle(s.tune) : s.tune;
        if (SONGS[canon]) {
          tuneSel.value = canon;
          // Only dispatch if the option actually took (guards stale/foreign values).
          if (tuneSel.value === canon) {
            tuneSel.dispatchEvent(new Event('change'));
          }
        }
      }

      // 3. Key — the tune-change handler resets key to the tune's home key, so a
      //    requested key is applied AFTER and only when it maps to a real option.
      if (keyIsValid(s.key)) {
        keySel.value = s.key;
        keySel.dispatchEvent(new Event('change'));
      }

      // 4. View — grid/notation/tab; harmless in modes where the tabs are hidden.
      if (s.view && VIEWS.indexOf(s.view) !== -1) {
        window.__cpApplyView && window.__cpApplyView(s.view);
      }
    } catch (e) {
      console.warn('[deep-link] apply failed:', e);
    } finally {
      _applyingHash = false;
    }
  }

  function writeHash() {
    if (_applyingHash) return; // never echo our own inbound apply back out
    const p = new URLSearchParams();
    const mode = document.body.getAttribute('data-active-mode');
    if (mode) p.set('mode', mode);
    if (tuneSel && tuneSel.value) p.set('tune', tuneSel.value);
    if (keySel && keySel.value)   p.set('key', keySel.value);
    const view = window.__cpGetView && window.__cpGetView();
    if (view) p.set('view', view);
    const next = '#' + p.toString();
    if (next !== location.hash) {
      try { history.replaceState(null, '', next); }
      catch (e) { location.hash = next; } // file:// / sandbox fallback
    }
  }

  // Coalesce bursts (e.g. tune-change also resets key) into one write next tick,
  // after all synchronous change handlers have settled.
  function scheduleWrite() {
    if (_applyingHash || !_routerReady) return;
    clearTimeout(_writeTimer);
    _writeTimer = setTimeout(writeHash, 0);
  }

  // Outbound: additive listeners — the existing handlers keep firing unchanged.
  tuneSel.addEventListener('change', scheduleWrite, { passive: true });
  keySel.addEventListener('change', scheduleWrite, { passive: true });
  document.querySelectorAll('.mode-nav-btn').forEach(b =>
    b.addEventListener('click', scheduleWrite, { passive: true }));
  document.querySelectorAll('.at-view-tab').forEach(t =>
    t.addEventListener('click', scheduleWrite, { passive: true }));
  // Programmatic navigation (tour and locked-feature shortcuts) updates the URL.
  // Initial preference restoration waits for load so a shared hash still wins.
  document.addEventListener('cp:navigation', scheduleWrite);

  // Inbound: manual URL edits / bookmark loads. (replaceState does not fire this.)
  window.addEventListener('hashchange', applyHash);

  // Initial: hash wins over restored prefs; otherwise seed a shareable URL from
  // whatever prefs restored. Run on `load` so mode init, _loadAndApplyPrefs, and
  // all DOMContentLoaded wiring (view tabs) have already settled.
  window.addEventListener('load', () => {
    if (location.hash && location.hash.length > 1) applyHash();
    else writeHash();
    _routerReady = true;
  });
})();

/* ══════════════════════════════════════════════════════════════════════════
   Guided tour (R3) — a first-run, localStorage-gated walkthrough of the four
   workflow modes and the global transport. Additive: dims the page, lifts the
   referenced control with a ring, and shows a stepper card. Auto-starts once
   after the audio-consent gate clears; reopenable anytime via #tourBtn.
   ══════════════════════════════════════════════════════════════════════════ */
(function guidedTour() {
  const SEEN_KEY = 'cp_tour_seen_v76';
  const STEPS = [
    { title: 'Welcome to the Bebop Practice Studio',
      body: `${PARKER_HEAD_COUNT} Charlie Parker heads with a live fretboard, notation, an AI resonance engine, and practice journaling. Here is the 20-second tour.` },
    { title: '1 · Choose your workspace', sel: '.mode-nav',
      body: 'Four modes — Learn, Practice, Improvise, Journal — each reveals only the tools that fit what you are doing. Switch anytime; the app remembers your last mode.' },
    { title: '2 · Find a tune', sel: '.search-row',
      body: `Search all ${PARKER_HEAD_COUNT} tunes by name, or open Advanced Filters to narrow by form, difficulty, or style.` },
    { title: '3 · Read it your way', sel: '.sheet-view-header', mode: 'learn',
      body: 'This switcher flips the lead sheet between an interactive Chord Grid, standard Notation, and guitar Tab — for whatever tune and key you have selected.' },
    { title: '4 · One transport for everything', sel: '.global-transport',
      body: 'Play, stop, loop, and set the tempo from the sticky bar at the bottom. It drives whichever mode you are in.' },
    { title: "You're set",
      body: 'Reopen this tour anytime with the ❓ button up top. Tip: your mode, tune, key, and view all live in the page URL — bookmark or share a link to land right back here.' }
  ];

  let idx = 0, backdrop = null, card = null, lifted = null, prevPos = '', prevZ = '', lastFocus = null;

  function lift(el) {
    unlift();
    if (!el) return;
    lifted = el; prevPos = el.style.position; prevZ = el.style.zIndex;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.style.zIndex = '10000';
    el.classList.add('tour-lift');
    // Instant, not smooth: placeCard() measures the target's box immediately
    // after this, and a smooth scroll would still be in flight, so the card
    // would be positioned against a rect that is about to move.
    try { el.scrollIntoView({ behavior: 'auto', block: 'center' }); } catch (e) {}
  }
  function unlift() {
    if (!lifted) return;
    lifted.classList.remove('tour-lift');
    lifted.style.position = prevPos;
    lifted.style.zIndex = prevZ;
    lifted = null;
  }

  /* Put the card beside the lifted target, on whichever side has room, and
     clamp it into the viewport. With no target it is centred. Replaces the
     fixed at-top/at-bottom choice, which parked the card over the sticky
     global transport on the step that was describing the transport. */
  function placeCard(target) {
    card.style.top = '';
    card.style.bottom = '';
    if (!target) { card.className = 'tour-card at-center'; return; }

    card.className = 'tour-card at-anchor';
    const r = target.getBoundingClientRect();
    const vh = window.innerHeight || 0;
    const h = card.offsetHeight;
    const GAP = 14, EDGE = 12;

    let top;
    if (vh - r.bottom >= h + GAP + EDGE) top = r.bottom + GAP;        // below
    else if (r.top >= h + GAP + EDGE)    top = r.top - h - GAP;       // above
    else top = Math.max(EDGE, (vh - h) / 2);                          // no room either side
    card.style.top = Math.min(Math.max(top, EDGE), Math.max(EDGE, vh - h - EDGE)) + 'px';
  }

  function render() {
    const step = STEPS[idx];
    if (step.mode && window.__cpApplyMode) { try { window.__cpApplyMode(step.mode); } catch (e) {} }
    const target = step.sel ? document.querySelector(step.sel) : null;
    lift(target);
    if (backdrop) backdrop.classList.toggle('soft', !target);
    const dots = STEPS.map((_, i) => `<span class="tour-dot${i === idx ? ' on' : ''}"></span>`).join('');
    const last = idx === STEPS.length - 1;
    card.innerHTML =
      `<h3>${step.title}</h3><p>${step.body}</p>` +
      `<div class="tour-foot"><div class="tour-dots">${dots}</div><div class="tour-actions">` +
      (idx > 0 ? `<button type="button" class="tour-back">Back</button>`
               : `<button type="button" class="tour-skip">Skip</button>`) +
      `<button type="button" class="tour-next">${last ? 'Done' : 'Next'}</button>` +
      `</div></div>`;
    card.querySelector('.tour-next').addEventListener('click', () => { if (last) end(); else { idx++; render(); } });
    const back = card.querySelector('.tour-back'); if (back) back.addEventListener('click', () => { idx--; render(); });
    const skip = card.querySelector('.tour-skip'); if (skip) skip.addEventListener('click', end);
    // Place only after the content is in the DOM — placement needs the card's
    // real height, which depends on how long this step's copy is.
    placeCard(target);
    card.querySelector('.tour-next').focus();
  }

  function start() {
    if (backdrop) return;                       // already open
    lastFocus = document.activeElement;
    idx = 0;
    backdrop = document.createElement('div');
    backdrop.className = 'tour-backdrop';
    card = document.createElement('div');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-label', 'Guided tour');
    // Clicking the dim dismisses. Previously the backdrop swallowed every
    // pointer event with no way out but the Skip/Done button — an impatient
    // user tapping "past" the tour got nothing at all.
    backdrop.addEventListener('click', end);
    document.body.appendChild(backdrop);
    document.body.appendChild(card);
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('resize', onResize);
    render();
  }
  function end() {
    unlift();
    if (backdrop) { backdrop.remove(); backdrop = null; }
    if (card) { card.remove(); card = null; }
    document.removeEventListener('keydown', onKey, true);
    window.removeEventListener('resize', onResize);
    clearTimeout(_resizeTimer);
    try { localStorage.setItem(SEEN_KEY, '1'); } catch (e) {}
    try { if (lastFocus && lastFocus.focus) lastFocus.focus(); } catch (e) {}
  }
  // Rotating a phone changes which side of the target has room for the card.
  let _resizeTimer = null;
  function onResize() {
    clearTimeout(_resizeTimer);
    _resizeTimer = setTimeout(() => {
      if (!card) return;
      const step = STEPS[idx];
      placeCard(step && step.sel ? document.querySelector(step.sel) : null);
    }, 120);
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); end(); }
    else if (e.key === 'ArrowRight' && idx < STEPS.length - 1) { idx++; render(); }
    else if (e.key === 'ArrowLeft'  && idx > 0)                { idx--; render(); }
  }

  // Restart affordance — always available.
  const btn = document.getElementById('tourBtn');
  if (btn) btn.addEventListener('click', start);

  // First-run auto-start: only once the audio-consent gate has cleared, so the
  // two overlays never stack.
  function maybeAutoStart() {
    let seen = false;
    try { seen = !!localStorage.getItem(SEEN_KEY); } catch (e) {}
    if (seen) return;
    if (document.body.classList.contains('audio-ready')) { setTimeout(start, 450); return; }
    const mo = new MutationObserver(() => {
      if (document.body.classList.contains('audio-ready')) { mo.disconnect(); setTimeout(start, 450); }
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }
  window.addEventListener('load', maybeAutoStart);
})();

/* ══════════════════════════════════════════════════════════════════════════
   Reference recordings (R5) — keep the YouTube / Spotify search links pointed at
   the currently selected tune. CSP-safe by design: these are external
   <a target="_blank"> navigations, not embeds — no CSP loosening, nothing
   fetched into the page, and the app's "audio stays local" posture is intact.
   ══════════════════════════════════════════════════════════════════════════ */
(function referenceLinks() {
  const yt = document.getElementById('refYouTube');
  const sp = document.getElementById('refSpotify');
  if (!yt && !sp) return;
  const tuneSelEl = document.getElementById('tuneSel');

  function currentName() {
    const raw = tuneSelEl ? tuneSelEl.value : '';
    return (typeof canonicalTuneTitle === 'function' && raw) ? canonicalTuneTitle(raw) : raw;
  }
  function update() {
    const name = currentName();
    const q = encodeURIComponent('Charlie Parker ' + (name || '')).trim();
    if (yt) {
      yt.href = 'https://www.youtube.com/results?search_query=' + q;
      yt.title = name ? ('Search YouTube for “' + name + '”') : 'Search YouTube for a reference recording';
    }
    if (sp) {
      sp.href = 'https://open.spotify.com/search/' + q;
      sp.title = name ? ('Search Spotify for “' + name + '”') : 'Search Spotify for a reference recording';
    }
  }

  if (tuneSelEl) tuneSelEl.addEventListener('change', update, { passive: true });
  window.addEventListener('load', update);
  update();
})();

/* ══════════════════════════════════════════════════════════════════════════
   Uploaded reference audio (R5.1) — attach your own MP3 as a tune's reference
   recording. The clip is stored per-tune in IndexedDB (as a Blob) and replayed
   through a blob: object URL, which the page CSP already permits
   (media-src 'self' blob:). Nothing leaves the device.
   ══════════════════════════════════════════════════════════════════════════ */
(function referenceAudio() {
  const uploadBtn = document.getElementById('refUploadBtn');
  const input     = document.getElementById('refAudioInput');
  const row       = document.getElementById('refPlayerRow');
  const player    = document.getElementById('refPlayer');
  const nameEl    = document.getElementById('refClipName');
  const removeBtn = document.getElementById('refRemoveBtn');
  if (!uploadBtn || !input || !row || !player) return;

  const DB_NAME = 'cp_reference_audio', DB_VER = 1, STORE = 'clips';
  const tuneSelEl = document.getElementById('tuneSel');
  let _db = null, _url = null, _loadedTune = null;

  function currentTune() {
    const raw = tuneSelEl ? tuneSelEl.value : '';
    return (typeof canonicalTuneTitle === 'function' && raw) ? canonicalTuneTitle(raw) : raw;
  }
  function toast(msg, kind) { if (typeof showToast === 'function') showToast(msg, kind || 'info'); }

  function dbOpen() {
    if (_db) return Promise.resolve(_db);
    return new Promise((resolve, reject) => {
      let req;
      try { req = indexedDB.open(DB_NAME, DB_VER); }
      catch (e) { return reject(e); }
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'tune' });
      };
      req.onsuccess = e => { _db = e.target.result; resolve(_db); };
      req.onerror   = () => reject(req.error);
    });
  }
  function dbGet(tune) {
    return dbOpen().then(db => new Promise((res, rej) => {
      const r = db.transaction(STORE, 'readonly').objectStore(STORE).get(tune);
      r.onsuccess = () => res(r.result || null);
      r.onerror   = () => rej(r.error);
    }));
  }
  function dbPut(rec) {
    return dbOpen().then(db => new Promise((res, rej) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(rec);
      tx.oncomplete = () => res();
      tx.onerror    = () => rej(tx.error);
    }));
  }
  function dbDelete(tune) {
    return dbOpen().then(db => new Promise((res, rej) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(tune);
      tx.oncomplete = () => res();
      tx.onerror    = () => rej(tx.error);
    }));
  }

  function clearPlayer() {
    if (_url) { try { URL.revokeObjectURL(_url); } catch (e) {} _url = null; }
    try { player.pause(); } catch (e) {}
    player.removeAttribute('src');
    try { player.load(); } catch (e) {}
    if (nameEl) nameEl.textContent = '';
    row.classList.add('ra-empty');
  }
  function showClip(blob, name) {
    if (_url) { try { URL.revokeObjectURL(_url); } catch (e) {} }
    _url = URL.createObjectURL(blob);
    player.src = _url;
    if (nameEl) nameEl.textContent = name || 'Reference recording';
    row.classList.remove('ra-empty');
  }

  function loadForTune(tune) {
    _loadedTune = tune;
    if (!tune) { clearPlayer(); return; }
    dbGet(tune).then(rec => {
      if (_loadedTune !== tune) return;         // tune changed again mid-read
      if (rec && rec.blob) showClip(rec.blob, rec.name);
      else clearPlayer();
    }).catch(() => clearPlayer());
  }

  // Upload
  uploadBtn.addEventListener('click', () => input.click());
  input.addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';                         // allow re-picking the same file
    if (!file) return;
    const check = window.ReferenceAudio
      ? window.ReferenceAudio.isAcceptableAudio(file)
      : { ok: /^audio\//.test(file.type || '') || /\.mp3$/i.test(file.name || '') };
    if (!check.ok) { toast(check.reason || 'Unsupported file.', 'error'); return; }
    const tune = currentTune();
    if (!tune) { toast('Select a tune first.', 'error'); return; }
    const rec = { tune, name: file.name, type: file.type || 'audio/mpeg', blob: file, addedAt: Date.now() };
    dbPut(rec).then(() => {
      if (currentTune() === tune) showClip(file, file.name);
      toast('🔊 Reference audio saved for “' + tune + '”', 'success');
    }).catch(() => {
      if (currentTune() === tune) showClip(file, file.name);   // still play this session
      toast('Playing this session only — could not save to this device.', 'info');
    });
  });

  // Remove
  if (removeBtn) removeBtn.addEventListener('click', () => {
    const tune = currentTune();
    clearPlayer();
    if (tune) dbDelete(tune).then(() => toast('Removed reference audio for “' + tune + '”', 'info')).catch(() => {});
  });

  // Follow tune selection (also covers R1 deep-link + prefs, which dispatch 'change').
  if (tuneSelEl) tuneSelEl.addEventListener('change', () => loadForTune(currentTune()), { passive: true });
  window.addEventListener('load', () => loadForTune(currentTune()));
  loadForTune(currentTune());
})();

