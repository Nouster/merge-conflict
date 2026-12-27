---
mot: DHCP
titre: "DHCP"
niveau: 1
voir_aussi: [VAGRANT, INVENTAIRE]
docs:
  - titre: "Documentation de Vagrant – Réseaux privés"
    url: https://developer.hashicorp.com/vagrant/docs/networking/private_network
defis:
  - affirmation: "Une adresse reçue par DHCP est garantie identique pour toujours."
    reponse: faux
    explication: "Elle est prêtée pour une durée et peut changer."
    phrase: "Écrire en dur une adresse reçue par DHCP : elle peut changer."
  - affirmation: "DHCP attribue une adresse IP automatiquement."
    reponse: vrai
    explication: "La machine la demande au réseau à son arrivée."
    phrase: "DHCP distribue les adresses IP automatiquement."
---

## Définition

Le **DHCP** est le protocole qui **attribue automatiquement une adresse IP** à une machine qui rejoint un réseau.

## Analogie

Le numéro donné au vestiaire : on le garde un moment, pas à vie.

## En pratique

```text
Vagrant.configure("2") do |config|
  config.vm.box = "hashicorp/bionic64"
  config.vm.network "private_network", type: "dhcp"
end
```

## Pièges courants

- Écrire en dur une adresse reçue par DHCP : elle peut changer.
- Oublier de relever l'adresse obtenue avant de s'y connecter.

## À retenir

- DHCP distribue les adresses IP automatiquement.
- Pour une adresse stable, on la fixe.
