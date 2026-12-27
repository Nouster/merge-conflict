---
mot: ASPECT
titre: "Aspect (CDK)"
niveau: 3
voir_aussi: [PROVIDER, CHECKOV]
docs:
  - titre: "AWS CDK – Aspects"
    url: https://docs.aws.amazon.com/cdk/v2/guide/aspects.html
defis:
  - affirmation: "Un Aspect ne s'applique qu'à la ressource sur laquelle on l'écrit."
    reponse: faux
    explication: "Il visite toute la portée donnée et ses descendants."
    phrase: "Croire qu'un Aspect ne touche qu'une ressource : il parcourt toute la portée et ses enfants."
  - affirmation: "Un Aspect peut servir à vérifier une règle sur tous les constructs d'une application."
    reponse: vrai
    explication: "Il visite chaque nœud et peut signaler une erreur."
    phrase: "Un Aspect visite tout l'arbre des constructs."
---

## Définition

Un **Aspect** est un **visiteur** du CDK : on l'attache à une portée, et il est appelé sur **chaque construct** qu'elle contient, pour vérifier ou modifier.

## Analogie

Un inspecteur qui passe dans toutes les pièces d'un bâtiment avec la même liste de contrôle.

## En pratique

```javascript
class Controle {
  visit(node) {
    console.log(node.node.path); // appelé sur chaque élément
  }
}
Aspects.of(app).add(new Controle());
```

## Pièges courants

- Croire qu'un Aspect ne touche qu'une ressource : il parcourt toute la portée et ses enfants.
- Oublier de filtrer par type : la méthode `visit` reçoit tous les nœuds, pas seulement les buckets.

## À retenir

- Un Aspect visite tout l'arbre des constructs.
- `Aspects.of(portée).add(...)` l'attache.
