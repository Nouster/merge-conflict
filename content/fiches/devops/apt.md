---
mot: APT
titre: "APT"
niveau: 1
voir_aussi: [FETCH, MINIFY, PACKAGE]
docs:
  - titre: "wiki.debian.org – APT"
    url: https://wiki.debian.org/Apt
defis:
  - affirmation: "On rafraîchit la liste des paquets avant d'installer."
    reponse: vrai
    explication: "Il récupère aussi leurs dépendances."
    phrase: "Gestionnaire de paquets de Debian."
  - affirmation: "`apt-get update` installe les nouvelles versions des logiciels."
    reponse: faux
    explication: "Sans `-y`, un script reste bloqué sur la question de confirmation."
    phrase: "Mettre à jour la liste n'installe rien : l'installation est une autre commande."
---

## Définition

**APT** installe et met à jour les paquets sur Debian et Ubuntu. Il récupère aussi leurs dépendances.

## Analogie

Une boutique d'applications en ligne de commande.

## En pratique

```bash
sudo apt-get update          # rafraîchit la liste
sudo apt-get install -y curl
```

## Pièges courants

- Mettre à jour la liste n'installe rien : l'installation est une autre commande.
- Sans `-y`, un script reste bloqué sur la question de confirmation.

## À retenir

- Gestionnaire de paquets de Debian.
- `update` puis `install`.
