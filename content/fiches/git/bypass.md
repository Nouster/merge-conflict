---
mot: "BYPASS"
titre: "Contournement"
niveau: 3
voir_aussi: [ADMIN, FREEZE]
docs:
  - titre: "Documentation GitHub – Contournement"
    url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
defis:
  - affirmation: "Une règle sans liste de bypass est ignorée."
    reponse: faux
    explication: "Elle vaut pour tous."
    phrase: "Mettre toute l'équipe dans la liste."
  - affirmation: "Un bot de release peut y figurer."
    reponse: vrai
    explication: "La liste doit rester courte."
    phrase: "La liste doit rester courte."
---

## Définition

Une liste de **bypass** désigne **qui peut passer outre** les règles.

## Analogie

Le passe réservé au concierge.

## En pratique

```bash
gh ruleset check main
```

## Pièges courants

- Mettre toute l'équipe dans la liste.
- Ne jamais relire les contournements.

## À retenir

- La liste doit rester courte.
- Chaque passage laisse une trace.
