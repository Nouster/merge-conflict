---
mot: CODEGEN
titre: "Codegen"
niveau: 2
voir_aussi: [LOCATOR, BROWSER, VIEWER, CLICK]
docs:
  - titre: "Playwright – Test generator"
    url: https://playwright.dev/docs/codegen
defis:
  - affirmation: "Codegen propose des localisateurs à partir de vos actions."
    reponse: vrai
    explication: "Il les écrit dans le script."
    phrase: "Il enregistre des actions et propose des localisateurs."
  - affirmation: "Codegen comprend seul ce que le test doit prouver."
    reponse: faux
    explication: "C'est à vous de choisir les vérifications."
    phrase: "Croire qu'il comprend l'intention du test."
---

## Définition

**Codegen** est le **générateur de tests** de Playwright : il observe vos actions dans le navigateur et écrit le script correspondant. C'est un point de départ, pas un test fini.

## Analogie

Un secrétaire qui note tout ce qu'on fait : le brouillon est fidèle, mais il faut le relire.

## En pratique

```bash
npx playwright codegen http://localhost:3000
```

## Pièges courants

- Garder le script tel quel, sans assertion utile.
- Croire qu'il comprend l'intention du test.

## À retenir

- Il enregistre des actions et propose des localisateurs.
- Relire et compléter le résultat.
