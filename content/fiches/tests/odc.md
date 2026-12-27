---
mot: ODC
titre: Orthogonal Defect Classification
niveau: 2
voir_aussi: [DEFECT, TRIAGE, BUGS]
docs:
  - titre: "Chillarege et al., IEEE TSE 1992 – ODC"
    url: https://doi.org/10.1109/32.177364
defis:
  - affirmation: "L'ODC classe les défauts selon des attributs indépendants."
    reponse: vrai
    explication: "D'où « orthogonale »."
    phrase: "On classe par attributs indépendants."
  - affirmation: "L'ODC sert à analyser en détail la cause d'un seul bug."
    reponse: faux
    explication: "Elle lit des tendances."
    phrase: "On lit des tendances, pas un défaut isolé."
---

## Définition

L'**ODC** est une méthode née chez IBM qui classe chaque défaut selon des **attributs indépendants**, dont son type et son déclencheur. La répartition obtenue renseigne sur les faiblesses du développement et des tests.

## Analogie

Un garage qui note pour chaque panne la pièce touchée et la circonstance, puis cherche les tendances.

## En pratique

```text
Défaut : la remise est appliquée deux fois

Type de défaut : Algorithm/Method     (nature de la correction)
Déclencheur    : Test Variation       (ce qui l'a fait apparaître)
Impact         : Capability           (effet pour le client)
```

## Pièges courants

- Multiplier les catégories au point que deux personnes classent différemment.
- S'en servir pour juger les personnes plutôt que le processus.

## À retenir

- On classe par attributs indépendants.
- On lit des tendances, pas un défaut isolé.
