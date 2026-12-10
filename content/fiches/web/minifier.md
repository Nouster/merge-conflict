---
mot: MINIFIER
titre: Minification
niveau: 3
voir_aussi: [POIDS, JAVASCRIPT, CSS]
docs:
  - titre: "MDN – Glossaire : Minification"
    url: https://developer.mozilla.org/fr/docs/Glossary/Minification
defis:
  - affirmation: "Minifier change le comportement du code."
    reponse: faux
    explication: "Le code fait exactement la même chose."
    phrase: "Le code minifié fait exactement la même chose."
  - affirmation: "Une source map permet de déboguer du code minifié."
    reponse: vrai
    explication: "Elle relie au code d'origine."
    phrase: "Une source map relie le code minifié au code d'origine."
---

## Définition

**Minifier**, c'est retirer d'un fichier JavaScript ou CSS tout ce qui est inutile à la machine : espaces, retours à la ligne, commentaires, noms longs. Le code fait la **même chose**, en moins d'octets. Une **source map** relie le résultat au code d'origine pour déboguer.

## Analogie

Un télégramme : les mots inutiles en moins, le message reste le même.

## En pratique

```javascript
// Avant
function additionner(premier, second) { return premier + second; }
// Après minification
function a(n,r){return n+r}
```

## Pièges courants

- Modifier à la main un fichier minifié.
- Publier les source maps d'un code privé sur un site public sans y réfléchir.

## À retenir

- Le code minifié fait exactement la même chose.
- Une source map relie le code minifié au code d'origine.
