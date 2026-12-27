---
mot: USER
titre: "Utilisateur"
niveau: 1
voir_aussi: [ACCOUNT, ADMIN, ROLE]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Partager un compte simplifie la traçabilité."
    reponse: faux
    explication: "On ne sait plus qui a fait quoi."
    phrase: "Un compte correspond à une seule personne."
  - affirmation: "Le principe du moindre privilège s'applique aux utilisateurs."
    reponse: vrai
    explication: "Moins de droits, moins de dégâts en cas de vol."
    phrase: "Un utilisateur n'a que les droits nécessaires à sa tâche."
---

## Définition

Un **user** (utilisateur) est la **personne ou le programme qui se sert d'un système** avec un compte. Ses droits doivent correspondre à ce qu'il a besoin de faire, pas plus.

## Analogie

Un locataire qui a la clé de son appartement, pas celle des autres.

## En pratique

```bash
# Afficher son identité et ses groupes
whoami
groups
```

## Pièges courants

- Partager un compte entre collègues.
- Donner à tous des droits d'administrateur « pour gagner du temps ».

## À retenir

- Un compte correspond à une seule personne.
- Un utilisateur n'a que les droits nécessaires à sa tâche.
