---
mot: DIFFMODE
titre: Mode diff
niveau: 3
voir_aussi: [CHECKMODE, TEMPLATES, CHANGED]
docs:
  - titre: Documentation d'Ansible – Mode check et mode diff
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html
defis:
  - affirmation: "`--diff` empêche Ansible de modifier les fichiers."
    reponse: faux
    explication: "Il affiche seulement les différences."
    phrase: "Lancer `--diff` en croyant ne rien modifier : sans `--check`, il applique."
  - affirmation: "`--check --diff` montre les lignes qui changeraient, sans rien toucher."
    reponse: vrai
    explication: "Un aperçu complet."
    phrase: "Avec `--check`, il ne modifie rien."
---

## Définition

Le **mode diff** (`--diff`) affiche, pour chaque fichier modifié, les **lignes avant et après**. Seul, il modifie quand même ; combiné à `--check`, il donne un aperçu **sans rien changer**. On peut le couper pour une tâche sensible avec `diff: false`.

## Analogie

Le mode « suivi des modifications » d'un traitement de texte.

## En pratique

```bash
ansible-playbook site.yml --check --diff --limit web1
```

## Pièges courants

- Lancer `--diff` en croyant ne rien modifier : sans `--check`, il applique.
- Afficher le diff d'un fichier de secrets dans les journaux de CI : utiliser `diff: false`.

## À retenir

- `--diff` montre l'avant et l'après de chaque fichier.
- Avec `--check`, il ne modifie rien.
