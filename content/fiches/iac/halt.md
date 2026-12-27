---
mot: HALT
titre: vagrant halt
niveau: 1
voir_aussi: [IMAGE, INSTANCE, DESTROY]
docs:
  - titre: Documentation de Vagrant – vagrant halt
    url: https://developer.hashicorp.com/vagrant/docs/cli/halt
defis:
  - affirmation: "`vagrant halt` supprime la machine virtuelle et son disque."
    reponse: faux
    explication: "Elle est seulement éteinte ; `destroy` la supprime."
    phrase: "Confondre `halt` et `destroy` : le premier éteint, le second supprime."
  - affirmation: "Après `vagrant halt`, `vagrant up` redémarre la même machine."
    reponse: vrai
    explication: "Son disque est conservé."
    phrase: "`halt` éteint et conserve le disque."
---

## Définition

**`vagrant halt`** **éteint** la machine virtuelle, proprement si possible. Le disque est conservé : `vagrant up` la rallume.

## Analogie

Éteindre son ordinateur le soir : on ne le jette pas, on le rallumera demain.

## En pratique

```bash
vagrant halt   # éteint, garde le disque
vagrant up     # redémarre la même machine
```

## Pièges courants

- Confondre `halt` et `destroy` : le premier éteint, le second supprime.
- Le confondre avec `suspend`, qui fige la mémoire pour reprendre où l'on en était.

## À retenir

- `halt` éteint et conserve le disque.
- `vagrant up` rallume la machine.
