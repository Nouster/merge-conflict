---
mot: CONFIGMAP
titre: ConfigMap
niveau: 3
voir_aussi: [SECRET, PARAMETRAGE, POD]
docs:
  - titre: Kubernetes – ConfigMaps
    url: https://kubernetes.io/docs/concepts/configuration/configmap/
defis:
  - affirmation: "Une ConfigMap convient pour un mot de passe."
    reponse: faux
    explication: "On utilise un Secret."
    phrase: "Une ConfigMap n'est pas faite pour les secrets."
  - affirmation: "Modifier une ConfigMap ne redémarre pas les pods."
    reponse: vrai
    explication: "Il faut souvent les relancer."
    phrase: "Modifier une ConfigMap ne redémarre pas les pods."
---

## Définition

Une **ConfigMap** stocke des **réglages non secrets** en paires clé-valeur. Les pods les reçoivent en **variables d'environnement** ou en **fichiers** montés.

## Analogie

Le tableau d'affichage de la salle des profs : tout le monde peut le lire.

## En pratique

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: boutique-config
data:
  PAIEMENT_ACTIF: "true"
  LOG_LEVEL: info
```

## Pièges courants

- Y mettre des mots de passe : ils sont lisibles par tous.
- Changer la ConfigMap et oublier de relancer les pods.

## À retenir

- Une ConfigMap n'est pas faite pour les secrets.
- Modifier une ConfigMap ne redémarre pas les pods.
