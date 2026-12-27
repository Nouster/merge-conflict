---
mot: DETAIL
titre: "ProblemDetail"
niveau: 2
voir_aussi: ["NOCONTENT", "VALID"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "ProblemDetail suit le format RFC 9457 pour les erreurs HTTP."
    reponse: vrai
    explication: "Ses champs type, title, status et detail sont normalisés."
    phrase: "Format standard d'erreur, lisible par les clients."
  - affirmation: "ProblemDetail est une entité JPA de journalisation."
    reponse: faux
    explication: "C'est un objet de réponse d'erreur HTTP."
    phrase: "Le corps seul ne change pas le code HTTP renvoyé."
---

## Définition

Classe Spring 6 qui décrit une erreur HTTP au format **RFC 9457** : `type`, `title`, `status`, `detail`, `instance`.

## Analogie

Comme un constat d'accident rempli selon un formulaire standard.

## En pratique

```json
{
  "type": "about:blank",
  "title": "Produit introuvable",
  "status": 404
}
```

## Pièges courants

- Le corps seul ne change pas le code HTTP renvoyé.
- Renvoyer 200 avec une erreur dedans est une mauvaise pratique.

## À retenir

- Format standard d'erreur, lisible par les clients.
- Spring 6 l'utilise via ProblemDetail.
