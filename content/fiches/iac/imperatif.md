---
mot: IMPERATIF
titre: Impératif
niveau: 2
voir_aussi: [DECLARATIF, SCRIPT, IDEMPOTENCE]
docs:
  - titre: Glossaire d'Ansible
    url: https://docs.ansible.com/ansible/latest/reference_appendices/glossary.html
defis:
  - affirmation: "Un script impératif peut être rejoué sans risque par défaut."
    reponse: faux
    explication: "Il refait tout, étape par étape, et peut échouer au second passage."
    phrase: "Rejouer un script impératif en espérant qu'il vérifie l'état : il refait tout, étape par étape."
  - affirmation: "Un script impératif décrit les étapes, pas l'état final voulu."
    reponse: vrai
    explication: "L'état n'est qu'une conséquence."
    phrase: "L'état final n'est qu'une conséquence."
---

## Définition

Une approche **impérative** décrit les **étapes à suivre** une à une : c'est à celui qui écrit de vérifier l'état avant d'agir. L'état final n'est qu'une **conséquence** des commandes lancées.

## Analogie

Une recette de cuisine : on suit les étapes dans l'ordre, qu'il reste ou non de la sauce dans le frigo.

## En pratique

```bash
useradd ada
mkdir -p /srv/app
chown ada /srv/app
```

## Pièges courants

- Croire qu'un script impératif est toujours à proscrire : pour un geste ponctuel, c'est le plus direct.
- Rejouer un script impératif en espérant qu'il vérifie l'état : il refait tout, étape par étape.

## À retenir

- On dit le comment, étape par étape.
- L'état final n'est qu'une conséquence.
- Rejouer peut échouer ou dupliquer.
