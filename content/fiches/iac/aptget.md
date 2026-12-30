---
mot: APTGET
titre: apt-get
niveau: 2
voir_aussi: [APT, BAKE]
docs:
  - titre: Manuel Debian – apt-get
    url: https://manpages.debian.org/stable/apt/apt-get.8.en.html
defis:
  - affirmation: "`apt-get update` met à jour les logiciels installés."
    reponse: faux
    explication: "Il rafraîchit la liste ; `upgrade` met à jour."
    phrase: "Installer sans `update` : la liste des paquets peut être périmée."
  - affirmation: "`-y` évite la demande de confirmation."
    reponse: vrai
    explication: "Indispensable dans un script."
    phrase: "`update` avant `install`."
---

## Définition

**`apt-get`** est la commande Debian qui **installe et met à jour les paquets**. Son comportement stable la rend adaptée aux scripts.

## Analogie

Un formulaire de commande qui ne change jamais de présentation : facile à remplir automatiquement.

## En pratique

```bash
apt-get update                # rafraîchit la liste des paquets
apt-get install -y nginx
```

## Pièges courants

- Installer sans `update` : la liste des paquets peut être périmée.
- Oublier `-y` dans un script, qui attend alors une réponse.

## À retenir

- `update` avant `install`.
- Préférée à `apt` dans les scripts.
