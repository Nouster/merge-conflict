---
mot: USERDATA
titre: Données utilisateur
niveau: 3
voir_aussi: [CLOUDINIT, SENSITIVE, BAKE]
docs:
  - titre: Documentation d'AWS – User data
    url: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html
defis:
  - affirmation: "Les données utilisateur sont secrètes."
    reponse: faux
    explication: "Elles sont lisibles depuis la machine et la console."
    phrase: "Y mettre un mot de passe : il est lisible depuis la machine."
  - affirmation: "Modifier user_data dans Terraform peut forcer le remplacement de la machine."
    reponse: vrai
    explication: "Avec `user_data_replace_on_change`."
    phrase: "Elles ne sont pas secrètes."
---

## Définition

Les **données utilisateur** (user data) sont un texte passé à une machine à sa **création** : un script ou un fichier cloud-config, lu par cloud-init. Elles ne sont **pas secrètes** : tout processus de la machine peut les lire.

## Analogie

Un mot glissé dans la boîte aux lettres du nouveau locataire.

## En pratique

```hcl
resource "aws_instance" "web" {
  ami                         = "ami-0abc123"
  instance_type               = "t3.micro"
  user_data                   = file("init.yaml")
  user_data_replace_on_change = true
}
```

## Pièges courants

- Y mettre un mot de passe : il est lisible depuis la machine.
- Croire qu'un changement s'applique aux machines déjà démarrées.

## À retenir

- Les données utilisateur configurent la machine à sa création.
- Elles ne sont pas secrètes.
