---
mot: IDEMPOTENCE
titre: Idempotence
niveau: 2
voir_aussi: [DECLARATIF, IMPERATIF, CHANGED, SCRIPT]
docs:
  - titre: Glossaire d'Ansible
    url: https://docs.ansible.com/ansible/latest/reference_appendices/glossary.html
defis:
  - affirmation: "`command` est idempotent par nature."
    reponse: faux
    explication: "Il s'exécute à chaque fois, sauf avec `creates:` ou `changed_when:`."
    phrase: "Croire que tous les modules le sont : `command` et `shell` s'exécutent à chaque fois, sauf avec `creates:` ou `changed_when:`."
  - affirmation: "Au second passage d'un playbook idempotent, aucune tâche n'est « changed »."
    reponse: vrai
    explication: "L'état voulu est déjà atteint."
    phrase: "Au second passage : `changed=0`."
---

## Définition

Une opération est **idempotente** quand la **rejouer donne le même résultat** : la première fois elle change l'état, les suivantes ne changent plus rien. C'est ce qui permet de relancer un playbook sans crainte.

## Analogie

Appuyer sur le bouton d'un ascenseur déjà demandé : l'appuyer dix fois ne l'appelle pas dix fois.

## En pratique

```bash
# Pas idempotent : une ligne de plus à chaque exécution
echo "export ENV=prod" >> /etc/profile
```

```yaml
- name: La ligne est présente, une seule fois
  ansible.builtin.lineinfile:
    path: /etc/profile
    line: export ENV=prod
```

## Pièges courants

- Croire que tous les modules le sont : `command` et `shell` s'exécutent à chaque fois, sauf avec `creates:` ou `changed_when:`.
- La confondre avec « ne rien faire » : le premier passage change l'état, ce sont les suivants qui sont neutres.

## À retenir

- Rejouer = même résultat.
- Au second passage : `changed=0`.
- Naturelle pour `apt`, `copy`, `service`.
