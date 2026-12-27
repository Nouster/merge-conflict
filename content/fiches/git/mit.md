---
mot: "MIT"
titre: "Licence MIT"
niveau: 2
voir_aussi: [APACHE, NETWORK]
docs:
  - titre: "Documentation référence – Licence MIT"
    url: https://opensource.org/license/mit
defis:
  - affirmation: "La licence MIT interdit l'usage commercial."
    reponse: faux
    explication: "Elle l'autorise."
    phrase: "Publier sans licence et croire le code libre."
  - affirmation: "Elle tient en quelques paragraphes."
    reponse: vrai
    explication: "La notice doit rester."
    phrase: "La notice doit rester."
---

## Définition

La licence **MIT** est courte et **permissive** : réutiliser librement en gardant la notice.

## Analogie

« Sers-toi, mais laisse mon nom. »

## En pratique

```bash
gh repo create mon-projet --public --license mit
```

## Pièges courants

- Publier sans licence et croire le code libre.
- Retirer la notice de copyright.

## À retenir

- La notice doit rester.
- Sans licence, réutiliser n'est pas permis d'office.
