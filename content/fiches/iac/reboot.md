---
mot: REBOOT
titre: "Le module reboot"
niveau: 1
voir_aussi: [HANDLER, BECOME, PING]
docs:
  - titre: "Ansible – Module reboot"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/reboot_module.html
defis:
  - affirmation: "Le module `reboot` rend la main dès que l'arrêt est demandé."
    reponse: faux
    explication: "Il attend que la machine soit de nouveau joignable."
    phrase: "Croire qu'il n'attend pas : le module patiente jusqu'au retour de la machine."
  - affirmation: "`reboot` attend le retour de la machine avant la tâche suivante."
    reponse: vrai
    explication: "La suite du playbook s'exécute sur une machine redémarrée."
    phrase: "Il redémarre et attend."
---

## Définition

Le module **reboot** **redémarre la machine** gérée et **attend son retour**. Le playbook peut ensuite continuer.

## Analogie

Éteindre et rallumer sa box, puis attendre le retour du voyant avant de continuer.

## En pratique

```yaml
- ansible.builtin.reboot:
    reboot_timeout: 600 # secondes d'attente maximum
  become: true
```

## Pièges courants

- Croire qu'il n'attend pas : le module patiente jusqu'au retour de la machine.
- Redémarrer à chaque exécution, même sans changement.

## À retenir

- Il redémarre et attend.
- À déclencher seulement si besoin.
