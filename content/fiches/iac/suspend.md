---
mot: SUSPEND
titre: vagrant suspend
niveau: 2
voir_aussi: [VAGRANT, RESUME, HALT]
docs:
  - titre: "Documentation de Vagrant – suspend"
    url: https://developer.hashicorp.com/vagrant/docs/cli/suspend
defis:
  - affirmation: "`vagrant suspend` éteint proprement la machine comme `halt`."
    reponse: faux
    explication: "Elle fige l'état, mémoire comprise, sans arrêter le système."
    phrase: "Confondre `suspend` et `halt` : l'un met en veille, l'autre éteint."
  - affirmation: "Après `vagrant suspend`, `vagrant resume` reprend là où on s'était arrêté."
    reponse: vrai
    explication: "La mémoire a été sauvegardée sur disque."
    phrase: "`suspend` puis `resume` : on reprend où on en était."
---

## Définition

**`vagrant suspend`** met la machine virtuelle **en veille** en enregistrant son état sur le disque. Le redémarrage est bien plus rapide qu'après un arrêt.

## Analogie

Mettre un film en pause au lieu d'éteindre le lecteur.

## En pratique

```bash
vagrant up
vagrant suspend   # mise en veille
vagrant resume    # reprise
vagrant halt      # extinction complète
```

## Pièges courants

- Confondre `suspend` et `halt` : l'un met en veille, l'autre éteint.
- Attendre un gain d'espace disque : la mémoire sauvegardée en occupe.

## À retenir

- `suspend` puis `resume` : on reprend où on en était.
- `halt` éteint, `destroy` supprime.
