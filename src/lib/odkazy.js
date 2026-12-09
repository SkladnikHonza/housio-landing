// Kam vedou tlačítka z webu do aplikace.
//
// PAST, na kterou jsme sedli: holá adresa housio.online otevře PŘIHLÁŠENÍ,
// ne registraci. Nový zájemce tedy po kliknutí na „Vyzkoušet zdarma" uviděl
// formulář pro existující účet — v hlavičce, v úvodu i v patičce, tedy na
// všech stránkách webu. Registraci posílal jedině ceník.
//
// Aplikace přepne na registraci jen když dostane jeden z těchto parametrů
// (housio/src/lib/vybranyPlan.js + App.jsx -> chceRegistraci()):
//     ?registrace=1      — zájemce bez vybraného plánu
//     ?plan=basic|pro|business   — zájemce z ceníku
//     ?ref=KOD           — pozvánka od partnera
//
// Proto: odkaz „Vyzkoušet zdarma" vždy přes ODKAZ_REGISTRACE,
//        odkaz „Přihlásit" přes ODKAZ_PRIHLASENI.
//
// Holou adresu nikam nepiš ručně — hlídá to test src/lib/odkazy.test.js.

export const APLIKACE = 'https://www.housio.online'

/** Přihlášení existujícího uživatele. */
export const ODKAZ_PRIHLASENI = APLIKACE

/** Registrace nového zájemce. */
export const ODKAZ_REGISTRACE = `${APLIKACE}/?registrace=1`

/**
 * Odkaz z ceníku. Free nemá co platit, takže jde rovnou na registraci;
 * u placených plánů posíláme plán i měnu, kterou člověk v ceníku viděl,
 * ať mu Stripe po registraci strhne přesně tu cenu.
 */
export function odkazNaPlan(plan, mena) {
  if (!plan || plan === 'free') return ODKAZ_REGISTRACE
  return `${APLIKACE}/?plan=${plan}&billing=mesicne&mena=${mena}`
}
