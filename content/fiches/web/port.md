---
mot: PORT
titre: Port
niveau: 1
voir_aussi: [URL, DNS, HTTP]
docs:
  - titre: MDN – Port (glossaire)
    url: https://developer.mozilla.org/fr/docs/Glossary/Port
defis:
  - affirmation: "Le port désigne la machine sur le réseau."
    reponse: faux
    explication: "C'est l'adresse IP qui désigne la machine ; le port désigne le service."
    phrase: "IP = la machine, port = le service."
  - affirmation: "« Address already in use » signifie qu'un autre programme occupe déjà le port."
    reponse: vrai
    explication: "Un seul programme peut écouter sur un port donné."
    phrase: "« Address already in use » : un autre programme occupe déjà ce port."
---

## Définition

Un **port** est un numéro de 0 à 65535 qui désigne **un service** sur une machine : l'adresse IP trouve la machine, le port trouve le programme. Par défaut, HTTP écoute sur 80 et HTTPS sur 443.

## Analogie

L'adresse IP est l'immeuble, le port est le numéro de l'appartement.

## En pratique

```bash
# L'application écoute sur le port 8080 de ta machine
curl http://localhost:8080/livres
# Sans port dans l'URL, https:// utilise 443
curl https://api.exemple.fr/livres
```

## Pièges courants

- « Address already in use » : un autre programme occupe déjà ce port.
- Oublier le port en développement : `http://localhost` seul vise le port 80.

## À retenir

- IP = la machine, port = le service.
- 80 pour HTTP, 443 pour HTTPS.
