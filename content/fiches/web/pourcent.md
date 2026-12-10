---
mot: POURCENT
titre: Signe pourcent (%) dans une URL
niveau: 1
voir_aussi: [ENCODAGE, URL, ADRESSE]
docs:
  - titre: MDN – Percent-encoding
    url: https://developer.mozilla.org/fr/docs/Glossary/Percent-encoding
defis:
  - affirmation: "Dans une URL, `%` peut s'écrire tel quel."
    reponse: faux
    explication: "Il s'écrit `%25`."
    phrase: "Le signe lui-même s'écrit `%25`."
  - affirmation: "Après `%` viennent deux chiffres hexadécimaux."
    reponse: vrai
    explication: "Comme `%2F` pour `/`."
    phrase: "Après `%` viennent deux chiffres hexadécimaux."
---

## Définition

Le signe **pourcent** commence chaque code d'encodage dans une URL : `%` suivi de **deux chiffres hexadécimaux** qui donnent le code d'un octet. `%2F` vaut `/`, `%3F` vaut `?`.

## Analogie

Le code d'un caractère spécial dans un SMS ancien : un symbole d'échappement, puis un numéro.

## En pratique

```javascript
console.log(decodeURIComponent("100%25%20bio")); // « 100% bio »
```

## Pièges courants

- Laisser un `%` seul dans une URL : le serveur le lit comme un code incomplet.
- Confondre `%20` et `+` : le second n'est une espace que dans les formulaires.

## À retenir

- Après `%` viennent deux chiffres hexadécimaux.
- Le signe lui-même s'écrit `%25`.
