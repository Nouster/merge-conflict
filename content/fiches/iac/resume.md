---
mot: RESUME
titre: "vagrant resume"
niveau: 1
voir_aussi: [STARTED, MACOS, SCRIPT]
docs:
  - titre: Documentation de Vagrant – resume
    url: https://developer.hashicorp.com/vagrant/docs/cli/resume
defis:
  - affirmation: "`vagrant resume` redémarre la machine et applique le `Vagrantfile`."
    reponse: faux
    explication: "Il la réveille seulement ; c'est `reload` qui redémarre."
    phrase: "Le confondre avec `reload`, qui redémarre et relit la configuration."
  - affirmation: "`vagrant resume` réveille une machine mise en pause par `suspend`."
    reponse: vrai
    explication: "La machine repart dans l'état enregistré."
    phrase: "Il suit un `suspend`."
---

## Définition

**`vagrant resume`** **réveille** une machine virtuelle suspendue, dans l'état où elle avait été figée.

## Analogie

Rouvrir un ordinateur portable en veille : tout est resté en place.

## En pratique

```bash
vagrant suspend   # fige la machine
vagrant resume    # la réveille
```

## Pièges courants

- Le confondre avec `reload`, qui redémarre et relit la configuration.
- Croire qu'il relance le provisionnement.

## À retenir

- Réveiller, pas redémarrer.
- Il suit un `suspend`.
