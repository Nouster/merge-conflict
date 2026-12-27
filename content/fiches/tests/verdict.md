---
mot: VERDICT
titre: Verdict d'un test
niveau: 3
voir_aussi: [PASS, FAIL, ERROR, SKIP]
docs:
  - titre: pytest – Documentation
    url: https://docs.pytest.org/en/stable/how-to/output.html
defis:
  - affirmation: "Un vert obtenu sans assertion ne prouve presque rien."
    reponse: vrai
    explication: "Aucun résultat n'a été comparé."
    phrase: "Un vert sans assertion ne prouve presque rien."
  - affirmation: "Un test sans assertion prouve que le résultat est juste."
    reponse: faux
    explication: "Il prouve seulement l'absence d'exception."
    phrase: "Faire confiance à un vert obtenu sans aucune assertion."
---

## Définition

Le verdict est **le résultat qu'un outil attribue à un test** : réussi, échoué, en erreur ou ignoré. Il n'a de valeur que si le test contient une vérification pertinente.

## Analogie

La décision d'un arbitre : elle ne vaut que s'il a vraiment regardé l'action.

## En pratique

```text
$ pytest -q
.F.s                                                [100%]
1 failed, 2 passed, 1 skipped

. réussi   F échoué   s ignoré   E erreur
```

## Pièges courants

- Faire confiance à un vert obtenu sans aucune assertion.
- Traiter un test ignoré comme réussi : ignoré n'est pas réussi.

## À retenir

- Un test a un verdict : réussi, échoué, en erreur ou ignoré.
- Un vert sans assertion ne prouve presque rien.
