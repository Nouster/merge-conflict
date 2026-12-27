---
mot: BUILD
titre: packer build
niveau: 1
voir_aussi: [PACKER, VALIDATE, AMI]
docs:
  - titre: Documentation de Packer – build
    url: https://developer.hashicorp.com/packer/docs/commands/build
defis:
  - affirmation: "packer build met à jour les serveurs déjà en service."
    reponse: faux
    explication: "Il fabrique une nouvelle image ; les serveurs existants ne changent pas."
    phrase: "Croire que les serveurs sont mis à jour : il faut les recréer depuis la nouvelle image."
  - affirmation: "packer build fabrique les images décrites dans le modèle."
    reponse: vrai
    explication: "Il lance les sources, les provisionne, puis enregistre l'image."
    phrase: "packer build produit des images prêtes à déployer."
---

## Définition

**packer build** lit un modèle Packer et **fabrique les images** décrites : il démarre une machine temporaire, l'installe, puis l'enregistre.

## Analogie

Cuire une fournée à partir d'une recette.

## En pratique

```bash
packer init .
packer validate .
packer build .   # fabrique les images
```

## Pièges courants

- Croire que les serveurs sont mis à jour : il faut les recréer depuis la nouvelle image.
- Mettre un mot de passe dans l'image : il se retrouve sur chaque serveur.

## À retenir

- packer build produit des images prêtes à déployer.
- `validate` d'abord.
