---
mot: UNTIL
titre: Until
niveau: 2
voir_aussi: [WHEN, BOUCLE, ASYNC]
docs:
  - titre: Documentation d'Ansible – Boucles
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_loops.html
defis:
  - affirmation: "`until` et `when` font la même chose."
    reponse: faux
    explication: "`when` décide si la tâche s'exécute ; `until` la répète."
    phrase: "Confondre `until` avec `when` : l'un répète, l'autre filtre."
  - affirmation: "`until` s'utilise avec `retries` et `delay`."
    reponse: vrai
    explication: "Ils fixent le nombre d'essais et la pause."
    phrase: "On borne les essais avec `retries`."
---

## Définition

**`until`** **répète une tâche jusqu'à ce qu'une condition soit vraie**. Utile pour attendre un service qui démarre.

## Analogie

Rappeler quelqu'un toutes les cinq minutes jusqu'à ce qu'il décroche, sans dépasser dix appels.

## En pratique

```yaml
- ansible.builtin.uri:
    url: http://localhost/health
  register: res
  until: res.status == 200 # condition de sortie
  retries: 10
  delay: 5
```

## Pièges courants

- Confondre `until` avec `when` : l'un répète, l'autre filtre.
- Oublier `register` : la condition n'a rien à tester.

## À retenir

- On borne les essais avec `retries`.
- Répète jusqu'à réussite.
