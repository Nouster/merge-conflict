---
mot: KITCHEN
titre: Test Kitchen
niveau: 3
voir_aussi: [MOLECULE, TESTINFRA, TERRATEST]
docs:
  - titre: Documentation de Test Kitchen
    url: https://kitchen.ci/docs/getting-started/introduction/
defis:
  - affirmation: "Test Kitchen a été créé pour Ansible."
    reponse: faux
    explication: "Il vient du monde Chef."
    phrase: "Garder les machines de test allumées : elles coûtent et dérivent."
  - affirmation: "Test Kitchen suit un cycle créer, converger, vérifier, détruire."
    reponse: vrai
    explication: "Comme Molecule après lui."
    phrase: "Son cycle : créer, converger, vérifier, détruire."
---

## Définition

**Test Kitchen** est un outil de test d'infrastructure né dans l'écosystème **Chef**. Il crée une machine jetable, y applique la configuration (« converger »), lance des vérifications puis détruit tout. Molecule a repris ce cycle pour Ansible, et kitchen-terraform l'a adapté à Terraform.

## Analogie

Une cuisine d'essai où l'on teste une recette avant de la servir.

## En pratique

```bash
kitchen create
kitchen converge
kitchen verify
kitchen destroy
```

## Pièges courants

- Garder les machines de test allumées : elles coûtent et dérivent.
- Choisir Kitchen pour un nouveau projet Ansible : Molecule est l'outil courant.

## À retenir

- Test Kitchen vient de Chef.
- Son cycle : créer, converger, vérifier, détruire.
