---
mot: ECHAPPEMENT
titre: Échappement
niveau: 3
voir_aussi: [INJECTION, PREPAREE, APOSTROPHE]
docs:
  - titre: OWASP – Prévenir l'injection SQL
    url: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Échapper les apostrophes à la main suffit à se protéger de l'injection."
    reponse: faux
    explication: "C'est fragile ; les requêtes préparées sont la vraie parade."
    phrase: "Échapper à la main au lieu d'utiliser une requête préparée : un oubli suffit."
  - affirmation: "En SQL, une apostrophe s'échappe en la doublant."
    reponse: vrai
    explication: "`'l''hôtel'`."
    phrase: "En SQL, une apostrophe s'échappe en la doublant."
---

## Définition

L'**échappement** neutralise les caractères spéciaux d'un texte pour qu'ils restent du **texte**. En SQL, l'apostrophe se **double**. Le faire à la main est fragile : on préfère les requêtes préparées.

## Analogie

Mettre des guillemets autour d'une citation pour qu'on ne la prenne pas pour ta propre phrase.

## En pratique

```sql
CREATE TABLE lieu (nom TEXT);
INSERT INTO lieu VALUES ('l''hôtel');   -- apostrophe doublée
SELECT nom FROM lieu;                   -- l'hôtel
```

## Pièges courants

- Échapper à la main au lieu d'utiliser une requête préparée : un oubli suffit.
- Échapper deux fois : `l''''hôtel` s'affiche avec deux apostrophes.

## À retenir

- En SQL, une apostrophe s'échappe en la doublant.
- Les requêtes préparées rendent l'échappement manuel inutile.
