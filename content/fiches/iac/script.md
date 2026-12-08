---
mot: SCRIPT
titre: Script
niveau: 1
voir_aussi: [PLAYBOOK, MODULE, CONFIGURATION]
docs:
  - titre: Glossaire d'Ansible
    url: https://docs.ansible.com/ansible/latest/reference_appendices/glossary.html
defis:
  - affirmation: "Un script shell vérifie toujours l'état de la machine avant d'agir."
    reponse: faux
    explication: "Il exécute ses commandes sans se poser de question."
    phrase: "Il décrit des étapes, pas l'état voulu."
  - affirmation: "Rejouer un script peut dupliquer des réglages."
    reponse: vrai
    explication: "Par exemple avec `>>`, qui ajoute une ligne à chaque exécution."
    phrase: "Le rejouer n'est pas toujours sûr."
---

## Définition

Un **script** est une suite de commandes enregistrées dans un fichier et exécutées dans l'ordre. Pratique, mais il dit **comment faire** : le rejouer peut échouer ou dupliquer des réglages.

## Analogie

Une recette recopiée à la lettre : elle ajoute du sel à chaque fois, même si le plat est déjà salé.

## En pratique

```bash
#!/bin/bash
useradd ada
mkdir /srv/app
echo "export ENV=prod" >> /etc/profile
```

## Pièges courants

- Relancer un script en pensant qu'il vérifie l'état : `useradd ada` échoue au deuxième passage.
- Y laisser des mots de passe : le fichier est lu, copié, commité.

## À retenir

- Il décrit des étapes, pas l'état voulu.
- Le rejouer n'est pas toujours sûr.
