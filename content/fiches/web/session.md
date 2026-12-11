---
mot: SESSION
titre: Session
niveau: 2
voir_aussi: [COOKIE, STATELESS]
docs:
  - titre: MDN – Cookies HTTP (gestion de session)
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Cookies
defis:
  - affirmation: "Avec plusieurs serveurs, une session gardée en mémoire suit l'utilisateur sans rien faire."
    reponse: faux
    explication: "Elle n'existe que sur le serveur qui l'a créée : il faut la partager."
    phrase: "Garder les sessions en mémoire avec plusieurs serveurs : l'utilisateur est déconnecté quand il change de serveur."
  - affirmation: "Avec une session, le client ne garde que l'identifiant."
    reponse: vrai
    explication: "Les données restent côté serveur."
    phrase: "Les données côté serveur, l'identifiant côté client."
---

## Définition

Une **session** garde côté **serveur** les données d'un utilisateur pendant sa visite : qui il est, son panier. Le client ne reçoit qu'un **identifiant** de session, en général dans un cookie, qu'il renvoie à chaque appel.

## Analogie

Le vestiaire : ton manteau reste derrière le comptoir, tu ne gardes que le ticket.

## En pratique

```http
POST /connexion HTTP/1.1
Host: www.exemple.fr
Content-Type: application/json

{"email": "ada@exemple.fr", "motDePasse": "••••••••"}

HTTP/1.1 204 No Content
Set-Cookie: JSESSIONID=8F2A41; HttpOnly; Secure
```

## Pièges courants

- Garder les sessions en mémoire avec plusieurs serveurs : l'utilisateur est déconnecté quand il change de serveur.
- Ne jamais faire expirer une session : un identifiant volé reste valable indéfiniment.

## À retenir

- Les données côté serveur, l'identifiant côté client.
- Une durée de vie limitée.
- L'opposé du « sans état » de REST.
