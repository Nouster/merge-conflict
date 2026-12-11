---
mot: MODULE
titre: Module
niveau: 1
voir_aussi: [TACHE, PING, PLAYBOOK]
docs:
  - titre: Modules intégrés d'Ansible
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/index.html
defis:
  - affirmation: "Pour installer un paquet, mieux vaut `shell` qu'un module dédié."
    reponse: faux
    explication: "Un module dédié vérifie l'état avant d'agir ; `shell` relance la commande à chaque fois."
    phrase: "Écrire `shell: apt install nginx` quand le module `apt` existe : lui sait vérifier si le paquet est déjà là."
  - affirmation: "`ansible-doc apt` affiche le mode d'emploi du module `apt`."
    reponse: vrai
    explication: "Chaque module a ses propres paramètres, documentés ainsi."
    phrase: "`ansible-doc <module>` donne le mode d'emploi."
---

## Définition

Un **module** est un petit programme prêt à l'emploi qu'Ansible envoie sur la machine pour faire **une chose précise** : installer un paquet (`apt`), copier un fichier (`copy`), gérer un service (`service`). Une tâche appelle un module.

## Analogie

Un outil de la boîte à outils : un tournevis pour visser, une pince pour serrer. Chacun fait une chose.

## En pratique

```bash
ansible web -i inventaire.ini -m copy -a "src=index.html dest=/var/www/html/"
```

## Pièges courants

- Écrire `shell: apt install nginx` quand le module `apt` existe : lui sait vérifier si le paquet est déjà là.
- Deviner les paramètres : chaque module a les siens.

## À retenir

- Une tâche = un module + ses paramètres.
- `ansible-doc <module>` donne le mode d'emploi.
