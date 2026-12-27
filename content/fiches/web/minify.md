---
mot: MINIFY
titre: "Minification"
niveau: 3
voir_aussi: [AVIF]
docs:
  - titre: "MDN – Minification"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Minification
defis:
  - affirmation: "Minifier réduit le poids d'un fichier sans changer son comportement."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Minifier réduit le poids d'un fichier sans changer son comportement."
    phrase: "Minifier réduit le poids d'un fichier sans changer son comportement."
  - affirmation: "Minifier un fichier change le résultat de son exécution."
    reponse: faux
    explication: "Une minification bien faite conserve le comportement ; elle réduit seulement le poids."
    phrase: "Croire que minifier cache le code : il reste lisible, la minification ne le protège pas."
---

## Définition

**Minifier** un fichier JavaScript ou CSS, c'est retirer espaces, commentaires et noms longs sans changer le comportement. Le fichier est plus léger à télécharger, mais devient difficile à lire pour un humain.

## Analogie

Une recette réécrite en abréviations : elle se lit moins bien, mais elle tient sur une carte.

## En pratique

```javascript
function ajouter(total, prix) { return total + prix; }
function a(t, p) { return t + p; }
```

## Pièges courants

- Croire que minifier cache le code : il reste lisible, la minification ne le protège pas.
- Minifier sans tester : une dépendance à un nom de fonction (dans `eval` ou `toString`) peut casser.

## À retenir

- Minifier réduit le poids d'un fichier sans changer son comportement.
- La minification ne protège pas le code : un fichier minifié reste lisible par un outil.
