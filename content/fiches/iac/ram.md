---
mot: RAM
titre: RAM (mémoire vive)
niveau: 1
voir_aussi: [CLOUD, LINUX]
docs:
  - titre: Documentation de Vagrant – Réglages VirtualBox
    url: https://developer.hashicorp.com/vagrant/docs/providers/virtualbox/configuration
defis:
  - affirmation: "La RAM garde son contenu quand la machine est éteinte."
    reponse: faux
    explication: "C'est une mémoire volatile : elle se vide à l'extinction."
    phrase: "Compter sur la mémoire vive pour conserver des données."
  - affirmation: "On peut fixer la RAM d'une machine virtuelle dans un Vagrantfile."
    reponse: vrai
    explication: "Avec VirtualBox, c'est le réglage memory, en mégaoctets."
    phrase: "La mémoire d'une machine se décrit dans le code."
---

## Définition

La **RAM** est la **mémoire vive** d'une machine : rapide, mais **effacée à l'extinction**. Dans un Vagrantfile, on choisit sa taille.

## Analogie

La surface d'un bureau : plus elle est grande, plus on étale de dossiers.

## En pratique

```text
config.vm.provider "virtualbox" do |vb|
  vb.memory = 2048   # en Mo
  vb.cpus = 2
end
```

## Pièges courants

- Compter sur la mémoire vive pour conserver des données.
- Confondre mémoire vive et espace disque.

## À retenir

- La mémoire d'une machine se décrit dans le code.
- Sa taille se règle dans le code.
