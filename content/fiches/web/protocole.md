---
mot: PROTOCOLE
titre: Protocole d'une URL
niveau: 1
voir_aussi: [URL, HTTP, PORT]
docs:
  - titre: MDN – Qu'est-ce qu'une URL ?
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
defis:
  - affirmation: "`https` et `http` mènent toujours au même port."
    reponse: faux
    explication: "443 pour l'un, 80 pour l'autre."
    phrase: "`https` vise le port 443 par défaut, `http` le port 80."
  - affirmation: "Le protocole est la partie avant `://`."
    reponse: vrai
    explication: "Il dit comment parler au serveur."
    phrase: "Le protocole est la partie avant `://`."
---

## Définition

Le **protocole** (ou schéma) est le début d'une URL, avant `://` : `https`, `http`, `ftp`, `mailto`… Il dit **comment** le navigateur doit parler au serveur.

## Analogie

Choisir entre le courrier et le téléphone avant de contacter quelqu'un.

## En pratique

```bash
curl -I https://exemple.fr    # protocole https, port 443 par défaut
curl -I http://exemple.fr     # protocole http, port 80 par défaut
```

## Pièges courants

- Écrire `http://` pour un site qui exige `https://`.
- Oublier le protocole dans un lien : le navigateur le prend pour un chemin.

## À retenir

- Le protocole est la partie avant `://`.
- `https` vise le port 443 par défaut, `http` le port 80.
