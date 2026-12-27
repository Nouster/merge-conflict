---
mot: OMIT
titre: Variable omit
niveau: 3
voir_aussi: [PROMPT, FIND]
docs:
  - titre: "Documentation d'Ansible – Variables facultatives"
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_filters.html
defis:
  - affirmation: "`default(omit)` envoie une chaîne vide au module."
    reponse: faux
    explication: "Le paramètre n'est pas envoyé du tout."
    phrase: "`omit` retire le paramètre."
  - affirmation: "`omit` s'utilise souvent avec le filtre `default`."
    reponse: vrai
    explication: "La valeur est passée si elle existe, sinon le paramètre disparaît."
    phrase: "`default(omit)` rend un paramètre facultatif."
---

## Définition

**omit** est une variable spéciale d'Ansible : quand un paramètre la reçoit, **le module fait comme s'il n'était pas écrit**.

## Analogie

Une case laissée blanche sur un formulaire, plutôt que d'y écrire « rien ».

## En pratique

```yaml
- ansible.builtin.file:
    path: "{{ item.path }}"
    state: touch
    mode: "{{ item.mode | default(omit) }}"   # facultatif
  loop: "{{ fichiers }}"
```

## Pièges courants

- La remplacer par `""`.
- La mettre entre guillemets simples comme un texte.

## À retenir

- `omit` retire le paramètre.
- `default(omit)` rend un paramètre facultatif.
