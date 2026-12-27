---
mot: LISTEN
titre: listen (handlers)
niveau: 3
voir_aussi: [HANDLER, NOTIFY, TACHE, PLAYBOOK]
docs:
  - titre: Documentation Ansible – Handlers
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_handlers.html
defis:
  - affirmation: "Un sujet `listen` ne peut réveiller qu'un seul handler."
    reponse: faux
    explication: "Plusieurs handlers peuvent écouter le même sujet."
    phrase: "Croire qu'un sujet ne vise qu'un handler : tous ceux qui l'écoutent tournent."
  - affirmation: "`notify` peut cibler le texte d'un `listen`."
    reponse: vrai
    explication: "Le handler s'abonne à ce sujet."
    phrase: "`listen` abonne, `notify` publie."
---

## Définition

**`listen`** abonne un handler à un **sujet** : un `notify` sur ce sujet lance **tous** les handlers abonnés, quel que soit leur nom.

## Analogie

Une liste de diffusion : un message, tous les abonnés le reçoivent.

## En pratique

```yaml
handlers:
  - name: Relancer nginx
    ansible.builtin.service:
      name: nginx
      state: restarted
    listen: "relancer le web"  # sujet
```

## Pièges courants

- Croire qu'un sujet ne vise qu'un handler : tous ceux qui l'écoutent tournent.
- Attendre l'ordre des `notify` : les handlers suivent leur ordre de définition.

## À retenir

- `listen` abonne, `notify` publie.
- Découple la tâche des noms de handlers.
