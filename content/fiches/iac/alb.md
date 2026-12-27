---
mot: ALB
titre: ALB
niveau: 2
voir_aussi: [LISTENER, TCP, ROUTE]
docs:
  - titre: Documentation d'AWS – Application Load Balancer
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html
defis:
  - affirmation: "Un ALB répartit du trafic TCP quelconque."
    reponse: faux
    explication: "Il travaille en HTTP et HTTPS ; pour TCP, c'est le NLB."
    phrase: "Le choisir pour du TCP brut : il faut un NLB."
  - affirmation: "Un ALB peut router selon le chemin de l'URL."
    reponse: vrai
    explication: "Il lit la requête HTTP (couche 7)."
    phrase: "Il comprend HTTP."
---

## Définition

Un **ALB** (Application Load Balancer) **répartit les requêtes HTTP** entre plusieurs cibles, en lisant leur contenu (couche 7).

## Analogie

Un réceptionniste qui lit le motif de la visite avant d'orienter.

## En pratique

```hcl
resource "aws_lb" "web" {
  name               = "web"
  load_balancer_type = "application" # ALB
  subnets            = [aws_subnet.a.id, aws_subnet.b.id]
}
```

## Pièges courants

- Le choisir pour du TCP brut : il faut un NLB.
- Ne donner qu'une zone de disponibilité : il en faut deux.

## À retenir

- Il comprend HTTP.
- HTTP et HTTPS, couche 7.
