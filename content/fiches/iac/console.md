---
mot: CONSOLE
titre: "terraform console"
niveau: 1
voir_aussi: [PLAN, LOWER]
docs:
  - titre: "Terraform – Commande console"
    url: https://developer.hashicorp.com/terraform/cli/commands/console
defis:
  - affirmation: "`terraform console` crée les ressources que l'on tape."
    reponse: faux
    explication: "Elle évalue des expressions, sans rien créer."
    phrase: "Croire que la console déploie : elle ne fait qu'évaluer des expressions."
  - affirmation: "Dans la console, on peut tester une fonction comme `max(3, 7)`."
    reponse: vrai
    explication: "L'expression est évaluée aussitôt."
    phrase: "La console évalue des expressions."
---

## Définition

**terraform console** ouvre une invite pour **évaluer des expressions** HCL. On y teste une fonction ou on inspecte une valeur.

## Analogie

Une calculatrice posée à côté du plan de la maison : on essaie sans rien construire.

## En pratique

```bash
echo 'upper("dev")' | terraform console # "DEV"
```

## Pièges courants

- Croire que la console déploie : elle ne fait qu'évaluer des expressions.
- La confondre avec `terraform show`, qui affiche l'état ou un plan.

## À retenir

- La console évalue des expressions.
- Elle ne crée rien.
