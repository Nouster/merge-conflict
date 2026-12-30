---
mot: PROD
titre: Production
niveau: 2
voir_aussi: [REGION]
docs:
  - titre: Documentation de Terraform – Guide de style
    url: https://developer.hashicorp.com/terraform/language/style
defis:
  - affirmation: "On teste d'abord un changement en prod, puis en staging."
    reponse: faux
    explication: "C'est l'inverse : le staging sert à vérifier avant la production."
    phrase: "Tester en prod d'abord : c'est le staging qui passe en premier."
  - affirmation: "La prod est l'environnement utilisé par les vrais utilisateurs."
    reponse: vrai
    explication: "Une erreur y a des conséquences réelles."
    phrase: "La prod, c'est le réel."
---

## Définition

La **prod** (production) est **l'environnement réel**, celui qu'utilisent les clients. On y applique un changement seulement après l'avoir vérifié ailleurs.

## Analogie

La représentation devant le public, après les répétitions.

## En pratique

```bash
cd envs/prod            # dossier et état séparés
terraform plan -out=p   # relire avant
terraform apply p
```

## Pièges courants

- Tester en prod d'abord : c'est le staging qui passe en premier.
- Appliquer sans relire le plan.

## À retenir

- La prod, c'est le réel.
- On y arrive en dernier.
