---
mot: URL
titre: URL
niveau: 2
voir_aussi: [HTTP, ENDPOINT, GOTO, LOCALHOST]
docs:
  - titre: MDN – URL
    url: https://developer.mozilla.org/en-US/docs/Web/API/URL
defis:
  - affirmation: "Une base commune évite de répéter l'hôte dans les tests."
    reponse: vrai
    explication: "Playwright propose pour cela `baseURL`."
    phrase: "Une base commune évite de répéter l'hôte dans les tests."
  - affirmation: "Le fragment après `#` est envoyé au serveur."
    reponse: faux
    explication: "Il reste dans le navigateur."
    phrase: "Croire que le fragment après `#` est envoyé au serveur."
---

## Définition

Une **URL** est l'**adresse d'une ressource**, composée notamment d'un schéma, d'un hôte, d'un chemin et de paramètres. Un test de navigation la vérifie pour s'assurer d'avoir atteint la bonne page.

## Analogie

Une adresse postale complète : ville, rue, numéro et précisions pour le destinataire.

## En pratique

```javascript
const adresse = new URL('https://exemple.fr:8080/panier?tri=prix#haut');

console.log(adresse.protocol);                // "https:"
console.log(adresse.pathname);                // "/panier"
console.log(adresse.searchParams.get('tri')); // "prix"
```

## Pièges courants

- Coller des paramètres à la main sans les encoder.
- Croire que le fragment après `#` est envoyé au serveur.

## À retenir

- Schéma, hôte, chemin, paramètres, fragment.
- Une base commune évite de répéter l'hôte dans les tests.
