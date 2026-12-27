---
mot: HOST
titre: En-tête Host
niveau: 1
voir_aussi: [SERVER, HEADER, REQUEST]
docs:
  - titre: MDN – En-tête Host
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Host
defis:
  - affirmation: "L'en-tête Host est obligatoire en HTTP/1.1."
    reponse: vrai
    explication: "Sans Host, le serveur ne sait pas quel site servir sur une adresse partagée."
    phrase: "Oublier que Host est obligatoire en HTTP/1.1 : sans lui, le serveur ne sait pas quel site servir."
  - affirmation: "L'en-tête Host remplace l'adresse IP de la machine."
    reponse: faux
    explication: "Host donne le nom de domaine visé ; l'adresse IP désigne la machine."
    phrase: "Confondre Host et adresse IP : Host donne le nom, l'IP donne la machine."
---

## Définition

L'en-tête **Host** indique le nom de domaine visé par la requête. Il permet à un même serveur IP de servir plusieurs sites, appelé hébergement virtuel.

## Analogie

Le nom sur la boîte aux lettres d'un immeuble : même adresse, mais un appartement différent.

## En pratique

```http
GET / HTTP/1.1
Host: blog.exemple.fr
```

## Pièges courants

- Confondre Host et adresse IP : Host donne le nom, l'IP donne la machine.
- Oublier que Host est obligatoire en HTTP/1.1 : sans lui, le serveur ne sait pas quel site servir.

## À retenir

- Host = nom de domaine visé.
- Un même serveur IP peut héberger plusieurs sites.
