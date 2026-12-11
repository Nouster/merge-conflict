---
mot: RESCUE
titre: Rescue
niveau: 3
voir_aussi: [TACHE, WHEN, HANDLER]
docs:
  - titre: Documentation d'Ansible – Les blocs
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_blocks.html
defis:
  - affirmation: "`rescue` se déclenche aussi quand l'hôte est injoignable."
    reponse: faux
    explication: "Un hôte `unreachable` ne passe pas par `rescue`."
    phrase: "Croire que `rescue` rattrape tout : une machine injoignable (`unreachable`) n'y passe pas."
  - affirmation: "`always` s'exécute que le bloc ait réussi ou échoué."
    reponse: vrai
    explication: "Comme un `finally`."
    phrase: "`always` s'exécute dans tous les cas."
---

## Définition

Un **`block`** regroupe des tâches ; si l'une échoue, la section **`rescue`** prend le relais pour réparer ou revenir en arrière, et **`always`** s'exécute dans tous les cas. C'est le `try` / `catch` / `finally` d'Ansible.

## Analogie

Un filet sous le trapéziste : si quelque chose rate, on rattrape, et dans tous les cas on range le matériel.

## En pratique

```yaml
- name: Déployer avec reprise
  block:
    - name: Mettre à jour l'application
      ansible.builtin.command: /opt/app/migrer.sh
  rescue:
    - name: Revenir à la version précédente
      ansible.builtin.command: /opt/app/revenir.sh
  always:
    - name: Journaliser la fin
      ansible.builtin.debug:
        msg: terminé
```

## Pièges courants

- Croire que `rescue` rattrape tout : une machine injoignable (`unreachable`) n'y passe pas.
- Oublier que le play est ensuite considéré réussi : l'échec n'apparaît plus que dans `rescued=1` du bilan.

## À retenir

- `block` / `rescue` / `always` : comme `try` / `catch` / `finally`.
- `always` s'exécute dans tous les cas.
- Le bilan compte `rescued`.
