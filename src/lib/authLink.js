// Liens reçus par email (activation du compte, mot de passe oublié) : pur, testé par test/authLink.test.js.
/** « #verify/abc » → ['verify', 'abc'] ; autre chose → null. */
export const authLink = h => { const m = /^#(verify|reset)\/([\w-]{20,100})$/.exec(h ?? ''); return m ? [m[1], m[2]] : null; };
