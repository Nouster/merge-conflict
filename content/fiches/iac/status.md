---
mot: STATUS
titre: "vagrant status"
niveau: 3
voir_aussi: [ENDPOINT]
docs:
  - titre: "Vagrant – Commande status"
    url: https://developer.hashicorp.com/vagrant/docs/cli/status
defis:
  - affirmation: "`vagrant status` démarre la machine si elle est éteinte."
    reponse: faux
    explication: "Il ne fait qu'afficher l'état ; c'est `vagrant up` qui démarre."
    phrase: "Croire que status démarre la machine : il ne fait que lire son état."
  - affirmation: "`vagrant status` indique si la machine du projet tourne."
    reponse: vrai
    explication: "Il affiche l'état de chaque machine du Vagrantfile."
    phrase: "Pour savoir si la machine tourne : vagrant status."
---

## Définition

**`vagrant status`** affiche l'**état des machines** du projet courant : en marche, éteinte ou pas encore créée. Il ne change rien.

## Analogie

Le voyant d'un appareil : on le regarde sans rien allumer.

## En pratique

```bash
vagrant up
vagrant status  # état des machines de ce projet
```

## Pièges courants

- Croire que status démarre la machine : il ne fait que lire son état.
- Chercher ici les machines des autres projets : il faut `vagrant global-status`.

## À retenir

- Pour savoir si la machine tourne : vagrant status.
- Il lit l'état, il ne modifie rien.
