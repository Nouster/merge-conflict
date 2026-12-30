---
mot: THROTTLE
titre: throttle
niveau: 2
voir_aussi: [PLAY, FORKS]
docs:
  - titre: Documentation d'Ansible – Stratégies
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_strategies.html
defis:
  - affirmation: "`throttle` permet de dépasser la valeur de `forks`."
    reponse: faux
    explication: "Il ne peut que restreindre."
    phrase: "Croire qu'il peut dépasser `forks` : il ne fait que réduire le parallélisme."
  - affirmation: "`throttle` peut viser une seule tâche."
    reponse: vrai
    explication: "Le reste du play garde son parallélisme."
    phrase: "`throttle` agit sur une tâche ou un bloc."
---

## Définition

**`throttle`** limite le **nombre de machines qui exécutent en même temps** une tâche ou un bloc. Il protège une ressource fragile, comme une API à quota.

## Analogie

Un portillon qui ne laisse passer que deux personnes à la fois, à un seul endroit du parcours.

## En pratique

```yaml
- hosts: web
  tasks:
    - name: Appeler une API à quota
      ansible.builtin.uri:
        url: https://api.example.com/register
      throttle: 2   # deux machines à la fois
```

## Pièges courants

- Croire qu'il peut dépasser `forks` : il ne fait que réduire le parallélisme.
- Le confondre avec `serial`, qui découpe tout le play en lots.

## À retenir

- `throttle` agit sur une tâche ou un bloc.
- `serial` agit sur le play entier.
