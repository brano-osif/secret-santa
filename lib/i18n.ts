export type Lang = 'sk' | 'en';

const sk = {
  lang: 'sk',
  eyebrow: 'Vianoce 2026',
  description:
    'Vytvor skupinu, pošli odkaz kamarátom a každý si vylosuje, komu kupuje darček.',
  createIntro:
    'Napíš mená všetkých v skupine. Dostaneš jeden odkaz, ktorý im pošleš, a každý si vylosuje, komu kupuje darček.',
  namePlaceholder: 'Meno {n}',
  removeName: 'Odstrániť meno {n}',
  addName: '+ Pridať meno',
  create: 'Vytvoriť skupinu',
  creating: 'Vytváram…',
  shareTitle: 'Skupina je hotová!',
  shareText:
    'Pošli tento odkaz všetkým v skupine. Každý si vylosuje sám a nikto, ani ty, neuvidí cudzie dvojice. Skupina sa po 30 dňoch zmaže.',
  copy: 'Skopírovať odkaz',
  copied: 'Skopírované ✓',
  roomIntro: 'Klikni na svoje meno a vylosuj si, komu kupuješ darček.',
  drawn: 'Už losovali',
  progress: '{done} z {total}',
  allDrawn: 'Všetci už majú vylosované 🎄',
  takenLabel: '{name}, už má vylosované',
  confirmQuestion: 'Si to naozaj ty?',
  confirmNote: 'Losovať sa dá iba raz. Výsledok si zapamätá toto zariadenie.',
  confirmYes: 'Áno, som {name}',
  drawing: 'Losujem…',
  back: 'Nie, späť',
  hello: 'Ahoj, {name}!',
  buyingFor: 'Darček kupuješ pre',
  secret: 'Pššt, nikomu to nehovor 🤫',
  yourCode: 'Tvoj kód',
  screenshot:
    'Sprav si screenshot. S týmto kódom si výsledok pozrieš aj na inom zariadení.',
  otherDevice: 'Už máš vylosované na inom zariadení?',
  pickName: 'Vyber svoje meno',
  yourName: 'Tvoje meno',
  code: 'Kód',
  show: 'Zobraziť',
  notFoundTitle: 'Skupina neexistuje',
  notFoundText:
    'Odkaz je nesprávny alebo skupina už vypršala. Skupiny sa mažú po 30 dňoch.',
  newGroup: 'Vytvoriť novú skupinu',
  errorTaken: '{name} už má vylosované.',
  errorWrongCode: 'Nesprávny kód.',
  errorLocked: 'Priveľa nesprávnych pokusov. Ozvi sa organizátorovi.',
  errorHuman: 'Overenie zlyhalo. Obnov stránku a skús znova.',
  errorTooMany: 'Dnes už odtiaľto vzniklo priveľa skupín. Skús zajtra.',
  errorMinNames: 'Zadaj aspoň {min} mená.',
  errorMaxNames: 'Najviac {max} mien.',
  errorNameLength: 'Meno môže mať najviac {length} znakov.',
  errorBadChars: 'Mená nesmú obsahovať znaky . # $ / [ ]',
  errorDuplicate: 'Každé meno musí byť iné.',
};

export type Dict = typeof sk;

const en: Dict = {
  lang: 'en',
  eyebrow: 'Christmas 2026',
  description:
    'Create a group, send one link to your friends and everyone draws who they buy a gift for.',
  createIntro:
    "Enter everyone's names. You get one link to send them, and each person draws who they're buying a gift for.",
  namePlaceholder: 'Name {n}',
  removeName: 'Remove name {n}',
  addName: '+ Add name',
  create: 'Create group',
  creating: 'Creating…',
  shareTitle: 'Your group is ready!',
  shareText:
    'Send this link to everyone in the group. Each person draws on their own and nobody, not even you, can see the other pairs. The group is deleted after 30 days.',
  copy: 'Copy link',
  copied: 'Copied ✓',
  roomIntro: "Tap your name to draw who you're buying a gift for.",
  drawn: 'Already drawn',
  progress: '{done} of {total}',
  allDrawn: 'Everyone has drawn 🎄',
  takenLabel: '{name}, already drawn',
  confirmQuestion: 'Is this really you?',
  confirmNote: 'You can only draw once. This device will remember your result.',
  confirmYes: "Yes, I'm {name}",
  drawing: 'Drawing…',
  back: 'No, go back',
  hello: 'Hi, {name}!',
  buyingFor: "You're buying a gift for",
  secret: "Shh, don't tell anyone 🤫",
  yourCode: 'Your code',
  screenshot:
    'Take a screenshot. With this code you can see your result on another device too.',
  otherDevice: 'Already drew on another device?',
  pickName: 'Choose your name',
  yourName: 'Your name',
  code: 'Code',
  show: 'Show',
  notFoundTitle: 'Group not found',
  notFoundText:
    'The link is wrong or the group has expired. Groups are deleted after 30 days.',
  newGroup: 'Create a new group',
  errorTaken: '{name} has already drawn.',
  errorWrongCode: 'Wrong code.',
  errorLocked: 'Too many wrong attempts. Ask the organiser.',
  errorHuman: 'Verification failed. Reload the page and try again.',
  errorTooMany: 'Too many groups were created from here today. Try tomorrow.',
  errorMinNames: 'Enter at least {min} names.',
  errorMaxNames: 'At most {max} names.',
  errorNameLength: 'A name can have at most {length} characters.',
  errorBadChars: "Names can't contain . # $ / [ ]",
  errorDuplicate: 'Every name must be different.',
};

export const dictionaries: Record<Lang, Dict> = { sk, en };

export function fmt(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ''));
}
