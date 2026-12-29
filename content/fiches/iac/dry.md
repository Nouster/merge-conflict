---
mot: DRY
titre: DRY
niveau: 2
voir_aussi: []
docs:
- titre: developer.hashicorp.com
  url: https://developer.hashicorp.com/terraform/language/modules
defis:
- affirmation: Une seule source.
  reponse: vrai
  explication: 'DRY : chaque connaissance n''a qu''une seule source dans le code.'
  phrase: Une seule source.
- affirmation: 'Bonne idée : copier un dossier par environnement.'
  reponse: faux
  explication: Les corrections ne sont pas reportées.
  phrase: 'Copier un dossier par environnement : les corrections ne sont pas reportées.'
---

## Définition

**DRY** : chaque connaissance n'a qu'une seule source dans le code. En IaC, on factorise avec des modules et des variables.

## Analogie

Une recette écrite une fois, pas recopiée sur chaque menu.

## En pratique

```hcl
module "web" {
  source = "./modules/web" # réutilisé par chaque environnement
}
```

## Pièges courants

- Copier un dossier par environnement : les corrections ne sont pas reportées.
- Factoriser dès la première répétition : le module devient plein d'options.

## À retenir

- Une seule source.
- Modules et variables.
