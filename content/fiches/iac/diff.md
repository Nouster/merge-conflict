---
mot: DIFF
titre: "--diff"
niveau: 1
voir_aussi: [DRYRUN]
docs:
  - titre: "Documentation d'Ansible – Check mode et diff mode"
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html
defis:
  - affirmation: "`--diff` à lui seul empêche toute modification."
    reponse: faux
    explication: "Il montre les différences mais applique ; c'est `--check` qui simule."
    phrase: "Croire que `--diff` simule : sans `--check`, les changements sont appliqués."
  - affirmation: "`--check --diff` montre les changements prévus sans les appliquer."
    reponse: vrai
    explication: "La simulation et l'affichage des différences se combinent."
    phrase: "`--diff` montre l'avant et l'après."
---

## Définition

**`--diff`** fait afficher **les différences** qu'une tâche apporte, par exemple les lignes modifiées d'un fichier. Seuls les modules qui le gèrent les montrent.

## Analogie

Le mode « suivi des modifications » d'un traitement de texte.

## En pratique

```bash
ansible-playbook site.yml --check --diff  # voir sans appliquer
```

## Pièges courants

- Croire que `--diff` simule : sans `--check`, les changements sont appliqués.
- Afficher un secret dans la sortie : mettre `diff: false` sur la tâche.

## À retenir

- `--diff` montre l'avant et l'après.
- Avec `--check`, on relit avant d'appliquer.
