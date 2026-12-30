---
mot: VOLUME
titre: Volume
niveau: 1
voir_aussi: [CLOUD, STORAGE]
docs:
  - titre: Documentation d'AWS – Volumes EBS
    url: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html
defis:
  - affirmation: "Un volume EBS disparaît toujours avec sa machine."
    reponse: faux
    explication: "Selon le réglage, il est conservé après la suppression."
    phrase: "Détruire la machine et oublier le disque, toujours facturé."
  - affirmation: "Un volume peut être attaché à une machine virtuelle."
    reponse: vrai
    explication: "Elle le voit comme un disque."
    phrase: "Un volume est un disque qu'on attache."
---

## Définition

Un **volume** est un **disque virtuel** qu'on **attache** à une machine. Ses données peuvent lui survivre.

## Analogie

Un disque dur externe qu'on branche et débranche.

## En pratique

```hcl
resource "aws_ebs_volume" "donnees" {
  availability_zone = "eu-west-3a"
  size              = 20   # en Gio
}
```

## Pièges courants

- Détruire la machine et oublier le disque, toujours facturé.
- Oublier les volumes orphelins, qui coûtent.

## À retenir

- Un volume est un disque qu'on attache.
- Il peut survivre à la machine.
