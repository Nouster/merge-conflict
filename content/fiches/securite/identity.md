---
mot: IDENTITY
titre: "Identité"
niveau: 1
voir_aussi: [ACCOUNT, AUTHENTICATE, LOGIN]
docs:
  - titre: Cybermalveillance – Usurpation d'identité
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/usurpation-identite-que-faire
defis:
  - affirmation: "Donner un identifiant prouve son identité."
    reponse: faux
    explication: "Il faut une preuve."
    phrase: "S'identifier, c'est dire qui l'on est ; s'authentifier, le prouver."
  - affirmation: "Protéger ses documents d'identité limite l'usurpation."
    reponse: vrai
    explication: "On peut y ajouter la mention du destinataire et la date."
    phrase: "Une copie de pièce d'identité peut servir à une usurpation."
---

## Définition

L'**identity** (identité) est **l'ensemble des éléments qui désignent une personne ou un système**. La déclarer n'est pas la prouver.

## Analogie

Dire son nom n'est pas montrer sa carte.

## En pratique

```json
{ "identifiant": "alice", "email": "alice@exemple.fr", "verifiee": false }
```

## Pièges courants

- Confondre identifiant et preuve.
- Envoyer une copie de ses papiers à un inconnu.

## À retenir

- S'identifier, c'est dire qui l'on est ; s'authentifier, le prouver.
- Une copie de pièce d'identité peut servir à une usurpation.
