---
mot: CURL
titre: curl
niveau: 3
voir_aussi: [ACCEPT, LATENCE, MIME]
docs:
  - titre: curl – Documentation officielle
    url: https://curl.se/docs/manpage.html
defis:
  - affirmation: "Par défaut, curl suit les redirections."
    reponse: faux
    explication: "Sans -L, il s'arrête à la réponse 3xx."
    phrase: "Oublier de suivre les redirections : sans `-L`, curl s'arrête au 301."
  - affirmation: "Avec -d sans en-tête, curl n'envoie pas Content-Type: application/json."
    reponse: vrai
    explication: "Il envoie application/x-www-form-urlencoded."
    phrase: "Oublier `-H \"Content-Type: application/json\"` avec `-d` : curl envoie `application/x-www-form-urlencoded`."
---

## Définition

**curl** est un outil en ligne de commande qui **envoie des requêtes** (HTTP et bien d'autres protocoles) et affiche la réponse brute. C'est le moyen le plus direct de tester une API sans navigateur, et la plupart des documentations d'API donnent leurs exemples avec.

## Analogie

Le tournevis de la boîte à outils : simple, toujours là, on s'en sert pour tout vérifier.

## En pratique

```bash
# -i : afficher aussi la ligne de statut et les en-têtes
curl -i https://api.exemple.fr/livres/42

# Envoyer du JSON en POST
curl -X POST https://api.exemple.fr/livres \
  -H "Content-Type: application/json" \
  -d '{"titre": "Notre-Dame de Paris"}'
```

## Pièges courants

- Oublier `-H "Content-Type: application/json"` avec `-d` : curl envoie `application/x-www-form-urlencoded`.
- Oublier de suivre les redirections : sans `-L`, curl s'arrête au 301.

## À retenir

- `-i` : voir les en-têtes ; `-X` : la méthode ; `-H` : un en-tête ; `-d` : le corps.
- `-L` pour suivre les redirections.
