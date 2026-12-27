---
mot: SERVICE
titre: "Module service"
niveau: 1
voir_aussi: [SYSTEMD, HANDLER, APACHE]
docs:
  - titre: "Documentation d'Ansible – Module service"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/service_module.html
defis:
  - affirmation: "`state: started` relance le service à chaque exécution."
    reponse: faux
    explication: "Il ne le démarre que s'il est arrêté ; c'est `restarted` qui relance."
    phrase: "Mettre `state: restarted` dans une tâche ordinaire : le service redémarre à chaque passage."
  - affirmation: "`enabled: true` fait démarrer le service au démarrage de la machine."
    reponse: vrai
    explication: "`state` règle le présent, `enabled` le prochain démarrage."
    phrase: "`state` pour maintenant, `enabled` pour le démarrage."
---

## Définition

Le module **`service`** **démarre, arrête ou relance un service** sur la machine gérée. Il règle aussi son lancement au démarrage.

## Analogie

L'interrupteur d'une machine, avec en plus le réglage « s'allumer au retour du courant ».

## En pratique

```yaml
- name: Démarrer nginx
  ansible.builtin.service:
    name: nginx
    state: started
    enabled: true
```

## Pièges courants

- Mettre `state: restarted` dans une tâche ordinaire : le service redémarre à chaque passage.
- Croire que `started` suffit après un redémarrage : il faut aussi `enabled`.

## À retenir

- `state` pour maintenant, `enabled` pour le démarrage.
- Un redémarrage après changement va dans un handler.
