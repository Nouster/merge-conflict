---
mot: EXTRAVARS
titre: Variables -e
niveau: 2
voir_aussi: [PRECEDENCE, SURCHARGER, PROMPT]
docs:
  - titre: Documentation d'Ansible – Définir des variables en ligne de commande
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_variables.html#defining-variables-at-runtime
defis:
  - affirmation: "Une variable passée avec `-e` peut être surchargée par group_vars."
    reponse: faux
    explication: "`-e` gagne toujours."
    phrase: "Mettre des secrets en clair dans `-e` : ils finissent dans l'historique du shell."
  - affirmation: "`-e @fichier.yml` charge des variables depuis un fichier."
    reponse: vrai
    explication: "Avec un arobase."
    phrase: "`-e @fichier.yml` charge un fichier."
---

## Définition

Les **extra vars**, passées avec `-e` (ou `--extra-vars`), ont la **priorité la plus haute** : rien ne peut les surcharger. On les réserve aux valeurs du moment, comme la version à déployer.

## Analogie

Une consigne du chef donnée de vive voix, qui passe avant toutes les notes écrites.

## En pratique

```bash
ansible-playbook deploie.yml -e appli_version=2.4
ansible-playbook deploie.yml -e @prod-secrets.yml --ask-vault-pass
```

## Pièges courants

- Mettre des secrets en clair dans `-e` : ils finissent dans l'historique du shell.
- S'en servir pour tout : la vraie configuration doit rester dans le dépôt.

## À retenir

- `-e` a la priorité la plus haute.
- `-e @fichier.yml` charge un fichier.
