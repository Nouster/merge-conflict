---
mot: CHUNK
titre: Transfert par morceaux
niveau: 3
voir_aussi: [STREAMING, CORPS, ENTETE]
docs:
  - titre: MDN – Transfer-Encoding
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Transfer-Encoding
defis:
  - affirmation: "Une réponse par morceaux doit annoncer sa taille totale."
    reponse: faux
    explication: "Elle ne la connaît pas d'avance."
    phrase: "Une réponse par morceaux n'annonce pas sa taille totale."
  - affirmation: "Un morceau de taille zéro marque la fin."
    reponse: vrai
    explication: "`0` puis une ligne vide."
    phrase: "Un morceau de taille zéro marque la fin."
---

## Définition

Avec `Transfer-Encoding: chunked`, une réponse HTTP/1.1 arrive par **morceaux** (chunks), chacun précédé de sa taille. Le serveur n'a pas besoin de connaître la **taille totale** d'avance. Un morceau de taille **zéro** marque la fin.

## Analogie

Un feuilleton publié chapitre par chapitre, sans savoir combien il y en aura.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/plain
Transfer-Encoding: chunked
```

## Pièges courants

- Envoyer à la fois `Content-Length` et `Transfer-Encoding: chunked`.
- Chercher cet en-tête en HTTP/2 : il découpe autrement, avec ses trames.

## À retenir

- Une réponse par morceaux n'annonce pas sa taille totale.
- Un morceau de taille zéro marque la fin.
