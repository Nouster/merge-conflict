---
mot: ORIGIN
titre: Origine
niveau: 2
voir_aussi: [CORS, SAMESITE, CSRF]
docs:
  - titre: MDN – Same-origin policy
    url: https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy
defis:
  - affirmation: "Deux URL du même domaine sont toujours de même origine."
    reponse: faux
    explication: "Schéma et port comptent aussi."
    phrase: "L'origine est le trio schéma, hôte, port."
  - affirmation: "Changer de port change d'origine."
    reponse: vrai
    explication: "Le port fait partie de l'origine."
    phrase: ":8080 et :3000 sont deux origines."
---

## Définition

L'**origine** d'une page est le trio **schéma, hôte, port**. La règle de même origine empêche un script de lire les données d'une autre origine.

## Analogie

Des appartements voisins : même immeuble, mais chaque porte a sa propre clé.

## En pratique

```http
POST /api/virement HTTP/1.1
Host: api.example.com
Origin: https://app.example.com
```

## Pièges courants

- Confondre origine et site.
- Renvoyer n'importe quelle origine reçue dans `Access-Control-Allow-Origin`.

## À retenir

- L'origine est le trio schéma, hôte, port.
- :8080 et :3000 sont deux origines.
- Schéma + hôte + port.
- Vérifier l'en-tête Origin contre une liste fixe.
