/* Keystage example songs: four original songs written for Keystage (words, tunes and chord charts), free to learn, change and share.
 * Each part: c = chords per bar ("|" between bars, a space between two chords in one bar), m = the tune (note/beats, r = rest).
 * Each form entry: [section name, part, energy 0-4, lyric lines (one every two bars)].
 * The arranger in app.js turns a song into a band in its style. */
window.KS_EXAMPLES = [
{
  id: 'lanterns', title: 'Paper Lanterns', style: 'ballad', kind: 'Emotional piano ballad', bpm: 70, sig: 4, root: 'C', scale: 'Major',
  blurb: 'A slow piano ballad about letting go, with strings in the chorus. Good for left-hand bass notes and broken chords.',
  parts: {
    i: { c: 'C|G/B|Am|F' },
    v: { c: 'C|G/B|Am|F|C|G/B|F|G',
         m: 'r/1 E4/.5 G4/.5 G4/.5 A4/.5 G4/1 | E4/.5 D4/.5 D4/2 r/1 | r/.5 C4/.5 E4/.5 E4/.5 G4/1 E4/1 | D4/.5 C4/1.5 r/2 |' +
            'r/1 E4/.5 G4/.5 C5/1 B4/.5 A4/.5 | G4/.5 G4/1.5 r/2 | r/.5 A4/.5 A4/.5 G4/.5 F4/1 E4/1 | D4/.5 D4/1.5 r/2' },
    c: { c: 'F|G|Am|Em|F|G|C|C',
         m: 'r/.5 C5/.5 C5/.5 D5/.5 C5/1 A4/1 | B4/2 r/2 | r/.5 C5/.5 C5/.5 C5/.5 E5/1 D5/.5 C5/.5 | B4/2.5 r/1.5 |' +
            'r/.5 A4/.5 C5/.5 C5/.5 C5/.5 D5/.5 C5/.5 A4/.5 | B4/.5 B4/.5 D5/2 r/1 | r/.5 E5/.5 D5/.5 C5/.5 D5/1 E5/1 | C5/3 r/1' },
    b: { c: 'Am|F|C|G|Am|F|Dm7|Gsus4 G',
         m: 'r/1 A4/.5 A4/.5 A4/.5 G4/.5 A4/1 | C5/1 A4/1 r/2 | r/.5 G4/.5 G4/.5 G4/.5 E4/.5 G4/.5 A4/1 | G4/2 r/2 |' +
            'r/.5 A4/.5 B4/.5 C5/.5 C5/1 B4/.5 C5/.5 | D5/.5 C5/.5 C5/.5 A4/.5 r/2 | r/.5 F4/.5 A4/.5 C5/.5 D5/1 E5/1 | D5/2 r/2' },
    o: { c: 'F|G|C|C' }
  },
  form: [
    ['Intro', 'i', 0],
    ['Verse 1', 'v', 1, ['I kept the letters that you wrote', 'folded small like paper birds', 'every night I read them slow', 'till the candle burns the words']],
    ['Chorus', 'c', 3, ['Light the paper lanterns', 'let them climb into the night', 'if you see them from wherever you are', "you'll know I'm still alright"]],
    ['Verse 2', 'v', 1.5, ['Now the kitchen light stays on', "for a voice that isn't near", 'every cup I pour for two', 'till the morning finds me here']],
    ['Chorus', 'c', 3, ['Light the paper lanterns', 'let them climb into the night', 'if you see them from wherever you are', "you'll know I'm still alright"]],
    ['Bridge', 'b', 2, ['And if the wind should take them', 'further than my eyes can go', 'I will light another, and another', 'until the whole sky glows']],
    ['Final chorus', 'c', 4, ['Light the paper lanterns', 'let them climb into the night', 'if you see them from wherever you are', "you'll know I'm still alright"]],
    ['Outro', 'o', 0]
  ]
},
{
  id: 'satellite', title: 'Satellite Summer', style: 'pop', kind: 'Upbeat pop', bpm: 118, sig: 4, root: 'G', scale: 'Major',
  blurb: 'A bright, danceable pop song with a four-on-the-floor beat, synth stabs and a big sing-along chorus.',
  parts: {
    i: { c: 'G|D|Em|C' },
    v: { c: 'Em|C|G|D|Em|C|G|D',
         m: 'r/.5 B4/.5 B4/.5 B4/.5 A4/.5 G4/.5 A4/1 | G4/.5 E4/1.5 r/2 | r/.5 B4/.5 B4/.5 D5/.5 D5/.5 B4/.5 A4/.5 G4/.5 | A4/2 r/2 |' +
            'r/.5 B4/.5 B4/.5 B4/.5 D5/1 B4/.5 A4/.5 | G4/.5 A4/.5 G4/.5 E4/1.5 r/1 | r/.5 D5/.5 D5/.5 D5/.5 E5/.5 D5/.5 B4/1 | A4/.5 B4/1.5 r/2' },
    p: { c: 'C|D|Em|D',
         m: 'r/1 E5/.5 E5/.5 D5/1 r/1 | r/1 E5/.5 E5/.5 F#5/1 r/1 | r/.5 G5/.5 F#5/.5 E5/.5 D5/.5 E5/.5 D5/1 | A4/3 r/1' },
    c: { c: 'G|D|Em|C|G|D|Em|C',
         m: 'r/.5 D5/.5 D5/.5 D5/.5 B4/1 G4/1 | A4/.5 A4/1.5 r/2 | r/.5 B4/.5 B4/.5 B4/.5 D5/1 B4/1 | A4/.5 G4/1.5 r/2 |' +
            'r/.5 D5/.5 D5/.5 D5/.5 E5/1 D5/1 | B4/.5 A4/1.5 r/2 | r/.5 B4/.5 D5/.5 E5/.5 G5/1 E5/1 | D5/1 B4/.5 G4/2.5' },
    b: { c: 'C|G|D|Em|C|G|D|D',
         m: 'r/1 E4/.5 G4/.5 G4/.5 G4/.5 A4/1 | A4/.5 G4/1.5 r/2 | r/1 F#4/.5 A4/.5 A4/1 B4/1 | G4/2 r/2 |' +
            'r/.5 E4/.5 G4/.5 C5/.5 C5/1 B4/1 | B4/.5 D5/1.5 r/2 | r/.5 A4/.5 A4/.5 A4/.5 B4/1 D5/1 | D5/2 r/2' },
    o: { c: 'G|D|Em|C' }
  },
  form: [
    ['Intro', 'i', 0],
    ['Verse 1', 'v', 1, ['Streetlights flicker like a countdown', "we're running every red light home", 'your laugh is louder than the radio', "and I don't want to let this go"]],
    ['Pre-chorus', 'p', 2, ['Turn it up, turn it up', 'we were made for nights like this']],
    ['Chorus', 'c', 3, ['We are satellites tonight', "spinning in each other's light", "nothing's gonna pull us down", 'we keep circling around, around']],
    ['Verse 2', 'v', 1.5, ['Rooftops glowing in the dark now', 'the city humming under our feet', 'you take my hand and pull me closer', 'and every heartbeat skips a beat']],
    ['Pre-chorus', 'p', 2, ['Turn it up, turn it up', 'we were made for nights like this']],
    ['Chorus', 'c', 3, ['We are satellites tonight', "spinning in each other's light", "nothing's gonna pull us down", 'we keep circling around, around']],
    ['Bridge', 'b', 2, ['When the morning comes around', 'and the sky turns gray', "I'll remember how we shined", 'like we owned the night']],
    ['Final chorus', 'c', 4, ['We are satellites tonight', "spinning in each other's light", "nothing's gonna pull us down", 'we keep circling around, around']],
    ['Outro', 'o', 0]
  ]
},
{
  id: 'harbor', title: 'Harbor Road', style: 'folk', kind: 'Acoustic folk-pop', bpm: 98, sig: 4, root: 'D', scale: 'Major',
  blurb: 'A warm road-trip song led by a strummed acoustic guitar. Easy open chords: D, G, A, Bm and Em.',
  parts: {
    i: { c: 'D|G|D|A' },
    v: { c: 'D|D|G|D|Bm|G|D|A',
         m: 'r/1 F#4/.5 F#4/.5 A4/.5 A4/.5 A4/1 | B4/.5 A4/.5 F#4/.5 A4/1.5 r/1 | r/.5 B4/.5 B4/.5 B4/.5 D5/1 B4/1 | A4/.5 A4/1.5 r/2 |' +
            'r/.5 F#4/.5 F#4/.5 F#4/.5 A4/1 F#4/1 | E4/.5 D4/.5 E4/1 r/2 | r/.5 F#4/.5 A4/.5 A4/.5 B4/.5 A4/.5 F#4/1 | E4/2 r/2' },
    c: { c: 'G|D|A|Bm|G|D|A|D',
         m: 'r/.5 D5/.5 D5/.5 B4/.5 D5/1 E5/1 | D5/.5 A4/1.5 r/2 | r/.5 C#5/.5 C#5/.5 C#5/.5 E5/1 C#5/1 | B4/.5 B4/1.5 r/2 |' +
            'r/.5 D5/.5 D5/.5 D5/.5 E5/.5 F#5/.5 E5/1 | D5/2 r/2 | r/.5 C#5/.5 C#5/.5 B4/.5 A4/1 A4/.5 B4/.5 | A4/.5 D4/2.5 r/1' },
    b: { c: 'Bm|G|D|A|Bm|G|Em|A',
         m: 'r/1 D4/.5 F#4/.5 F#4/.5 F#4/.5 E4/1 | D4/2 r/2 | r/1 F#4/.5 A4/.5 A4/1 B4/1 | A4/2 r/2 |' +
            'r/.5 B4/.5 B4/.5 B4/.5 C#5/1 D5/1 | B4/.5 D5/1.5 r/2 | r/.5 E5/.5 D5/.5 B4/.5 G4/1 B4/1 | C#5/.5 A4/1.5 r/2' },
    o: { c: 'G|D|A|D' }
  },
  form: [
    ['Intro', 'i', 0],
    ['Verse 1', 'v', 1, ['Packed up the truck before the sunrise', 'left a note upon the door', 'dusty boots and an old guitar', "I don't need anything more"]],
    ['Chorus', 'c', 3, ['Down the harbor road we go', 'where the salty breezes blow', 'sing it loud and sing it slow', "we're almost home, we're almost home"]],
    ['Verse 2', 'v', 1.5, ['Coffee from a gas station window', 'radio playing songs we know', 'every mile a little lighter', 'every town a place to go']],
    ['Chorus', 'c', 3, ['Down the harbor road we go', 'where the salty breezes blow', 'sing it loud and sing it slow', "we're almost home, we're almost home"]],
    ['Bridge', 'b', 2, ['And if the road gets long', 'and the night gets cold', "we'll find a fire and a friend", 'and a story to be told']],
    ['Final chorus', 'c', 4, ['Down the harbor road we go', 'where the salty breezes blow', 'sing it loud and sing it slow', "we're almost home, we're almost home"]],
    ['Outro', 'o', 0]
  ]
},
{
  id: 'glass', title: 'Glass City', style: 'dark', kind: 'Dark, moody electronic', bpm: 90, sig: 4, root: 'A', scale: 'Natural minor',
  blurb: 'A minor-key electronic song with a deep sub bass, a half-time beat and a glassy arpeggio over dark pads.',
  parts: {
    i: { c: 'Am|Am|F|F|Dm|Dm|E|E' },
    v: { c: 'Am|Am|F|F|Dm|Dm|E|E',
         m: 'r/.5 A4/.5 A4/.5 G4/.5 A4/.5 C5/.5 A4/1 | E4/.5 E4/.5 E4/1 r/2 | r/.5 A4/.5 A4/.5 A4/.5 C5/1 A4/1 | G4/.5 F4/1.5 r/2 |' +
            'r/.5 F4/.5 F4/.5 F4/.5 A4/.5 F4/.5 D4/1 | E4/.5 F4/.5 E4/1 r/2 | r/.5 E4/.5 G#4/.5 B4/.5 B4/1 G#4/1 | A4/.5 B4/1.5 r/2' },
    c: { c: 'F|G|Am|Am|F|G|Esus4|E',
         m: 'r/1 C5/.5 C5/.5 A4/1 r/1 | r/1 D5/.5 D5/.5 B4/1 r/1 | r/.5 E5/.5 E5/.5 E5/.5 D5/.5 C5/.5 D5/1 | A4/2 r/2 |' +
            'r/.5 C5/.5 C5/.5 C5/.5 D5/.5 C5/.5 A4/1 | B4/2 r/2 | r/.5 B4/.5 B4/.5 A4/.5 B4/2 | E5/2 r/2' },
    b: { c: 'Dm|Am|Dm|Am|F|G|E|E',
         m: 'r/1 D4/.5 F4/.5 A4/1 r/1 | r/1 C5/.5 B4/.5 A4/1 r/1 | r/1 D4/.5 F4/.5 A4/1 r/1 | r/1 E5/.5 D5/.5 C5/1 r/1 |' +
            'r/1 C5/.5 C5/.5 A4/1 C5/1 | D5/.5 B4/1.5 r/2 | r/1 B4/.5 C5/.5 D5/2 | E5/3 r/1' },
    o: { c: 'Am|F|E|Am' }
  },
  form: [
    ['Intro', 'i', 0],
    ['Verse 1', 'v', 1, ['Under the glass and the cold blue light', 'every window holds a ghost', 'I hear the static calling my name', 'in the place I fear the most']],
    ['Chorus', 'c', 3, ['Break the glass, break the glass', 'let the city fall apart', 'every echo, every scar', 'shining in the dark']],
    ['Verse 2', 'v', 1.5, ['Mirrors talking in the hallway', 'shadows learning how to breathe', "something's moving in the wires", 'pulling me down underneath']],
    ['Chorus', 'c', 3, ['Break the glass, break the glass', 'let the city fall apart', 'every echo, every scar', 'shining in the dark']],
    ['Bridge', 'b', 2, ['Hold your breath, count to three', 'close your eyes, follow me', 'through the noise, through the light', 'we come alive']],
    ['Final chorus', 'c', 4, ['Break the glass, break the glass', 'let the city fall apart', 'every echo, every scar', 'shining in the dark']],
    ['Outro', 'o', 0]
  ]
}
];
