// Short pronunciation advice, shown for a word that was not understood.
const TIPS = {
  'it-en': [
    [/th/, 'Per “th” appoggia la punta della lingua tra i denti e soffia: non è né T né D.'],
    [/^h(?!our|onest)/, 'La H iniziale si sente: è un piccolo soffio, come per appannare un vetro.'],
    [/..[^tde](?<!hundr)ed$/, 'Il finale “-ed” di solito è solo una D o una T: “worked” suona “uórkt”, senza una E.'],
    [/.[td]ed$/, 'Dopo T o D il finale “-ed” si pronuncia “id”: “needed” suona “níidid”.'],
    [/ee|ea/, 'Qui la I è lunga: tienila un po’ di più. È ciò che distingue “sheep” da “ship”.'],
    [/r/, 'La R inglese non vibra: la lingua si ritira senza toccare il palato.'],
    [/[bcdfgklmnpstvxz]$/, 'Fermati sulla consonante finale, senza aggiungere una vocale dopo.'],
  ],
  'it-fi': [
    [/([aeiouyäö])\1/, 'La vocale doppia è lunga: tienila per il doppio del tempo.'],
    [/([kptslmnr])\1/, 'La consonante doppia si pronuncia come le doppie italiane.'],
    [/y/, 'La Y è come la U francese: di’ “i” con le labbra arrotondate.'],
    [/h/, 'La H si sente sempre, con un leggero soffio.'],
    [/ä|ö/, 'Ä è una A molto aperta; Ö è come nel francese “peu”.'],
    [/./, 'In finlandese l’accento cade sempre sulla prima sillaba.'],
  ],
  'en-fi': [
    [/([aeiouyäö])\1/, 'A double vowel is long. Hold it for twice the time.'],
    [/([kptslmnr])\1/, 'A double consonant is held: pause on it briefly before you release it.'],
    [/y/, 'Finnish Y: say “ee” with your lips rounded.'],
    [/ä/, 'Ä is the A in “cat”.'],
    [/ö/, 'Ö is close to the vowel in “bird”, with rounded lips.'],
    [/r/, 'Roll the R with the tip of your tongue.'],
    [/./, 'Stress is always on the first syllable in Finnish.'],
  ],
  'en-fr': [
    [/(an|en|am|em|on|om|in|im|un)(?![aeiouyéèêàmn])/, 'Nasal vowel: let the air through your nose and don’t finish with an N.'],
    [/ou/, '“ou” is the vowel in “food”, short and tight.'],
    [/u/, 'French U: say “ee” with your lips rounded.'],
    [/r/, 'The French R is made at the back of the throat, not with the tongue tip.'],
    [/[stdxp]$/, 'The final consonant is usually silent.'],
    [/./, 'Keep every syllable even, with a light stress at the end.'],
  ],
  'en-ru': [
    [/ы/, 'Ы: say “ee”, then pull your tongue back without rounding your lips.'],
    [/щ/, 'Щ is a long, soft “sh”, with the tongue close to the palate.'],
    [/х/, 'Х is the sound at the end of Scottish “loch”.'],
    [/ь/, 'The soft sign softens the consonant before it, as if adding a tiny “y”.'],
    [/р/, 'Roll the R with the tip of your tongue.'],
    [/о/, 'O without stress sounds like a short “a”.'],
    [/./, 'Listen for the stressed syllable and make it clearly longer.'],
  ],
};

export function tipFor(courseId, word) {
  const w = word.toLowerCase().replace(/[^\p{L}]/gu, '');
  return TIPS[courseId]?.find(([re]) => re.test(w))?.[1];
}
