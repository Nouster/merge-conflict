---
mot: DESTROY
titre: Destroy
niveau: 3
voir_aussi: [APPLY, PLAN, STATE]
docs:
  - titre: Terraform – La commande destroy
    url: https://developer.hashicorp.com/terraform/cli/commands/destroy
defis:
  - affirmation: "`terraform destroy` ne supprime que les ressources inutilisées."
    reponse: faux
    explication: "Il supprime tout ce que la configuration gère."
    phrase: "Supprime tout ce que la configuration gère."
  - affirmation: "`terraform plan -destroy` prévisualise une suppression sans l'exécuter."
    reponse: vrai
    explication: "Relire avant de taper `yes`."
    phrase: "`plan -destroy` pour prévisualiser."
---

## Définition

**`destroy`** supprime **toutes les ressources** gérées par la configuration, après avoir demandé confirmation. Pratique pour effacer un environnement de test et arrêter la facturation, dangereux en production.

## Analogie

Démolir un chantier de démonstration : utile à la fin du salon, catastrophique si on se trompe d'adresse.

## En pratique

```bash
terraform plan -destroy
terraform destroy
```

## Pièges courants

- Lancer `destroy` sans vérifier l'environnement ciblé : on supprime la production au lieu du test.
- Ne pas protéger une base avec `prevent_destroy` : une suppression par erreur reste possible.

## À retenir

- Supprime tout ce que la configuration gère.
- `plan -destroy` pour prévisualiser.
- À réserver aux environnements jetables.
