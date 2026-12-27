---
mot: MANAGED
titre: MANAGED (base managée)
niveau: 3
voir_aussi: [PITR, MIGRATION, OUTAGE]
docs:
  - titre: Amazon RDS – Guide de l'utilisateur
    url: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html
defis:
  - affirmation: "Avec une base managée, l'équipe n'a plus à optimiser ses requêtes."
    reponse: faux
    explication: "Le fournisseur gère l'infrastructure, pas la qualité des requêtes ni la restauration."
    phrase: "« Managé » ne veut pas dire « sauvegardé sans contrôle » : vérifier la durée de rétention et tester une restauration."
  - affirmation: "Une base managée peut refuser certaines extensions ou un accès système."
    reponse: vrai
    explication: "Le fournisseur ne propose que certaines options."
    phrase: "Certaines options restent fermées : accès système ou extensions non proposées par le fournisseur."
---

## Définition

Une base **managée** est un service où le fournisseur cloud gère l'installation, les sauvegardes, les mises à jour et la haute disponibilité. L'équipe garde la conception des tables, les index et les requêtes.

## Analogie

Louer un appartement avec ménage et réparations : on garde la décoration, le propriétaire gère le reste. Le locataire reste responsable de ce qu'il pose sur les murs.

## En pratique

```text
# Amazon RDS ou Cloud SQL : l'instance est gérée par le fournisseur
# L'équipe crée ses tables et ses index :
CREATE INDEX idx_commande_client ON commande (client_id);
```

## Pièges courants

- « Managé » ne veut pas dire « sauvegardé sans contrôle » : vérifier la durée de rétention et tester une restauration.
- Certaines options restent fermées : accès système ou extensions non proposées par le fournisseur.

## À retenir

- Le fournisseur gère l'infrastructure ; l'équipe gère le schéma et les requêtes.
- Tester une restauration au moins une fois.
- Les index et les requêtes restent de votre ressort.
