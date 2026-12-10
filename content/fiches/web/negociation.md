---
mot: NEGOCIATION
titre: Négociation de contenu
niveau: 2
voir_aussi: [ACCEPT, VARY, CONTENTTYPE]
docs:
  - titre: MDN – Négociation de contenu
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Content_negotiation
defis:
  - affirmation: "Le serveur doit refuser si le client ne précise pas le format voulu."
    reponse: faux
    explication: "Il choisit alors un format par défaut."
    phrase: "Sans préférence, le serveur choisit un format par défaut."
  - affirmation: "Le client exprime ses préférences avec les en-têtes `Accept…`."
    reponse: vrai
    explication: "Format, langue, compression."
    phrase: "Le client dit ses préférences avec les en-têtes `Accept…`."
---

## Définition

La **négociation de contenu** permet de servir plusieurs versions d'une même ressource. Le client dit ses préférences (`Accept`, `Accept-Language`, `Accept-Encoding`), le serveur choisit la meilleure version possible et l'indique dans sa réponse.

## Analogie

Au restaurant : « en français si possible, sinon en anglais ».

## En pratique

```http
GET /livres/42 HTTP/1.1
Accept: application/json
Accept-Language: fr-FR

HTTP/1.1 200 OK
Content-Type: application/json
Content-Language: fr

{"titre": "Dune"}
```

## Pièges courants

- Oublier `Vary` : un cache sert la version anglaise à un client francophone.
- Répondre 406 au lieu de choisir un format par défaut raisonnable.

## À retenir

- Le client dit ses préférences avec les en-têtes `Accept…`.
- Sans préférence, le serveur choisit un format par défaut.
