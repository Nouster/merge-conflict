---
mot: LISTENER
titre: Listener
niveau: 2
voir_aussi: [ALB, TCP, ROUTE]
docs:
  - titre: Documentation d'AWS – Écouteurs d'un ALB
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html
defis:
  - affirmation: "Un répartiteur sans écouteur reçoit quand même les requêtes."
    reponse: faux
    explication: "Sans listener, aucune connexion n'est acceptée."
    phrase: "Créer le répartiteur sans listener : rien n'est accepté."
  - affirmation: "Un listener définit un port, un protocole et une action par défaut."
    reponse: vrai
    explication: "L'action par défaut s'applique si aucune règle ne correspond."
    phrase: "Port, protocole, action."
---

## Définition

Un **listener** (écouteur) **attend les connexions sur un port et un protocole** d'un répartiteur, puis les transmet selon ses règles.

## Analogie

Le guichet d'entrée : il est ouvert à un numéro précis et oriente les visiteurs.

## En pratique

```hcl
resource "aws_lb_listener" "http" {
  load_balancer_arn = aws_lb.web.arn
  port              = 80 # port écouté
  protocol          = "HTTP"
  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.web.arn
  }
}
```

## Pièges courants

- Créer le répartiteur sans listener : rien n'est accepté.
- Oublier d'ouvrir le port dans le groupe de sécurité.

## À retenir

- Port, protocole, action.
- Sans lui, rien n'entre.
