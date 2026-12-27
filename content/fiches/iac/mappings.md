---
mot: MAPPINGS
titre: Mappings (CloudFormation)
niveau: 2
voir_aussi: [REGION]
docs:
  - titre: Documentation d'AWS – Mappings
    url: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/mappings-section-structure.html
defis:
  - affirmation: "Les valeurs des Mappings sont saisies par l'utilisateur au lancement de la stack."
    reponse: faux
    explication: "Elles sont écrites dans le modèle ; la saisie passe par Parameters."
    phrase: "Les confondre avec Parameters, saisis au lancement."
  - affirmation: "Fn::FindInMap lit une valeur dans la section Mappings."
    reponse: vrai
    explication: "On donne la table et deux niveaux de clés."
    phrase: "Fn::FindInMap va chercher la valeur dans la table."
---

## Définition

La section **`Mappings`** d'un modèle CloudFormation contient des **tables de correspondance fixes**. On y choisit une valeur selon une clé, par exemple la région.

## Analogie

Le tableau des tarifs par zone affiché au guichet : on lit la ligne qui nous concerne.

## En pratique

```yaml
Mappings:
  Tailles:
    eu-west-3: { type: t3.micro }
# !FindInMap [Tailles, !Ref 'AWS::Region', type]
```

## Pièges courants

- Les confondre avec Parameters, saisis au lancement.
- Oublier une région dans la table : la création y échoue.

## À retenir

- Fn::FindInMap va chercher la valeur dans la table.
- On les lit avec `Fn::FindInMap`.
