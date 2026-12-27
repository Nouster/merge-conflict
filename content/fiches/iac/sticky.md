---
mot: STICKY
titre: Session persistante (sticky)
niveau: 2
voir_aussi: [CLOUD, ALB, BETAIL]
docs:
  - titre: "Documentation AWS – Sessions persistantes"
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/sticky-sessions.html
defis:
  - affirmation: "Avec des sessions sticky, la charge reste toujours parfaitement répartie."
    reponse: faux
    explication: "Des clients très actifs peuvent surcharger un serveur."
    phrase: "Croire la charge bien répartie : des clients fidèles à un serveur peuvent le saturer."
  - affirmation: "Une session sticky renvoie un client vers la même machine."
    reponse: vrai
    explication: "Le répartiteur le reconnaît souvent grâce à un cookie."
    phrase: "Sticky : un même client, un même serveur."
---

## Définition

Une session **sticky** fait que le répartiteur de charge **renvoie un client vers le même serveur**. Elle dépanne les applications qui gardent la session en mémoire.

## Analogie

Revenir toujours au même guichet parce que ton dossier y est resté.

## En pratique

```hcl
resource "aws_lb_target_group" "web" {
  port     = 80
  protocol = "HTTP"
  vpc_id   = var.vpc_id
  stickiness {
    type = "lb_cookie"   # cookie posé par le répartiteur
  }
}
```

## Pièges courants

- Croire la charge bien répartie : des clients fidèles à un serveur peuvent le saturer.
- Perdre les sessions quand le serveur est remplacé : mieux vaut les stocker à part.

## À retenir

- Sticky : un même client, un même serveur.
- Utile, mais un service sans état s'en passe.
