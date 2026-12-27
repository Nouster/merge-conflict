---
mot: FARGATE
titre: AWS Fargate
niveau: 2
voir_aussi: [CLOUD, BETAIL, IAM]
docs:
  - titre: "Documentation AWS – Fargate pour ECS"
    url: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html
defis:
  - affirmation: "Avec Fargate, il faut administrer les instances EC2 qui portent les conteneurs."
    reponse: faux
    explication: "AWS gère les serveurs sous-jacents."
    phrase: "Chercher des serveurs à mettre à jour : AWS s'en occupe, pas de la sécurité de ton image."
  - affirmation: "Fargate fonctionne avec ECS et avec EKS."
    reponse: vrai
    explication: "C'est un mode d'exécution pour ces deux orchestrateurs."
    phrase: "Fargate : des conteneurs sans serveurs à gérer."
---

## Définition

**Fargate** **exécute des conteneurs sans serveurs à gérer**. On déclare le CPU et la mémoire voulus, et AWS fournit la capacité.

## Analogie

Prendre un taxi plutôt que posséder une voiture : pas d'entretien, on paie la course.

## En pratique

```hcl
resource "aws_ecs_service" "web" {
  name            = "web"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.web.arn
  launch_type     = "FARGATE"   # sans instance à gérer
  desired_count   = 2
  network_configuration {
    subnets = var.subnets
  }
}
```

## Pièges courants

- Chercher des serveurs à mettre à jour : AWS s'en occupe, pas de la sécurité de ton image.
- Croire que c'est un orchestrateur : ECS ou EKS reste nécessaire.

## À retenir

- Fargate : des conteneurs sans serveurs à gérer.
- On paie les ressources réservées.
