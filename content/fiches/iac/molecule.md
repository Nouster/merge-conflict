---
mot: MOLECULE
titre: Molecule
niveau: 2
voir_aussi: [LINTER, IDEMPOTENCE, ROLE]
docs:
  - titre: Documentation de Molecule
    url: https://ansible.readthedocs.io/projects/molecule/
defis:
  - affirmation: "Molecule teste un rôle sur les serveurs de production."
    reponse: faux
    explication: "Dans des machines jetables."
    phrase: "Tester seulement que le rôle se joue sans erreur, sans vérifier le résultat."
  - affirmation: "`molecule test` crée, joue, rejoue, vérifie puis détruit."
    reponse: vrai
    explication: "Un cycle complet."
    phrase: "Il rejoue le rôle pour vérifier l'idempotence."
---

## Définition

**Molecule** teste un rôle Ansible dans des **machines jetables** (souvent des conteneurs). Son cycle : créer l'instance, jouer le rôle, le **rejouer** pour vérifier l'idempotence, vérifier le résultat, puis tout détruire.

## Analogie

Un banc d'essai où l'on monte un moteur, le fait tourner, puis le démonte.

## En pratique

```bash
molecule init scenario
molecule test
```

## Pièges courants

- Tester seulement que le rôle se joue sans erreur, sans vérifier le résultat.
- Tester dans une image très différente de la production.

## À retenir

- Molecule teste un rôle dans des instances jetables.
- Il rejoue le rôle pour vérifier l'idempotence.
