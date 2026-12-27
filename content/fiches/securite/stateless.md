---
mot: STATELESS
titre: Sans état (stateless)
niveau: 2
voir_aussi: [JWT, REVOKE, HTTP]
docs:
  - titre: OWASP – REST Security
    url: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
defis:
  - affirmation: "Un serveur stateless peut oublier un jeton en supprimant sa session."
    reponse: faux
    explication: "Il n'a pas de session à supprimer."
    phrase: "La révocation demande un mécanisme en plus."
  - affirmation: "En stateless, chaque requête porte de quoi l'authentifier."
    reponse: vrai
    explication: "Le serveur ne garde rien entre deux appels."
    phrase: "Chaque requête est autosuffisante."
---

## Définition

Un service **stateless** ne garde **aucune mémoire de session** entre les requêtes : chacune apporte ses preuves. Il se réplique facilement, mais révoquer devient plus délicat.

## Analogie

Un contrôleur qui vérifie ton billet à chaque fois sans se souvenir de ton visage.

## En pratique

```http
GET /api/profil HTTP/1.1
Authorization: Bearer eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiI0MiJ9.c2ln
```

## Pièges courants

- Des jetons à longue durée de vie sans moyen de les annuler.
- Mettre des données sensibles dans le jeton.

## À retenir

- La révocation demande un mécanisme en plus.
- Chaque requête est autosuffisante.
- Rien en mémoire côté serveur.
- Jetons courts et renouvelables.
