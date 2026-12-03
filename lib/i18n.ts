export type Lang = 'sk' | 'en';

const sk = {
  lang: 'sk',
  eyebrow: 'Vianoce 2026',
  description:
    'Vytvor skupinu, pošli odkaz kamarátom a\u00a0každý si vylosuje, koho obdaruje.',
  createIntro:
    'Napíš mená všetkých, ktorí sa zapoja. Dostaneš jeden odkaz, pošleš ho do skupiny a\u00a0každý si sám vylosuje, koho obdaruje.',
  namePlaceholder: 'Meno {n}',
  removeName: 'Odstrániť meno {n}',
  addName: '+ Pridať meno',
  budgetLabel: 'Rozpočet na darček (nepovinné)',
  budgetShown: 'Rozpočet: {amount}\u00a0€',
  shareApp: 'Poslať Secret Santa ďalej',
  shareAppText: 'Secret Santa pre partiu. Každý si vylosuje, koho obdaruje.',
  shareAppCopied: 'Odkaz skopírovaný ✓',
  create: 'Vytvoriť skupinu',
  creating: 'Vytváram…',
  shareTitle: 'Skupina je hotová!',
  shareText:
    'Pošli tento odkaz všetkým v\u00a0skupine. Každý si losuje sám a\u00a0nikto, ani ty, nebude vedieť, kto má koho. Skupina sa po 30 dňoch sama vymaže.',
  shareWarning: 'Odkaz si niekam ulož. Bez neho sa do skupiny už nedostaneš.',
  copy: 'Skopírovať odkaz',
  copied: 'Skopírované ✓',
  roomIntro: 'Klikni na svoje meno a\u00a0vylosuj si, koho obdaruješ.',
  drawn: 'Už losovali',
  progress: '{done} z\u00a0{total}',
  allDrawn: 'Všetci už majú vylosované 🎄',
  takenLabel: '{name}, už má vylosované',
  confirmQuestion: 'Si to naozaj ty?',
  confirmNote: 'Losovať môžeš len raz. Toto zariadenie si výsledok zapamätá.',
  confirmYes: 'Áno, som {name}',
  drawing: 'Losujem…',
  back: 'Nie, späť',
  hello: 'Ahoj, {name}!',
  buyingFor: 'Darček od teba dostane',
  secret: 'Pššt, nikomu ani slovo 🤫',
  yourCode: 'Tvoj kód',
  screenshot:
    'Sprav si screenshot. S\u00a0týmto kódom si výsledok pozrieš aj na inom zariadení. A\u00a0odkaz na skupinu nestrať, bez neho sa sem nedostaneš.',
  otherDevice: 'Už máš vylosované na inom zariadení?',
  pickName: 'Vyber svoje meno',
  yourName: 'Tvoje meno',
  code: 'Kód',
  show: 'Zobraziť',
  notFoundTitle: 'Skupina sa nenašla',
  notFoundText:
    'Odkaz nie je správny alebo skupina už bola vymazaná. Skupiny sa po 30 dňoch mažú automaticky.',
  newGroup: 'Vytvoriť novú skupinu',
  createOwn: '+ Vytvoriť vlastnú skupinu',
  footerMade: 'Vytvorené s\u00a0❤️',
  footerSource: 'Zdrojový kód',
  errorTaken: '{name} už má vylosované.',
  errorWrongCode: 'Nesprávny kód.',
  errorLocked: 'Príliš veľa nesprávnych pokusov. Skús to znova zajtra.',
  errorAlreadyDrawn:
    'Na tomto zariadení už v\u00a0tejto skupine niekto losoval.',
  notYou: 'Nie si {name}? Losuj za seba',
  forgetWarning:
    'Výsledok, ktorý tu má {name}, sa z\u00a0tohto zariadenia vymaže. {name} sa k\u00a0nemu potom dostane len s\u00a0kódom {code}. Je kód uložený?',
  forgetConfirm: 'Áno, vymazať',
  forgetCancel: 'Nie, nechať tak',
  copyManually:
    'Kopírovanie nevyšlo. Označ odkaz vyššie a\u00a0skopíruj si ho ručne.',
  errorHuman: 'Overenie zlyhalo. Obnov stránku a\u00a0skús to znova.',
  errorTooMany:
    'Z\u00a0tohto pripojenia dnes vzniklo príliš veľa skupín. Skús to zajtra.',
  errorMinNames: 'Zadaj aspoň {min} mená.',
  errorMaxNames: 'Mien môže byť najviac {max}.',
  errorNameLength: 'Meno môže mať najviac {length} znakov.',
  errorBadChars: 'Mená nesmú obsahovať znaky . # $ / [ ]',
  errorDuplicate: 'Mená sa nesmú opakovať.',
  errorBudget: 'Rozpočet musí byť celé číslo od\u00a01 do\u00a0{max}\u00a0€.',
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
  budgetLabel: 'Gift budget (optional)',
  budgetShown: 'Budget: €{amount}',
  shareApp: 'Share Secret Santa',
  shareAppText:
    'Secret Santa for your group. Everyone draws who they buy a gift for.',
  shareAppCopied: 'Link copied ✓',
  create: 'Create group',
  creating: 'Creating…',
  shareTitle: 'Your group is ready!',
  shareText:
    'Send this link to everyone in the group. Each person draws on their own and nobody, not even you, can see the other pairs. The group is deleted after 30 days.',
  shareWarning:
    "Save the link. Groups aren't listed anywhere, so without it there's no way back.",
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
    "Take a screenshot. With this code you can see your result on another device too. Don't lose the group link, it's the only way back.",
  otherDevice: 'Already drew on another device?',
  pickName: 'Choose your name',
  yourName: 'Your name',
  code: 'Code',
  show: 'Show',
  notFoundTitle: 'Group not found',
  notFoundText:
    'The link is wrong or the group has expired. Groups are deleted after 30 days.',
  newGroup: 'Create a new group',
  createOwn: '+ Create your own group',
  footerMade: 'Made with ❤️',
  footerSource: 'Source code',
  errorTaken: '{name} has already drawn.',
  errorWrongCode: 'Wrong code.',
  errorLocked: 'Too many wrong attempts. Try again tomorrow.',
  errorAlreadyDrawn: 'Someone already drew in this group on this device.',
  notYou: 'Not {name}? Draw for yourself',
  forgetWarning:
    'This device will forget the result for {name}. The only way back is the code {code}. Have you saved it?',
  forgetConfirm: 'Yes, forget it',
  forgetCancel: 'No, stay',
  copyManually:
    "Copying didn't work. Select the link above and copy it by hand.",
  errorHuman: 'Verification failed. Reload the page and try again.',
  errorTooMany: 'Too many groups were created from here today. Try tomorrow.',
  errorMinNames: 'Enter at least {min} names.',
  errorMaxNames: 'At most {max} names.',
  errorNameLength: 'A name can have at most {length} characters.',
  errorBadChars: "Names can't contain . # $ / [ ]",
  errorDuplicate: 'Every name must be different.',
  errorBudget: 'The budget must be a whole number from €1 to €{max}.',
};

export const dictionaries: Record<Lang, Dict> = { sk, en };

export function formatNumber(lang: string, value: number) {
  return value.toLocaleString(lang === 'sk' ? 'sk-SK' : 'en-GB');
}

export function fmt(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ''));
}
