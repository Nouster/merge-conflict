---
mot: STALE
titre: "stale-while-revalidate"
niveau: 3
voir_aussi: ["MAXSIZE", "TTL"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "stale-while-revalidate permet de servir une donnée périmée pendant le rafraîchissement."
    reponse: vrai
    explication: "La réponse est rapide, la mise à jour se fait après."
    phrase: "Servir vite, rafraîchir ensuite"
  - affirmation: "stale signifie que l'entrée a été supprimée du serveur."
    reponse: faux
    explication: "Il désigne une donnée périmée encore disponible."
    phrase: "Croire qu'elle n'est jamais servie : elle l'est, le temps de la rafraîchir."
---

## Définition

Donnée **périmée** servie depuis le cache le temps de la **rafraîchir** en arrière-plan.

## Analogie

Comme un journal de la veille affiché en attendant l'édition du jour.

## En pratique

```text
Cache-Control: max-age=60, stale-while-revalidate=30
```

## Pièges courants

- Croire qu'elle n'est jamais servie : elle l'est, le temps de la rafraîchir.
- L'accepter partout : un prix ou un solde doit être à jour.

## À retenir

- Servir vite, rafraîchir ensuite
- Durée fixée dans l'en-tête
