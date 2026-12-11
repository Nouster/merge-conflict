---
mot: DRYRUN
titre: Dry run
niveau: 3
voir_aussi: [PLAN, CHANGED, IDEMPOTENCE]
docs:
  - titre: Documentation d'Ansible – Mode check et diff
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html
defis:
  - affirmation: "`--check` applique les changements puis les annule."
    reponse: faux
    explication: "Il ne modifie rien du tout."
    phrase: "`--check` simule, `--diff` montre les lignes."
  - affirmation: "En mode `--check`, les tâches `command` et `shell` sont sautées."
    reponse: vrai
    explication: "Ansible ne peut pas prévoir ce que fera une commande libre."
    phrase: "Les tâches `command` et `shell` sont sautées : un `--check` propre ne garantit pas un vrai passage sans erreur."
---

## Définition

Le **dry run** (`--check`) fait **simuler** le playbook : Ansible dit ce qui changerait **sans rien modifier**. Avec `--diff`, il montre aussi les lignes qui changeraient dans les fichiers. C'est le réflexe avant un déploiement.

## Analogie

Le simulateur de vol : on s'entraîne sur les commandes sans quitter le sol.

## En pratique

```bash
ansible-playbook site.yml --check --diff
```

```yaml
- name: Lire la version même en mode check
  ansible.builtin.command: nginx -v
  check_mode: false
  changed_when: false
```

## Pièges courants

- Les tâches `command` et `shell` sont sautées : un `--check` propre ne garantit pas un vrai passage sans erreur.
- Oublier `--diff` : on voit « changed » sans savoir quelles lignes changeraient.

## À retenir

- `--check` simule, `--diff` montre les lignes.
- Proche d'un `terraform plan`.
