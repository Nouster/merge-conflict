---
mot: LEADER
titre: Leader
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Leader
  url: https://learn.microsoft.com/en-us/azure/architecture/patterns/leader-election
defis:
- affirmation: Quand le leader tombe, les autres nœuds peuvent en élire un nouveau.
  reponse: vrai
  explication: Un leader est élu et peut être remplacé.
  phrase: Un leader est élu et peut être remplacé.
- affirmation: Un leader élu le reste pour toujours, même en panne.
  reponse: faux
  explication: Prévoir son remplacement par une nouvelle élection.
  phrase: 'Croire qu''un leader l''est pour toujours : prévoir son remplacement par une nouvelle élection.'
---

## Définition

Le leader est **le nœud élu pour coordonner les autres**, souvent le seul à accepter les écritures. Un unique décideur évite que des répliques prennent des décisions contradictoires.

## Analogie

Le capitaine d'une équipe, remplacé par un vote dès qu'il quitte le terrain.

## En pratique

```text
nœud A : leader (mandat 4)
nœud B : suiveur
nœud C : suiveur
A ne répond plus
B obtient 2 voix sur 3   # nouvelle élection
nœud B : leader (mandat 5)
```

## Pièges courants

- Croire qu'un leader l'est pour toujours : prévoir son remplacement par une nouvelle élection.
- Laisser un ancien leader écrire après son remplacement : rejeter les écritures d'un mandat périmé.

## À retenir

- Un leader est élu et peut être remplacé.
- Il coordonne les écritures du groupe.
