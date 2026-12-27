---
mot: DEB
titre: "Paquet deb"
niveau: 1
voir_aussi: [APT]
docs:
  - titre: "Manuel Debian – deb(5)"
    url: https://manpages.debian.org/stable/dpkg-dev/deb.5.en.html
defis:
  - affirmation: "`dpkg -i` télécharge lui-même les dépendances manquantes."
    reponse: faux
    explication: "`dpkg` ne résout pas les dépendances, contrairement à `apt`."
    phrase: "Croire que `dpkg -i` installe les dépendances : c'est `apt` qui les résout."
  - affirmation: "Ubuntu utilise des paquets `.deb`."
    reponse: vrai
    explication: "Ubuntu est dérivée de Debian et en reprend le format."
    phrase: "Debian et Ubuntu partagent le format `.deb`."
---

## Définition

Un fichier **`.deb`** est un **paquet Debian** : une archive avec les fichiers d'un logiciel et ses informations, dont ses dépendances.

## Analogie

Un meuble en kit : les pièces, plus la liste de ce qu'il faut avoir à côté.

## En pratique

```bash
sudo apt install ./outil.deb  # installe aussi les dépendances
```

## Pièges courants

- Croire que `dpkg -i` installe les dépendances : c'est `apt` qui les résout.
- Installer un `.deb` sur Red Hat, qui utilise le format `.rpm`.

## À retenir

- Debian et Ubuntu partagent le format `.deb`.
- `apt` s'occupe des dépendances.
