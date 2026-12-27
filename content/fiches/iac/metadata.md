---
mot: METADATA
titre: Métadonnées d'instance
niveau: 2
voir_aussi: [BOOTCMD, REGION]
docs:
  - titre: Documentation de cloud-init – Données d'instance
    url: https://docs.cloud-init.io/en/latest/explanation/instancedata.html
defis:
  - affirmation: "Les métadonnées d'instance et les user data sont la même chose."
    reponse: faux
    explication: "La plateforme fournit les métadonnées ; l'utilisateur écrit les user data."
    phrase: "Les confondre avec les user data, que c'est toi qui écris."
  - affirmation: "cloud-init lit les métadonnées fournies par la plateforme."
    reponse: vrai
    explication: "Il y trouve notamment l'identifiant de l'instance."
    phrase: "cloud-init apprend d'elles sur quelle machine il tourne."
---

## Définition

Les **métadonnées** sont les **informations sur l'instance** fournies par la plateforme : identifiant, nom d'hôte, région. cloud-init les lit au démarrage pour s'adapter à la machine.

## Analogie

Le bracelet d'un patient : il dit qui il est, pas le traitement à donner.

## En pratique

```bash
# Depuis une instance équipée de cloud-init
cloud-init query instance_id
cloud-init query --all   # toutes les données
```

## Pièges courants

- Les confondre avec les user data, que c'est toi qui écris.
- Les confondre avec les user data, écrites par toi.

## À retenir

- cloud-init apprend d'elles sur quelle machine il tourne.
- Identifiant, nom d'hôte, région : fournis par la plateforme.
