---
mot: NONCE
titre: Nonce
niveau: 3
voir_aussi: [PKCE, SRI, EVAL]
docs:
  - titre: "MDN – CSP : script-src (nonce)"
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src
defis:
  - affirmation: "Un nonce de CSP peut être le même sur toutes les pages."
    reponse: faux
    explication: "Fixe, il serait recopié par l'attaquant dans son script."
    phrase: "Garder le même nonce sur toutes les pages : l'attaquant le recopie dans son script injecté."
  - affirmation: "Un nonce sert à empêcher qu'on rejoue un message déjà envoyé."
    reponse: vrai
    explication: "Il ne sert qu'une fois."
    phrase: "Aléatoire, à usage unique : contre le rejeu."
---

## Définition

Un **nonce** (number used once) est une **valeur aléatoire à usage unique**. Dans une CSP, le serveur en tire un nouveau à chaque page et ne laisse s'exécuter que les scripts qui le portent ; en authentification, il empêche de **rejouer** une réponse interceptée.

## Analogie

Le mot de passe du jour à l'entrée d'un club : celui d'hier ne marche plus.

## En pratique

```html
<!-- En-tête : Content-Security-Policy: script-src 'nonce-r4nd0mPAG3' -->
<script nonce="r4nd0mPAG3">
  console.log("autorisé : le nonce correspond");
</script>
<script>
  console.log("bloqué : pas de nonce");
</script>
```

## Pièges courants

- Garder le même nonce sur toutes les pages : l'attaquant le recopie dans son script injecté.
- Le générer avec `Math.random()` : il faut une source aléatoire cryptographique.

## À retenir

- Aléatoire, à usage unique : contre le rejeu.
- En CSP, un nouveau à chaque réponse.
