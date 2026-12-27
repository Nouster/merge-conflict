---
mot: EXFILTRATE
titre: Exfiltration de données
niveau: 3
voir_aussi: [LATERAL, CANARY, SIEM]
docs:
  - titre: MITRE ATT&CK – Exfiltration
    url: https://attack.mitre.org/tactics/TA0010/
defis:
  - affirmation: "L'exfiltration se fait toujours par un gros transfert visible."
    reponse: faux
    explication: "Elle peut être lente et cachée."
    phrase: "Une exfiltration peut être lente et cachée."
  - affirmation: "Un gros envoi nocturne vers une destination inhabituelle est un signal d'exfiltration."
    reponse: vrai
    explication: "À surveiller."
    phrase: "Un gros envoi inhabituel est un signal à surveiller."
---

## Définition

**Exfiltrer**, c'est **sortir** des données volées du réseau de la victime : par HTTPS vers un service de stockage, par DNS, par petits morceaux pour passer inaperçu. Les rançongiciels modernes exfiltrent **avant** de chiffrer, pour menacer de publier.

## Analogie

Un employé qui sort des documents un par un dans sa sacoche, chaque soir.

## En pratique

```bash
# Repérer les plus gros volumes sortants par destination dans les journaux du proxy
awk '{s[$3]+=$10} END {for (d in s) print s[d], d}' proxy.log | sort -rn | head
```

## Pièges courants

- Surveiller ce qui entre sans regarder ce qui sort.
- Croire qu'une sauvegarde protège d'une exfiltration : elle protège des données perdues, pas volées.

## À retenir

- Une exfiltration peut être lente et cachée.
- Un gros envoi inhabituel est un signal à surveiller.
