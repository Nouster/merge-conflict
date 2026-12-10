---
mot: GRAPH
titre: terraform graph
niveau: 2
voir_aussi: [DEPENDSON, IMPLICITE, PLAN]
docs:
  - titre: Documentation de Terraform – terraform graph
    url: https://developer.hashicorp.com/terraform/cli/commands/graph
defis:
  - affirmation: "terraform graph dessine un schéma réseau de l'infrastructure."
    reponse: faux
    explication: "Il montre les dépendances."
    phrase: "Croire que l'ordre des fichiers compte : seul le graphe décide."
  - affirmation: "Terraform crée en parallèle les ressources qui ne dépendent pas l'une de l'autre."
    reponse: vrai
    explication: "Grâce au graphe."
    phrase: "Ce qui est indépendant est créé en parallèle."
---

## Définition

`terraform graph` produit le **graphe des dépendances** entre ressources, au format DOT. Terraform s'en sert pour décider l'ordre : il crée en **parallèle** ce qui est indépendant et attend ce qui dépend d'autre chose.

## Analogie

Un planning de chantier : la toiture attend les murs, mais peinture et plomberie avancent ensemble.

## En pratique

```bash
terraform graph | dot -Tsvg > graphe.svg
```

## Pièges courants

- Croire que l'ordre des fichiers compte : seul le graphe décide.
- Créer un cycle de dépendances : Terraform refuse de continuer.

## À retenir

- Le graphe des dépendances décide de l'ordre.
- Ce qui est indépendant est créé en parallèle.
