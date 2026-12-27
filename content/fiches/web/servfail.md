---
mot: SERVFAIL
titre: "Erreur serveur DNS"
niveau: 3
voir_aussi: [DIG]
docs:
  - titre: "MDN – Glossaire : DNS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
defis:
  - affirmation: "SERVFAIL signale que le serveur DNS n'a pas pu traiter la requête."
    reponse: vrai
    explication: "Le texte de la fiche le dit : SERVFAIL signale que le serveur DNS n'a pas pu traiter la requête."
    phrase: "SERVFAIL signale que le serveur DNS n'a pas pu traiter la requête."
  - affirmation: "SERVFAIL signifie que le nom demandé n'existe pas dans la zone."
    reponse: faux
    explication: "Ça, c'est NXDOMAIN ; SERVFAIL signale un échec de traitement côté serveur."
    phrase: "Confondre SERVFAIL et NXDOMAIN : le premier dit un échec du serveur, le second dit que le nom n'existe pas."
---

## Définition

**SERVFAIL** est le code de réponse DNS qui signifie que le serveur n'a pas pu traiter la requête, souvent à cause d'une zone mal configurée ou d'une validation DNSSEC qui échoue. Ce n'est pas un nom inexistant, qui correspond à NXDOMAIN.

## Analogie

Un guichet qui répond « je ne peux rien faire pour vous maintenant » au lieu de « ce nom n'existe pas ».

## En pratique

```text
;; ->>HEADER<<- opcode: QUERY, status: SERVFAIL, id: 4242
;; QUESTION SECTION:
;exemple.fr.        IN  A
```

## Pièges courants

- Confondre SERVFAIL et NXDOMAIN : le premier dit un échec du serveur, le second dit que le nom n'existe pas.
- Croire qu'un SERVFAIL vient forcément de votre poste : le serveur DNS interrogé ou la zone peut en être la cause.

## À retenir

- SERVFAIL signale que le serveur DNS n'a pas pu traiter la requête.
- NXDOMAIN signifie que le nom n'existe pas, ce qui est différent de SERVFAIL.
