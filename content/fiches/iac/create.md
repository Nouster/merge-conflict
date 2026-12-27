---
mot: CREATE
titre: "create-stack"
niveau: 1
voir_aussi: [AWS, BACKUP, CLOUD]
docs:
  - titre: Documentation d'AWS – Créer une pile
    url: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-cli-creating-stack.html
defis:
  - affirmation: "`create-stack` met à jour une pile existante."
    reponse: faux
    explication: "Il échoue si la pile existe ; on utilise `update-stack`."
    phrase: "Relancer la commande pour mettre à jour : il faut `update-stack`."
  - affirmation: "Un échec à la création déclenche par défaut un retour arrière."
    reponse: vrai
    explication: "Les ressources déjà faites sont supprimées."
    phrase: "Par défaut, un échec annule tout."
---

## Définition

L'action **create** **crée une pile** CloudFormation et ses ressources à partir d'un modèle.

## Analogie

Monter un meuble d'après la notice : si une pièce casse, on démonte tout.

## En pratique

```bash
aws cloudformation create-stack \
  --stack-name web \
  --template-body file://web.yaml   # nouvelle pile
```

## Pièges courants

- Relancer la commande pour mettre à jour : il faut `update-stack`.
- Croire la pile prête dès le retour de la commande : la création continue.

## À retenir

- `create-stack` : une nouvelle pile.
- Par défaut, un échec annule tout.
