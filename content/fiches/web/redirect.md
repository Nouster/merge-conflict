---
mot: REDIRECT
titre: REDIRECT
niveau: 1
voir_aussi: [HISTORY, SLASH]
docs:
  - titre: MDN – Redirections HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections
defis:
  - affirmation: "Un 301 indique un déplacement définitif, un 302 temporaire."
    reponse: vrai
    explication: "Le code 301 signale un déplacement permanent, 302 un déplacement temporaire."
    phrase: "Un 301 indique un déplacement définitif, un 302 temporaire."
  - affirmation: "Un code 301 se contente d'afficher un message sans changer d'adresse."
    reponse: faux
    explication: "Une 301 fait suivre la nouvelle adresse : elle sert au changement définitif."
    phrase: "Utiliser 301 pour une mise en place temporaire : les navigateurs le gardent en mémoire."
---

## Définition

Une **redirection** HTTP répond par un code 3xx et un en-tête `Location` : le navigateur refait aussitôt la requête vers la nouvelle URL.

## Analogie

Le panneau « Déménagement » sur une vieille porte : on te renvoie à la nouvelle adresse.

## En pratique

```http
HTTP/1.1 301 Moved Permanently
Location: https://exemple.fr/nouvelle-page
```

## Pièges courants

- Utiliser 301 pour une mise en place temporaire : les navigateurs le gardent en mémoire.
- Créer une boucle de redirections : le navigateur abandonne après quelques sauts.

## À retenir

- Un 301 indique un déplacement définitif, un 302 temporaire.
- Le navigateur lit l'en-tête Location pour connaître la nouvelle URL.
