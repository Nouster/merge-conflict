---
mot: HEALTH
titre: Health check
niveau: 2
voir_aussi: [CLOUD]
docs:
  - titre: AWS – Contrôles de santé d'un groupe de cibles
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
defis:
  - affirmation: "Une instance allumée passe forcément le health check."
    reponse: faux
    explication: "L'application peut être en panne."
    phrase: "Tester une page lourde : sous charge, des machines saines sont écartées."
  - affirmation: "Un health check écarte les cibles qui échouent."
    reponse: vrai
    explication: "Le répartiteur ne leur envoie plus de trafic."
    phrase: "Il teste la réponse, pas l'allumage."
---

## Définition

Un **health check** est un test répété qui vérifie qu'une cible **répond correctement**. Le répartiteur de charge **cesse d'envoyer du trafic** à celles qui échouent.

## Analogie

Un chef qui demande régulièrement « ça va ? » et ne confie plus de travail à qui ne répond pas.

## En pratique

```hcl
resource "aws_lb_target_group" "web" {
  port     = 80
  protocol = "HTTP"
  vpc_id   = var.vpc_id
  health_check {
    path = "/ping"   # test répété
  }
}
```

## Pièges courants

- Tester une page lourde : sous charge, des machines saines sont écartées.
- Croire qu'une machine allumée est forcément saine.

## À retenir

- Il teste la réponse, pas l'allumage.
- Les cibles en échec ne reçoivent plus de trafic.
