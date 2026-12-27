---
mot: SIZE
titre: "size (pagination)"
niveau: 2
voir_aussi: ["PAGE", "STUB"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Le paramètre size indique le nombre d'éléments attendus par page."
    reponse: vrai
    explication: "Il se combine avec page pour choisir la tranche."
    phrase: "Spring Data plafonne la taille au maximum configuré."
  - affirmation: "size donne le nombre total d'éléments de la table."
    reponse: faux
    explication: "Le total est indiqué à part, pas par size."
    phrase: "Le serveur peut plafonner la taille demandée."
---

## Définition

Paramètre de requête qui fixe le **nombre d'éléments par page** demandé à une API paginée.

## Analogie

Comme le nombre de cartes distribuées à chaque tour de jeu.

## En pratique

```text
GET /produits?page=0&size=20 HTTP/1.1 # 20 éléments par page
```

## Pièges courants

- Le serveur peut plafonner la taille demandée.
- Une taille très grande ralentit la réponse.

## À retenir

- Spring Data plafonne la taille au maximum configuré.
- size va de pair avec page.
