---
mot: CONFTEST
titre: Conftest
niveau: 3
voir_aussi: [OPA, REGO, POLICY]
docs:
  - titre: Documentation de Conftest
    url: https://www.conftest.dev/
defis:
  - affirmation: "Conftest a son propre langage de règles."
    reponse: faux
    explication: "Il utilise Rego, celui d'OPA."
    phrase: "Tester le HCL brut quand la règle porte sur une valeur calculée : il faut le plan JSON."
  - affirmation: "Conftest renvoie un code d'erreur si une règle est violée."
    reponse: vrai
    explication: "Pratique en CI."
    phrase: "Une règle violée fait échouer la CI."
---

## Définition

**Conftest** applique des règles **Rego** à des fichiers de configuration : YAML, JSON, HCL, Dockerfile, plan Terraform. Il s'utilise en ligne de commande et renvoie une **erreur** si une règle `deny` est violée, ce qui bloque la CI.

## Analogie

Un contrôleur qui passe dans les rayons avec la check-list du magasin.

## En pratique

```bash
terraform show -json tfplan > plan.json
conftest test --policy regles/ plan.json
```

## Pièges courants

- Tester le HCL brut quand la règle porte sur une valeur calculée : il faut le plan JSON.
- Écrire des `warn` partout : la CI passe et personne ne lit les avertissements.

## À retenir

- Conftest applique des règles Rego à des fichiers.
- Une règle violée fait échouer la CI.
