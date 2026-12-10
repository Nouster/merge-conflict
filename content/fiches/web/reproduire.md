---
mot: REPRODUIRE
titre: Reproduire un bug
niveau: 3
voir_aussi: [DIAGNOSTIC, CURL, HAR]
docs:
  - titre: curl – Copier comme cURL depuis le navigateur
    url: https://everything.curl.dev/cmdline/copyas.html
defis:
  - affirmation: "Un bug qu'on ne reproduit pas est corrigé."
    reponse: faux
    explication: "On ne sait pas s'il l'est."
    phrase: "Sans reproduction, on ne sait pas si le bug est corrigé."
  - affirmation: "« Copier comme cURL » rejoue une requête du navigateur."
    reponse: vrai
    explication: "Avec les mêmes en-têtes."
    phrase: "« Copier comme cURL » rejoue une requête avec ses en-têtes."
---

## Définition

**Reproduire**, c'est refaire **exactement** la requête qui pose problème, pour la voir échouer à volonté. Les DevTools proposent « Copier comme cURL » dans l'onglet Réseau. Un bug reproduit se diagnostique, puis se vérifie une fois corrigé.

## Analogie

Le garagiste qui veut entendre le bruit lui-même avant de chercher la pièce.

## En pratique

```bash
# Collé depuis « Copier comme cURL »
curl 'https://api.exemple.fr/panier' -H 'Accept: application/json' -H 'Cookie: session=abc'
```

## Pièges courants

- Déclarer un bug corrigé sans l'avoir reproduit avant et après.
- Rejouer une requête sans ses en-têtes et ne pas voir le problème.

## À retenir

- Sans reproduction, on ne sait pas si le bug est corrigé.
- « Copier comme cURL » rejoue une requête avec ses en-têtes.
