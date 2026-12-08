---
mot: PATCH
titre: PATCH
niveau: 2
voir_aussi: [PUT, IDEMPOTENT, CRUD]
docs:
  - titre: MDN – PATCH
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Methods/PATCH
  - titre: RFC 7396 – JSON Merge Patch
    url: https://www.rfc-editor.org/rfc/rfc7396
defis:
  - affirmation: "PATCH est toujours idempotent, comme PUT."
    reponse: faux
    explication: "Une instruction comme « incrémenter » donne un résultat différent à chaque envoi."
    phrase: "Croire que PATCH est toujours idempotent : `{\"op\": \"incrementer\"}` ne l'est pas."
  - affirmation: "Avec PATCH, les champs non envoyés restent inchangés."
    reponse: vrai
    explication: "Seuls les champs envoyés sont modifiés."
    phrase: "Ne change que ce qui est envoyé."
---

## Définition

**PATCH** **modifie une partie** d'une ressource : seuls les champs envoyés changent, les autres restent tels quels. Il n'est **pas forcément idempotent** : tout dépend de l'instruction envoyée.

## Analogie

Corriger une seule ligne au correcteur liquide, sans réécrire la page.

## En pratique

```http
PATCH /profils/7 HTTP/1.1
Host: api.exemple.fr
Content-Type: application/merge-patch+json

{"ville": "Lyon"}
```

## Pièges courants

- Croire que PATCH est toujours idempotent : `{"op": "incrementer"}` ne l'est pas.
- Envoyer `null` sans savoir ce qu'il veut dire : avec JSON Merge Patch, il supprime le champ.

## À retenir

- Ne change que ce qui est envoyé.
- Pas forcément idempotent.
