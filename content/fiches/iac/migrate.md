---
mot: MIGRATE
titre: "-migrate-state"
niveau: 2
voir_aussi: [BACKEND, STATE, TFSTATE, MOVED]
docs:
  - titre: Documentation de Terraform – init
    url: https://developer.hashicorp.com/terraform/cli/commands/init
defis:
  - affirmation: "`-reconfigure` copie aussi l'ancien état."
    reponse: faux
    explication: "Il ignore l'ancienne configuration ; `-migrate-state` copie."
    phrase: "Utiliser `-reconfigure` pour déménager l'état : rien n'est copié."
  - affirmation: "`-migrate-state` sert quand on change de backend."
    reponse: vrai
    explication: "Terraform propose de copier l'état."
    phrase: "Nouveau backend : migrer l'état."
---

## Définition

**`terraform init -migrate-state`** **déplace l'état vers le nouveau backend** après un changement de configuration.

## Analogie

Un déménagement : on change d'adresse et on emporte les cartons.

## En pratique

```bash
# après avoir modifié le bloc backend
terraform init -migrate-state # copie l'état
terraform plan                # doit annoncer : no changes
```

## Pièges courants

- Utiliser `-reconfigure` pour déménager l'état : rien n'est copié.
- Ne pas sauvegarder l'état avant de le déplacer.

## À retenir

- Nouveau backend : migrer l'état.
- Vérifier ensuite avec `plan`.
