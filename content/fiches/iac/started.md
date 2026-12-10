---
mot: STARTED
titre: "state: started"
niveau: 1
voir_aussi: [ENABLED, SYSTEMD, HANDLER]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.service
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/service_module.html
defis:
  - affirmation: "`state: started` redémarre le service à chaque lancement."
    reponse: faux
    explication: "C'est `restarted`."
    phrase: "Croire qu'il prend en compte une nouvelle configuration : un service qui tourne n'est pas relancé."
  - affirmation: "Un service déjà démarré n'est pas touché."
    reponse: vrai
    explication: "Rien à faire, rien ne change."
    phrase: "Un service déjà démarré n'est pas touché."
---

## Définition

`state: started` demande qu'un **service tourne maintenant**. S'il tourne déjà, Ansible ne fait rien. Pour le relancer, on utilise `restarted`, de préférence depuis un handler.

## Analogie

Vérifier que la lumière est allumée, sans appuyer à nouveau sur l'interrupteur.

## En pratique

```yaml
- name: nginx tourne
  ansible.builtin.service:
    name: nginx
    state: started
```

## Pièges courants

- Croire qu'il prend en compte une nouvelle configuration : un service qui tourne n'est pas relancé.
- Le confondre avec `enabled`, qui parle du prochain démarrage de la machine.

## À retenir

- `started` : le service tourne maintenant.
- Un service déjà démarré n'est pas touché.
