---
mot: DEBOGAGE
titre: Mode débogage
niveau: 3
voir_aussi: [BANNIERE, ACTUATOR, DURCISSEMENT]
docs:
  - titre: OWASP – Error Handling Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html
defis:
  - affirmation: "Le mode débogage en production aide les utilisateurs."
    reponse: faux
    explication: "Il aide surtout les attaquants."
    phrase: "Le mode débogage en production aide surtout les attaquants."
  - affirmation: "Une pile d'appels affichée révèle versions, chemins et requêtes."
    reponse: vrai
    explication: "De précieux indices."
    phrase: "Une pile d'appels affichée révèle des indices précieux."
---

## Définition

Le **mode débogage** affiche des détails internes en cas d'erreur : pile d'appels, requêtes SQL, variables, parfois une **console** qui exécute du code. Utile en local, il doit être **coupé en production**, où l'on affiche un message neutre et où les détails partent dans les journaux.

## Analogie

Laisser le plan des alarmes affiché à l'entrée du magasin.

## En pratique

```yaml
# application.yml (Spring Boot), profil de production
server:
  error:
    include-stacktrace: never
    include-message: never
logging:
  level:
    root: info
```

## Pièges courants

- Déployer avec le mode débogage du framework activé.
- Afficher le message d'exception brut à l'utilisateur.

## À retenir

- Le mode débogage en production aide surtout les attaquants.
- Une pile d'appels affichée révèle des indices précieux.
