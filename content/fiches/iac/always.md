---
mot: ALWAYS
titre: always
niveau: 2
voir_aussi: [RESCUE, BLOC, TAGS]
docs:
  - titre: "Documentation d'Ansible – Les blocs"
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_blocks.html
defis:
  - affirmation: "La section `always` ne s'exécute que si une tâche a échoué."
    reponse: faux
    explication: "C'est `rescue` ; `always` s'exécute dans tous les cas."
    phrase: "Confondre `always` et `rescue` : seule `rescue` attend un échec."
  - affirmation: "La section `always` s'exécute que le `block` réussisse ou échoue."
    reponse: vrai
    explication: "On y place le nettoyage."
    phrase: "`always` s'exécute en toutes circonstances."
---

## Définition

**`always`** est la **section d'un `block` exécutée quoi qu'il arrive**, après les tâches et l'éventuel `rescue`. Elle sert au nettoyage ou à la remise en service.

## Analogie

Fermer le gaz en quittant la cuisine, que le plat soit réussi ou brûlé.

## En pratique

```yaml
- block:
    - ansible.builtin.command: /opt/deploy.sh
  rescue:
    - ansible.builtin.debug: { msg: "Échec" }
  always:            # exécuté dans tous les cas
    - ansible.builtin.file:
        path: /tmp/deploy.lock
        state: absent
```

## Pièges courants

- Confondre `always` et `rescue` : seule `rescue` attend un échec.
- Croire qu'elle efface l'échec : sans `rescue`, la machine reste en erreur.

## À retenir

- `always` s'exécute en toutes circonstances.
- Idéale pour nettoyer.
