---
mot: LINEINFILE
titre: Module lineinfile
niveau: 1
voir_aussi: [FICHIER, MODULE, IDEMPOTENCE]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.lineinfile
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/lineinfile_module.html
defis:
  - affirmation: "lineinfile ajoute la ligne à chaque lancement."
    reponse: faux
    explication: "Il ne l'ajoute que si elle manque."
    phrase: "Croire qu'il ajoute une ligne à chaque passage : sans `regexp`, il compare la ligne entière."
  - affirmation: "`regexp` permet de remplacer une ligne existante au lieu d'en ajouter une."
    reponse: vrai
    explication: "Elle repère la ligne visée."
    phrase: "`regexp` repère la ligne à remplacer."
---

## Définition

**lineinfile** garantit qu'**une ligne précise** est présente (ou absente) dans un fichier. Si la ligne est déjà là, il ne fait rien. Avec `regexp`, il repère une ligne existante et la remplace.

## Analogie

Un correcteur qui vérifie qu'une phrase figure dans le contrat, et ne l'ajoute que si elle manque.

## En pratique

```yaml
- name: Interdire la connexion root par SSH
  ansible.builtin.lineinfile:
    path: /etc/ssh/sshd_config
    regexp: '^PermitRootLogin'
    line: 'PermitRootLogin no'
```

## Pièges courants

- Croire qu'il ajoute une ligne à chaque passage : sans `regexp`, il compare la ligne entière.
- L'enchaîner vingt fois sur le même fichier : mieux vaut un template.

## À retenir

- lineinfile n'agit que si la ligne manque ou diffère.
- `regexp` repère la ligne à remplacer.
