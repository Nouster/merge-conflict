---
mot: STOPPED
titre: Stopped
niveau: 2
voir_aussi: [STARTED, ABSENT, ENABLED, SYSTEMD]
docs:
  - titre: Documentation d'Ansible – Module service
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/service_module.html
defis:
  - affirmation: "`state: stopped` désinstalle le service."
    reponse: faux
    explication: "Il l'arrête seulement ; le paquet reste."
    phrase: "Confondre `stopped` et `absent` : arrêter n'est pas désinstaller."
  - affirmation: "Si le service est déjà arrêté, la tâche ne change rien."
    reponse: vrai
    explication: "Le module est idempotent."
    phrase: "On décrit l'état voulu."
---

## Définition

**`stopped`** est la valeur de `state` qui demande qu'**un service ne tourne pas**. Ansible ne l'arrête que s'il est en marche.

## Analogie

Une machine à café éteinte : elle est toujours sur la table.

## En pratique

```yaml
- ansible.builtin.service:
    name: nginx
    state: stopped # arrêté, pas désinstallé
    enabled: false
```

## Pièges courants

- Confondre `stopped` et `absent` : arrêter n'est pas désinstaller.
- Oublier `enabled: false` : le service revient au redémarrage.

## À retenir

- On décrit l'état voulu.
- Arrêté mais toujours installé.
