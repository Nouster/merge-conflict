---
mot: GOSSIP
titre: Gossip protocol
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Gossip protocol
  url: https://en.wikipedia.org/wiki/Gossip_protocol
defis:
- affirmation: Chaque nœud transmet ses informations à quelques pairs, qui les relaient à leur tour.
  reponse: vrai
  explication: La diffusion se fait de proche en proche.
  phrase: La diffusion se fait de proche en proche.
- affirmation: Une information envoyée par gossip atteint tous les nœuds au même instant.
  reponse: faux
  explication: Accepter un court délai avant que tous soient à jour.
  phrase: 'Attendre une diffusion instantanée : accepter un court délai avant que tous soient à jour.'
---

## Définition

Dans un protocole gossip, **chaque nœud échange régulièrement ses informations avec quelques voisins tirés au hasard**. Tout le cluster finit informé sans point central, même si des nœuds tombent.

## Analogie

Une nouvelle qui fait le tour du bureau, chacun la répétant à deux collègues.

## En pratique

```text
tour 1 : A -> C        # chacun choisit un voisin au hasard
tour 2 : A -> B, C -> E
tour 3 : A, B, C, E informent les autres
résultat : tous les nœuds sont informés
```

## Pièges courants

- Attendre une diffusion instantanée : accepter un court délai avant que tous soient à jour.
- Désigner un nœud central pour tout relayer : laisser chaque nœud diffuser à des pairs.

## À retenir

- La diffusion se fait de proche en proche.
- La cohérence obtenue est à terme.
