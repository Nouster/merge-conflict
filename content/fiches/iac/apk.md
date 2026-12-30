---
mot: APK
titre: apk
niveau: 1
voir_aussi: [APT, PACKAGE]
docs:
  - titre: Wiki d'Alpine Linux – Alpine Package Keeper
    url: https://wiki.alpinelinux.org/wiki/Alpine_Package_Keeper
defis:
  - affirmation: "Sur Alpine, on installe les paquets avec apt."
    reponse: faux
    explication: "Alpine a son propre gestionnaire : apk."
    phrase: "Taper `apt install` sur Alpine : la commande est `apk add`."
  - affirmation: "`apk add --no-cache` évite de garder l'index des paquets dans une image."
    reponse: vrai
    explication: "L'index est téléchargé sans être enregistré."
    phrase: "`--no-cache` évite de stocker l'index dans l'image."
---

## Définition

**apk** est le **gestionnaire de paquets d'Alpine Linux**. Il installe, met à jour et retire les logiciels ; Alpine est très utilisée pour des images de conteneurs légères.

## Analogie

Le magasin d'un petit village : moins de choses autour, mais on y va droit au but.

## En pratique

```dockerfile
FROM alpine
# installe sans conserver l'index
RUN apk add --no-cache curl
```

## Pièges courants

- Taper `apt install` sur Alpine : la commande est `apk add`.
- Supposer qu'un paquet porte le même nom que sur Debian.

## À retenir

- `--no-cache` évite de stocker l'index dans l'image.
- `apk add` installe, `apk del` retire.
