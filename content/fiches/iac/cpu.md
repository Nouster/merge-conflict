---
mot: CPU
titre: CPU virtuel
niveau: 2
voir_aussi: [APPLY]
docs:
  - titre: Documentation de Vagrant – Configuration VirtualBox
    url: https://developer.hashicorp.com/vagrant/docs/providers/virtualbox/configuration
defis:
  - affirmation: "Des processeurs virtuels s'ajoutent à ceux de la machine hôte."
    reponse: faux
    explication: "Ils sont pris sur les siens et partagés."
    phrase: "Croire que plus de processeurs virtuels va toujours plus vite : l'hôte doit les partager."
  - affirmation: "Vagrant permet de choisir le nombre de processeurs d'une VM."
    reponse: vrai
    explication: "Via les réglages du fournisseur, comme `vb.cpus`."
    phrase: "Une VM emprunte ses processeurs à l'hôte."
---

## Définition

Le **CPU** est le processeur, celui qui exécute les calculs. Une machine virtuelle reçoit des **processeurs virtuels** pris sur ceux de l'hôte, pour qu'on dose sa puissance.

## Analogie

Des cuisiniers prêtés à un autre restaurant : ceux qui sont prêtés manquent parfois en cuisine.

## En pratique

```text
Vagrant.configure("2") do |config|
  config.vm.provider "virtualbox" do |vb|
    vb.cpus = 2   # deux processeurs virtuels
    vb.memory = 2048
  end
end
```

## Pièges courants

- Croire que plus de processeurs virtuels va toujours plus vite : l'hôte doit les partager.
- Confondre processeur et mémoire : ils se règlent séparément.

## À retenir

- Une VM emprunte ses processeurs à l'hôte.
- `cpus` dans le bloc du fournisseur.
