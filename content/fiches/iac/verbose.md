---
mot: VERBOSE
titre: Mode verbose
niveau: 1
voir_aussi: [PLAYBOOK, RECAP]
docs:
  - titre: Documentation d'Ansible – ansible-playbook
    url: https://docs.ansible.com/ansible/latest/cli/ansible-playbook.html
defis:
  - affirmation: "L'option -v simule le playbook sans rien modifier."
    reponse: faux
    explication: "C'est --check qui simule ; -v ne fait qu'afficher plus de détails."
    phrase: "Lancer -v en pensant tester : les changements sont bien appliqués."
  - affirmation: "Répéter la lettre v augmente le niveau de détail."
    reponse: vrai
    explication: "-vvv affiche par exemple bien plus que -v."
    phrase: "Plus de v, plus de détails."
---

## Définition

Le mode **verbose** (`-v`) fait **détailler l'exécution** : résultats des modules, puis connexion avec `-vvvv`. Il sert à déboguer.

## Analogie

Un commentateur qui décrit chaque geste au lieu d'annoncer le score.

## En pratique

```bash
ansible-playbook site.yml -v
ansible-playbook site.yml -vvvv   # débogage de connexion
```

## Pièges courants

- Lancer -v en pensant tester : les changements sont bien appliqués.
- Afficher des secrets dans les journaux : penser à `no_log`.

## À retenir

- Plus de v, plus de détails.
- Plus de `v`, plus de détails.
