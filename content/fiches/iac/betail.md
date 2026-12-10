---
mot: BETAIL
titre: Bétail plutôt qu'animaux de compagnie
niveau: 1
voir_aussi: [SNOWFLAKE, RECONSTRUIRE, ARTISANAL]
docs:
  - titre: Microsoft Learn – Pets vs Cattle
    url: https://learn.microsoft.com/fr-fr/dotnet/architecture/cloud-native/definition#modern-design
defis:
  - affirmation: "Dans le modèle bétail, on soigne chaque serveur malade."
    reponse: faux
    explication: "On le remplace."
    phrase: "Donner des noms de planètes aux serveurs et s'y attacher."
  - affirmation: "Des serveurs bétail portent des noms numérotés, pas des noms propres."
    reponse: vrai
    explication: "web-01, web-02."
    phrase: "Un serveur malade se remplace, il ne se soigne pas."
---

## Définition

« **Du bétail, pas des animaux de compagnie** » : on traite les serveurs comme un troupeau de machines **identiques et remplaçables**. Si l'une tombe malade, on la remplace par une neuve, au lieu de la soigner à la main.

## Analogie

Un troupeau, où l'on ne connaît pas chaque bête par son nom.

## En pratique

```bash
# Remplacer une machine défaillante par une neuve, depuis le code
terraform apply -replace='aws_instance.web[2]'
```

## Pièges courants

- Donner des noms de planètes aux serveurs et s'y attacher.
- Réparer en SSH un serveur qu'on pourrait recréer en une commande.

## À retenir

- Des serveurs identiques et remplaçables.
- Un serveur malade se remplace, il ne se soigne pas.
