---
mot: LSOF
titre: "LSOF : fichiers ouverts et ports"
niveau: 3
voir_aussi: [UDP, SOCKETIO]
docs:
  - titre: "GitHub – lsof (officiel)"
    url: https://github.com/lsof-org/lsof
defis:
  - affirmation: "Sous Linux, une socket réseau apparaît comme un fichier ouvert dans lsof."
    reponse: vrai
    explication: "Linux traite les sockets comme des fichiers, que lsof liste."
    phrase: "Sous Linux, une socket réseau est listée comme un fichier ouvert."
  - affirmation: "lsof ne peut jamais montrer les processus d'un autre utilisateur."
    reponse: faux
    explication: "Avec `sudo`, lsof voit les processus d'autres utilisateurs."
    phrase: "Lancer `lsof` sans `sudo` : les processus d'autres utilisateurs restent invisibles."
---

## Définition

**lsof** (list open files) liste les fichiers ouverts par les processus ; sous Linux, les sockets réseau en font partie. Avec `-i`, elle montre quel processus écoute sur un port.

## Analogie

Le registre de l'accueil qui note qui occupe quelle salle, et depuis quand.

## En pratique

```bash
# affiche le PID qui écoute sur le port 3000
lsof -i :3000 -sTCP:LISTEN
```

## Pièges courants

- Lancer `lsof` sans `sudo` : les processus d'autres utilisateurs restent invisibles.
- Tuer le PID trouvé sans vérifier : c'est peut-être un service qui doit rester actif.

## À retenir

- `lsof -i :PORT` montre quel processus tient le port.
- Sous Linux, une socket réseau est listée comme un fichier ouvert.
