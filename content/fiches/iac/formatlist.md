---
mot: FORMATLIST
titre: "formatlist"
niveau: 3
voir_aussi: [FOREACH, ELEMENT]
docs:
  - titre: "Terraform – Fonction formatlist"
    url: https://developer.hashicorp.com/terraform/language/functions/formatlist
defis:
  - affirmation: "`formatlist` renvoie une seule chaîne."
    reponse: faux
    explication: "Elle renvoie une liste ; `format` renvoie une chaîne."
    phrase: "Confondre avec format : formatlist renvoie une liste."
  - affirmation: "`formatlist` applique un même modèle à chaque élément d'une liste."
    reponse: vrai
    explication: "Chaque élément donne une chaîne mise en forme."
    phrase: "Un modèle, une liste en entrée, une liste en sortie."
---

## Définition

**`formatlist`** applique un **même modèle** à chaque élément d'une liste et renvoie la **liste des résultats**, sans écrire de boucle.

## Analogie

Une imprimante d'étiquettes : un seul gabarit, une étiquette par nom.

## En pratique

```hcl
output "noms" {
  value = formatlist("web-%s", ["a", "b"]) # ["web-a", "web-b"]
}
```

## Pièges courants

- Confondre avec format : formatlist renvoie une liste.
- Passer deux listes de tailles différentes : la fonction échoue.

## À retenir

- Un modèle, une liste en entrée, une liste en sortie.
- Une valeur simple est répétée pour chaque élément.
