---
mot: AUTHORITY
titre: AUTHORITY
niveau: 1
voir_aussi: [SCHEME, USER]
docs:
  - titre: "MDN – URL : host"
    url: https://developer.mozilla.org/en-US/docs/Web/API/URL/host
defis:
  - affirmation: "L'autorité va de « // » jusqu'au premier « / »."
    reponse: vrai
    explication: "L'autorité s'arrête avant le premier slash, le chemin vient après."
    phrase: "L'autorité va de « // » jusqu'au premier « / »."
  - affirmation: "Le chemin d'une URL fait partie de son autorité."
    reponse: faux
    explication: "L'autorité s'arrête avant le premier « / » ; le chemin vient après."
    phrase: "Confondre l'autorité avec le chemin : `/profil` n'en fait pas partie."
---

## Définition

L'**autorité** (authority) d'une URL est le bloc après `//` : `utilisateur:mot_de_passe@hôte:port`. Pour une URL web, l'hôte est indispensable ; le reste est optionnel.

## Analogie

L'en-tête d'une lettre : qui écrit, à quelle adresse, sur quelle boîte.

## En pratique

```text
https://alice@exemple.fr:8443/profil
        ^^^^^^^^^^^^^^^^^^^^^  autorité
```

## Pièges courants

- Confondre l'autorité avec le chemin : `/profil` n'en fait pas partie.
- Oublier que le port est optionnel : sans lui, HTTPS utilise le port 443 par défaut.

## À retenir

- L'autorité va de « // » jusqu'au premier « / ».
- Elle contient l'hôte, et optionnellement l'utilisateur et le port.
