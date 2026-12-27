---
mot: COOKIES
titre: "Cookies"
niveau: 3
voir_aussi: [REFUSED]
docs:
  - titre: "MDN – Utiliser les cookies HTTP"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies
defis:
  - affirmation: "Un cookie est renvoyé au serveur à chaque requête vers le même site."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Un cookie est renvoyé au serveur à chaque requête vers le même site."
    phrase: "Un cookie est renvoyé au serveur à chaque requête vers le même site."
  - affirmation: "Un cookie reste toujours sur le serveur et n'est jamais envoyé par le navigateur."
    reponse: faux
    explication: "Le navigateur le stocke puis le renvoie à chaque requête vers le même site."
    phrase: "Stocker un mot de passe dans un cookie : toute donnée de cookie circule à chaque requête et reste sur le poste."
---

## Définition

Un **cookie** est une petite donnée que le serveur envoie dans un en-tête `Set-Cookie` ; le navigateur la renvoie ensuite dans l'en-tête `Cookie` à chaque requête vers le même site. Les attributs `HttpOnly`, `Secure` et `SameSite` en limitent l'accès et l'envoi.

## Analogie

Un ticket d'accès remis à l'entrée d'un musée : on le montre à chaque salle.

## En pratique

```http
HTTP/1.1 200 OK
Set-Cookie: sid=abc123; HttpOnly; Secure; SameSite=Lax
Content-Type: text/html
```

## Pièges courants

- Stocker un mot de passe dans un cookie : toute donnée de cookie circule à chaque requête et reste sur le poste.
- Croire qu'un cookie `HttpOnly` est inaccessible partout : il reste envoyé au serveur, seul le JavaScript de la page ne le lit pas.

## À retenir

- Un cookie est renvoyé au serveur à chaque requête vers le même site.
- L'attribut `HttpOnly` empêche le JavaScript de la page de lire le cookie.
