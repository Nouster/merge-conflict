---
mot: ACK
titre: Acquitter (ack)
niveau: 3
voir_aussi: [ALERTE, ESCALADE, PAGER]
docs:
  - titre: PagerDuty – Incident acknowledgment
    url: https://support.pagerduty.com/main/docs/incidents
defis:
  - affirmation: "Acquitter une alerte la résout."
    reponse: faux
    explication: "Cela dit seulement « je m'en occupe »."
    phrase: "Acquitter dit « je m'en occupe », sans résoudre."
  - affirmation: "Acquitter arrête l'escalade vers la personne suivante."
    reponse: vrai
    explication: "Quelqu'un a pris la main."
    phrase: "Acquitter arrête l'escalade vers la personne suivante."
---

## Définition

**Acquitter** (ack) une alerte, c'est dire « **je l'ai vue, je m'en occupe** ». L'outil arrête alors de prévenir les personnes suivantes. Le problème, lui, n'est pas encore réglé.

## Analogie

Répondre « j'arrive » quand on vous appelle : vous n'êtes pas encore là.

## En pratique

```bash
# acquitter une alerte Alertmanager depuis la ligne de commande
amtool silence add alertname=PaiementsEnEchec --duration=30m --comment="pris en charge"
```

## Pièges courants

- Acquitter puis oublier : l'alerte reste ouverte sans personne dessus.
- Confondre acquitter et résoudre.

## À retenir

- Acquitter dit « je m'en occupe », sans résoudre.
- Acquitter arrête l'escalade vers la personne suivante.
