---
mot: "REWRITE"
titre: "Réécriture d'URL"
niveau: 2
voir_aussi: [PATTERN, SUFFIX]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/301
defis:
  - reponse: vrai
    affirmation: "Une redirection 301 fait changer l'URL affichée par le navigateur."
    explication: "Une réécriture se fait côté serveur, sans réponse de redirection."
    phrase: "Une redirection 301 fait changer l'URL affichée par le navigateur."
  - reponse: faux
    affirmation: "Une réécriture d'URL envoie toujours un code 301 au navigateur."
    explication: "Une réécriture n'envoie aucune réponse de redirection au navigateur."
    phrase: "Ne pas confondre réécriture et redirection : une redirection 301 change l'URL affichée, une réécriture ne la change pas."
---

## Définition

La **réécriture** d'URL transforme un chemin demandé en un autre chemin interne avant de traiter la requête. Elle se configure sur le serveur web ou le proxy, et le navigateur ne voit pas de changement d'adresse.

## Analogie

C'est une standardiste : on compose un numéro public, et elle route l'appel vers le poste interne.

## En pratique

```text
# nginx
rewrite ^/blog/(.*)$ /articles/$1 last;
```

## Pièges courants

- Ne pas confondre réécriture et redirection : une redirection 301 change l'URL affichée, une réécriture ne la change pas.
- Une règle de réécriture mal écrite peut créer une boucle ou exposer une route interne.

## À retenir

- La réécriture ne change pas l'URL affichée dans le navigateur.
- Une redirection 301 fait changer l'URL affichée par le navigateur.
