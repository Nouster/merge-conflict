---
mot: AUTORISATION
titre: Autorisation
niveau: 2
voir_aussi: [IDOR, AUTHENTIFIER, ROLE]
docs:
  - titre: OWASP – Authorization Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
defis:
  - affirmation: "Un 401 et un 403 veulent dire la même chose."
    reponse: faux
    explication: "401 : on ne sait pas qui tu es ; 403 : on le sait, mais tu n'as pas le droit."
    phrase: "401 : identité ; 403 : droits."
  - affirmation: "L'autorisation se vérifie côté serveur, à chaque requête."
    reponse: vrai
    explication: "L'interface peut être contournée."
    phrase: "Vérifiée côté serveur, à chaque requête."
---

## Définition

L'**autorisation** vérifie ce qu'un utilisateur **déjà identifié** a le **droit de faire** : lire cette facture, supprimer ce compte. Elle vient **après** l'authentification, et se vérifie côté serveur à chaque requête.

## Analogie

Le badge d'entreprise : il prouve qui tu es à l'entrée, mais toutes les portes ne s'ouvrent pas avec.

## En pratique

```http
DELETE /comptes/7 HTTP/1.1
Host: api.exemple.fr
Authorization: Bearer 7f3a91c2e4b8

HTTP/1.1 403 Forbidden
Content-Type: application/json

{"erreur": "Rôle admin requis"}
```

## Pièges courants

- La confondre avec l'authentification : savoir qui est l'utilisateur ne dit pas ce qu'il peut faire.
- Ne la vérifier que dans l'interface : la requête peut être envoyée sans elle.

## À retenir

- Qui peut faire quoi, après avoir su qui tu es.
- 401 : identité ; 403 : droits.
- Vérifiée côté serveur, à chaque requête.
