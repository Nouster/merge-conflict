---
mot: SMUGGLING
titre: HTTP request smuggling
niveau: 2
voir_aussi: [PROXY, HTTP, POISONING]
docs:
  - titre: MDN – Transfer-Encoding
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Transfer-Encoding
defis:
  - affirmation: "Le request smuggling exploite une faille du navigateur de la victime."
    reponse: faux
    explication: "Il exploite un désaccord entre serveurs en chaîne."
    phrase: "Il naît entre un intermédiaire et un serveur."
  - affirmation: "Des en-têtes Content-Length et Transfer-Encoding contradictoires sont dangereux."
    reponse: vrai
    explication: "Deux serveurs peuvent découper différemment."
    phrase: "Une requête ambiguë doit être rejetée."
---

## Définition

Le **request smuggling** survient quand **deux serveurs ne s'accordent pas sur la fin d'une requête HTTP**. Un morceau caché est alors lu comme la requête suivante, parfois celle d'un autre utilisateur.

## Analogie

Deux personnes coupent autrement une même dictée : un bout de phrase passe au document suivant.

## En pratique

```http
POST / HTTP/1.1
Host: example.com
Content-Length: 6
Transfer-Encoding: chunked

0

X
```

## Pièges courants

- Mélanger des serveurs qui interprètent différemment HTTP/1.1.
- Tolérer les requêtes ambiguës au lieu de les refuser.

## À retenir

- Il naît entre un intermédiaire et un serveur.
- Une requête ambiguë doit être rejetée.
- Un désaccord de découpage entre serveurs.
- Rejeter l'ambigu et préférer HTTP/2 de bout en bout.
