---
mot: PORT
titre: "Port"
niveau: 1
voir_aussi: [PROXY, STATIC, DEV]
docs:
  - titre: "Docker Docs – Port"
    url: https://docs.docker.com/engine/network/port-publishing/
defis:
  - affirmation: "Avec `-p 8080:80`, 8080 est le port de l'hôte."
    reponse: vrai
    explication: "Le web utilise 80 et 443."
    phrase: "Numéro de service."
  - affirmation: "Deux services peuvent écouter le même port sur la même adresse."
    reponse: faux
    explication: "Deux services ne peuvent écouter le même port."
    phrase: "Le premier numéro de `-p` est celui de l'hôte, pas du conteneur."
---

## Définition

Un **port** est un numéro qui distingue les services d'une machine. Le web utilise 80 et 443.

## Analogie

Le numéro d'appartement dans l'immeuble.

## En pratique

```bash
docker run -p 8080:80 nginx   # hôte:conteneur
```

## Pièges courants

- Le premier numéro de `-p` est celui de l'hôte, pas du conteneur.
- Deux services ne peuvent écouter le même port.

## À retenir

- Numéro de service.
- 80 en HTTP, 443 en HTTPS.
