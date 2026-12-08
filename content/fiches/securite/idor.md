---
mot: IDOR
titre: IDOR
niveau: 2
voir_aussi: [AUTORISATION, SSRF, TRAVERSAL]
docs:
  - titre: OWASP – Insecure Direct Object Reference Prevention
    url: https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Des identifiants aléatoires (UUID) suffisent à empêcher l'IDOR."
    reponse: faux
    explication: "Ils le rendent plus difficile, mais seule la vérification des droits l'empêche."
    phrase: "Compter sur des identifiants aléatoires (UUID) : ils rendent l'attaque plus difficile, pas impossible."
  - affirmation: "Un utilisateur connecté peut quand même être victime d'une faille IDOR."
    reponse: vrai
    explication: "Être connecté ne dit pas à qui appartient l'objet demandé."
    phrase: "Être connecté ne prouve pas que l'objet est à toi."
---

## Définition

Une faille **IDOR** (Insecure Direct Object Reference) apparaît quand le serveur renvoie un objet **d'après son identifiant**, sans vérifier qu'il **appartient** à l'utilisateur connecté. Il suffit alors de changer un numéro dans l'URL pour lire les données d'un autre.

## Analogie

Un vestiaire où l'on te rend n'importe quel manteau si tu donnes un numéro, sans regarder ton ticket.

## En pratique

```http
GET /factures/42 HTTP/1.1
Host: www.exemple.fr
Cookie: session=compte-de-bob

HTTP/1.1 200 OK
Content-Type: application/json

{"id": 42, "client": "Ada", "montant": 1990}
```

## Pièges courants

- Compter sur des identifiants aléatoires (UUID) : ils rendent l'attaque plus difficile, pas impossible.
- Vérifier le droit seulement à l'affichage de la liste : chaque accès direct doit être vérifié.

## À retenir

- Être connecté ne prouve pas que l'objet est à toi.
- Vérifier le propriétaire à chaque accès.
