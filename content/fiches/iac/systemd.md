---
mot: SYSTEMD
titre: Module systemd
niveau: 1
voir_aussi: [STARTED, ENABLED, MODULE]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.systemd_service
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/systemd_service_module.html
defis:
  - affirmation: "systemd est un langage de script."
    reponse: faux
    explication: "C'est le gestionnaire de services de Linux."
    phrase: "systemd gère les services de Linux."
  - affirmation: "Ansible peut démarrer un service et l'activer au démarrage dans la même tâche."
    reponse: vrai
    explication: "`state` et `enabled` ensemble."
    phrase: "Une seule tâche peut démarrer un service et l'activer au démarrage."
---

## Définition

**systemd** est le gestionnaire de **services** de la plupart des Linux. Le module Ansible du même nom démarre, arrête, redémarre un service et choisit s'il se lance au démarrage de la machine.

## Analogie

Le régisseur d'un théâtre qui lance et arrête chaque spectacle à l'heure.

## En pratique

```yaml
- name: nginx tourne et démarre avec la machine
  ansible.builtin.systemd_service:
    name: nginx
    state: started
    enabled: true
```

## Pièges courants

- Oublier `daemon_reload: true` après avoir modifié un fichier d'unité.
- Redémarrer le service à chaque lancement au lieu d'utiliser un handler.

## À retenir

- systemd gère les services de Linux.
- Une seule tâche peut démarrer un service et l'activer au démarrage.
