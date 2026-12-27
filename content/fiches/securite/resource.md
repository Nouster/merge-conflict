---
mot: RESOURCE
titre: Ressource protégée
niveau: 2
voir_aussi: [SUBJECT, IDOR, ACL]
docs:
  - titre: OWASP – Insecure Direct Object Reference Prevention
    url: https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Protéger la route suffit à protéger chaque objet."
    reponse: faux
    explication: "Il faut vérifier le droit sur l'objet demandé."
    phrase: "Le contrôle porte sur chaque ressource."
  - affirmation: "Un identifiant difficile à deviner ne remplace pas le contrôle d'accès."
    reponse: vrai
    explication: "Il peut fuiter."
    phrase: "On vérifie toujours le droit."
---

## Définition

Une **ressource** est **ce que l'on protège** : fichier, enregistrement, route, service. Chaque accès doit vérifier que le demandeur a le droit sur **cette** ressource précise.

## Analogie

Dans un hôtel, avoir accès à l'étage ne donne pas accès à toutes les chambres.

## En pratique

```http
GET /api/factures/1007 HTTP/1.1
Authorization: Bearer <jeton-du-client-42>

HTTP/1.1 404 Not Found
```

## Pièges courants

- Vérifier le rôle mais pas le propriétaire de l'objet.

## À retenir

- Le contrôle porte sur chaque ressource.
- On vérifie toujours le droit.
- Contrôle par objet, côté serveur.
- Sinon : faille IDOR.
