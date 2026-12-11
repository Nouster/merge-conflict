---
mot: IMPACT
titre: Impact
niveau: 3
voir_aussi: [RISQUE, ACTIF, RESIDUEL]
docs:
  - titre: ANSSI – Méthode EBIOS Risk Manager
    url: https://cyber.gouv.fr/la-methode-ebios-risk-manager
defis:
  - affirmation: "L'impact d'une fuite ne dépend que du nombre de lignes."
    reponse: faux
    explication: "La sensibilité des données compte."
    phrase: "L'impact dépend de la sensibilité des données."
  - affirmation: "L'impact se mesure aussi en image et en conformité."
    reponse: vrai
    explication: "Pas seulement en argent."
    phrase: "Il se mesure en argent, en image et en conformité."
---

## Définition

L'**impact** mesure les **dégâts** si une menace se réalise : argent perdu, données exposées, service arrêté, image abîmée, amendes. Il dépend de la **sensibilité** des actifs touchés. C'est l'un des deux axes du risque, avec la vraisemblance.

## Analogie

La hauteur d'une chute : trébucher sur un trottoir ou tomber d'un toit.

## En pratique

```yaml
impact:
  fuite_mots_de_passe_haches: moyen
  fuite_donnees_de_sante: critique      # sensibilité, amendes, image
  page_vitrine_indisponible: faible
```

## Pièges courants

- Mesurer l'impact seulement en nombre de lignes exposées.
- Oublier l'impact sur la réputation et les obligations légales.

## À retenir

- L'impact dépend de la sensibilité des données.
- Il se mesure en argent, en image et en conformité.
