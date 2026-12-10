---
mot: DREAD
titre: DREAD
niveau: 3
voir_aussi: [STRIDE, RISQUE, IMPACT]
docs:
  - titre: Wikipédia – DREAD (modèle de risque)
    url: https://en.wikipedia.org/wiki/DREAD_(risk_assessment_model)
defis:
  - affirmation: "DREAD est toujours la référence de Microsoft."
    reponse: faux
    explication: "Microsoft l'a abandonné."
    phrase: "Microsoft a abandonné DREAD, jugée trop subjective."
  - affirmation: "DREAD note cinq critères, dont la facilité à reproduire l'attaque."
    reponse: vrai
    explication: "Reproductibilité."
    phrase: "DREAD note cinq critères, dont la reproductibilité."
---

## Définition

**DREAD** est une ancienne grille de Microsoft pour **noter** une menace sur cinq critères : **D**ommages, **R**eproductibilité, **E**xploitabilité, utilisateurs touchés (**A**ffected users), **D**écouvrabilité. Jugée trop subjective, elle a été abandonnée au profit de méthodes comme le CVSS.

## Analogie

Noter un film sur cinq critères : deux spectateurs donnent rarement la même note.

## En pratique

```yaml
menace: injection SQL sur la recherche
dommages: 9
reproductibilite: 10
exploitabilite: 7
utilisateurs_touches: 10
decouvrabilite: 8
moyenne: 8.8
```

## Pièges courants

- Prendre une note DREAD pour une mesure objective.
- Confondre DREAD (noter) et STRIDE (trouver les menaces).

## À retenir

- Microsoft a abandonné DREAD, jugée trop subjective.
- DREAD note cinq critères, dont la reproductibilité.
