---
mot: CHECK
titre: --check
niveau: 1
voir_aussi: [DRYRUN, DIFFMODE, SITE]
docs:
  - titre: Documentation d'Ansible – Mode check
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html
defis:
  - affirmation: "`--check` applique les changements puis les annule."
    reponse: faux
    explication: "Il simule sans rien appliquer."
    phrase: "Croire que `--check` applique puis annule : il ne fait que simuler."
  - affirmation: "Avec `--check`, certains modules ne savent pas simuler et sont ignorés."
    reponse: vrai
    explication: "Tous ne gèrent pas ce mode."
    phrase: "`--check` simule, sans modifier."
---

## Définition

**`--check`** lance un playbook **à blanc** : Ansible annonce ce qu'il changerait, **sans rien modifier**.

## Analogie

Un essayage avant achat : on voit le résultat sans rien payer.

## En pratique

```bash
# simule et montre les différences
ansible-playbook site.yml --check --diff
```

## Pièges courants

- Croire que `--check` applique puis annule : il ne fait que simuler.
- Prendre une simulation réussie pour une garantie : elle reste partielle.

## À retenir

- `--check` simule, sans modifier.
- Ajoute `--diff` pour voir le détail.
