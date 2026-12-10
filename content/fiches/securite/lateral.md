---
mot: LATERAL
titre: Mouvement latéral
niveau: 3
voir_aussi: [CLOISONNER, PRIVILEGE, SIEM]
docs:
  - titre: MITRE ATT&CK – Lateral Movement
    url: https://attack.mitre.org/tactics/TA0008/
defis:
  - affirmation: "Une fois un poste compromis, l'attaquant a déjà atteint son but."
    reponse: faux
    explication: "Il rebondit vers les machines utiles."
    phrase: "L'attaquant rebondit vers les machines utiles."
  - affirmation: "Le cloisonnement du réseau freine le mouvement latéral."
    reponse: vrai
    explication: "Chaque saut devient plus difficile."
    phrase: "Le cloisonnement freine le mouvement latéral."
---

## Définition

Le **mouvement latéral** est la phase où l'attaquant **rebondit** d'une machine compromise vers d'autres, en réutilisant des identifiants volés, des partages réseau ou des outils d'administration. Il cherche les serveurs utiles et les comptes à hauts droits. Le **cloisonnement** et des comptes d'administration séparés le freinent.

## Analogie

Un cambrioleur qui entre par le garage, puis passe dans la maison par la porte intérieure.

## En pratique

```bash
# Repérer des connexions SSH entre serveurs qui ne se parlent jamais d'habitude
grep "Accepted" /var/log/auth.log | awk '{print $11}' | sort | uniq -c
```

## Pièges courants

- Laisser tous les postes se connecter à tous les serveurs.
- Utiliser le même compte administrateur local sur toutes les machines.

## À retenir

- L'attaquant rebondit vers les machines utiles.
- Le cloisonnement freine le mouvement latéral.
