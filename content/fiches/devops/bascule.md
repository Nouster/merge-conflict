---
mot: BASCULE
titre: Bascule (switch)
niveau: 2
voir_aussi: [BLUEGREEN, ROLLBACK, DEPLOIEMENT]
docs:
  - titre: Martin Fowler – BlueGreenDeployment
    url: https://martinfowler.com/bliki/BlueGreenDeployment.html
defis:
  - affirmation: "Une bascule ne peut pas être annulée."
    reponse: faux
    explication: "On rebascule vers l'ancienne cible."
    phrase: "Une bascule s'annule en rebasculant vers l'ancienne cible."
  - affirmation: "La bascule se fait souvent au niveau du répartiteur de charge."
    reponse: vrai
    explication: "Il change de cible."
    phrase: "La bascule se fait souvent au niveau du répartiteur de charge."
---

## Définition

La **bascule** est le moment où le **trafic passe** d'une cible à une autre : de l'ancienne version à la nouvelle, ou du site principal au site de secours. Elle se fait au répartiteur ou au DNS.

## Analogie

L'aiguillage d'un train : un levier, et la voie change.

## En pratique

```bash
# nginx : on change la cible, puis on recharge sans couper
sed -i 's/server bleu:8080/server vert:8080/' /etc/nginx/conf.d/boutique.conf
nginx -s reload
```

## Pièges courants

- Basculer par DNS sans penser aux caches : certains clients gardent l'ancienne adresse.
- Basculer sans test de fumée sur la nouvelle cible.

## À retenir

- La bascule se fait souvent au niveau du répartiteur de charge.
- Une bascule s'annule en rebasculant vers l'ancienne cible.
