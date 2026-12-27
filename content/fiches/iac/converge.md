---
mot: CONVERGE
titre: "Molecule converge"
niveau: 3
voir_aussi: [MOLECULE, DRIVER, IDEMPOTENCE]
docs:
  - titre: "Molecule – Documentation"
    url: https://ansible.readthedocs.io/projects/molecule/
defis:
  - affirmation: "`molecule converge` détruit l'instance dès que le rôle est appliqué."
    reponse: faux
    explication: "L'instance reste en place ; `molecule destroy` la supprime."
    phrase: "Croire que converge nettoie derrière lui : l'instance reste en vie."
  - affirmation: "`molecule converge` exécute le playbook qui applique le rôle à l'instance de test."
    reponse: vrai
    explication: "C'est l'étape d'application du scénario."
    phrase: "Converge applique le rôle à l'instance de test."
---

## Définition

**`molecule converge`** crée l'instance si besoin, puis **applique le rôle** dessus. C'est la boucle de travail : modifier, relancer, observer.

## Analogie

Une cuisine d'essai : on refait la recette sur le même plan de travail sans le reconstruire à chaque fois.

## En pratique

```bash
molecule converge  # applique le rôle
molecule verify    # contrôle le résultat
molecule destroy   # supprime l'instance
```

## Pièges courants

- Croire que converge nettoie derrière lui : l'instance reste en vie.
- Le prendre pour le test complet : `molecule test` enchaîne toute la séquence depuis zéro.

## À retenir

- Converge applique le rôle à l'instance de test.
- L'instance reste disponible entre deux essais.
