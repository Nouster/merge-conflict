---
mot: DRIVER
titre: "Driver (Molecule)"
niveau: 3
voir_aussi: [MOLECULE, CONVERGE]
docs:
  - titre: "Molecule – Documentation"
    url: https://ansible.readthedocs.io/projects/molecule/
defis:
  - affirmation: "Le driver de Molecule est le module qui vérifie les résultats du rôle."
    reponse: faux
    explication: "La vérification revient au verifier ; le driver fournit les instances."
    phrase: "Confondre driver et verifier : le premier fournit les machines, le second les contrôle."
  - affirmation: "Le driver de Molecule dit comment les instances de test sont fournies."
    reponse: vrai
    explication: "Il se déclare dans `molecule.yml`."
    phrase: "Le driver fournit les instances de test."
---

## Définition

Le **driver** est le composant de Molecule qui **fournit les instances de test** : il indique comment les créer et les détruire, pour tester le rôle sur une machine jetable.

## Analogie

Le loueur de matériel d'un tournage : il livre les décors, puis les reprend ; il ne joue pas la scène.

## En pratique

```yaml
# molecule.yml
driver:
  name: default  # création décrite par create.yml
platforms:
  - name: instance
```

## Pièges courants

- Confondre driver et verifier : le premier fournit les machines, le second les contrôle.
- Croire qu'il faut Docker : d'autres environnements sont possibles.

## À retenir

- Le driver fournit les instances de test.
- Il se règle dans `molecule.yml`.
