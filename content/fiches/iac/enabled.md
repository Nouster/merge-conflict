---
mot: ENABLED
titre: "enabled: true"
niveau: 1
voir_aussi: [STARTED, SYSTEMD, MODULE]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.systemd_service
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/systemd_service_module.html
defis:
  - affirmation: "`enabled: true` démarre le service tout de suite."
    reponse: faux
    explication: "Seulement au prochain démarrage."
    phrase: "Ne mettre que `enabled` et s'étonner que le service soit arrêté."
  - affirmation: "On combine souvent `state: started` et `enabled: true`."
    reponse: vrai
    explication: "Maintenant et après un redémarrage."
    phrase: "On combine souvent `started` et `enabled`."
---

## Définition

`enabled: true` demande qu'un service **démarre tout seul** quand la machine redémarre. Il ne lance rien sur le moment : pour cela, il faut `state: started`.

## Analogie

Programmer la cafetière pour demain matin, ce qui ne fait pas de café maintenant.

## En pratique

```yaml
- name: nginx démarre avec la machine
  ansible.builtin.systemd_service:
    name: nginx
    enabled: true
```

## Pièges courants

- Ne mettre que `enabled` et s'étonner que le service soit arrêté.
- Oublier `enabled` : tout va bien jusqu'au premier redémarrage.

## À retenir

- `enabled` concerne le prochain démarrage, pas l'instant présent.
- On combine souvent `started` et `enabled`.
