---
mot: CRLF
titre: Injection CRLF
niveau: 2
voir_aussi: [ECHAPPER, ASSAINIR, HTTPONLY]
docs:
  - titre: OWASP – CRLF Injection
    url: https://owasp.org/www-community/vulnerabilities/CRLF_Injection
defis:
  - affirmation: "Les retours à la ligne dans une saisie sont sans danger."
    reponse: faux
    explication: "Ils peuvent créer un faux en-tête."
    phrase: "Une injection CRLF ajoute de faux en-têtes ou de fausses lignes."
  - affirmation: "Une injection CRLF peut fausser les journaux."
    reponse: vrai
    explication: "En ajoutant de fausses lignes."
    phrase: "On retire `\\r` et `\\n` d'une saisie placée dans un en-tête ou un journal."
---

## Définition

**CRLF** désigne les caractères **retour chariot** (`\r`) et **saut de ligne** (`\n`) qui terminent chaque ligne d'en-tête HTTP. Si une saisie en contient et finit dans un en-tête (une redirection, un cookie), l'attaquant **ajoute ses propres en-têtes**. Glissés dans un journal, ils inventent de fausses lignes.

## Analogie

Un formulaire papier où l'on ajoute une ligne « Montant : 10 000 € » sous la sienne.

## En pratique

```http
GET /redirection?vers=/accueil%0d%0aSet-Cookie:%20admin=1 HTTP/1.1
Host: exemple.fr
```

## Pièges courants

- Mettre une saisie dans un en-tête de réponse sans retirer `\r` et `\n`.
- Journaliser une saisie brute, retours à la ligne compris.

## À retenir

- Une injection CRLF ajoute de faux en-têtes ou de fausses lignes.
- On retire `\r` et `\n` d'une saisie placée dans un en-tête ou un journal.
