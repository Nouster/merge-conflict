---
mot: GONE
titre: Disparu (410)
niveau: 1
voir_aussi: [MISSING, MOVED]
docs:
  - titre: MDN – 410 Gone
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/410
defis:
  - affirmation: "Le statut 410 indique une suppression définitive et volontaire."
    reponse: vrai
    explication: "Contrairement au 404, il précise que la ressource ne reviendra probablement pas."
    phrase: "410 signifie « disparu pour de bon »."
  - affirmation: "Une page simplement déplacée doit recevoir un 410."
    reponse: faux
    explication: "Pour un déplacement, une redirection 301 indique la nouvelle adresse."
    phrase: "Renvoyer 410 pour une page simplement déplacée : utiliser une redirection 301 à la place."
---

## Définition

Le statut **410 Gone** indique qu'une ressource a été retirée **définitivement** et qu'elle ne reviendra probablement pas. Contrairement au 404, il exprime une suppression volontaire.

## Analogie

Un magasin fermé dont l'annonce sur la vitrine dit que c'est définitif : ce n'est pas un oubli.

## En pratique

```http
HTTP/1.1 410 Gone
Content-Type: text/html
```

## Pièges courants

- Renvoyer un 404 pour une page retirée exprès : le client ne sait pas que la suppression est définitive.
- Renvoyer 410 pour une page simplement déplacée : utiliser une redirection 301 à la place.

## À retenir

- 410 signifie « disparu pour de bon ».
- Une page déplacée se redirige, elle ne se marque pas en 410.
