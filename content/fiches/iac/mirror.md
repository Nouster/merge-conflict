---
mot: MIRROR
titre: "providers mirror"
niveau: 2
voir_aussi: [PROVIDER, REGISTRY]
docs:
  - titre: "Terraform – providers mirror"
    url: https://developer.hashicorp.com/terraform/cli/commands/providers/mirror
defis:
  - affirmation: "`providers mirror` copie aussi les modules du registre."
    reponse: faux
    explication: "Il ne copie que les providers."
    phrase: "Oublier la plateforme cible : le miroir ne contient que celle du poste."
  - affirmation: "Un miroir local permet d'initialiser sans accès au registre public."
    reponse: vrai
    explication: "Il faut configurer son usage."
    phrase: "Utile en réseau isolé."
---

## Définition

**`terraform providers mirror`** fait une **copie locale des providers** requis, pour les installer sans joindre le registre.

## Analogie

Des provisions emportées avant d'aller là où il n'y a pas de magasin.

## En pratique

```bash
# télécharge les providers pour Linux dans ./miroir
terraform providers mirror -platform=linux_amd64 ./miroir
terraform init -plugin-dir=./miroir
```

## Pièges courants

- Oublier la plateforme cible : le miroir ne contient que celle du poste.
- Ne pas rafraîchir le miroir après un changement de version.

## À retenir

- Il copie les providers.
- Utile en réseau isolé.
