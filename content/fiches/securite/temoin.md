---
mot: TEMOIN
titre: Indicateur de compromission
niveau: 3
voir_aussi: [SIEM, HONEYPOT, FORENSIQUE]
docs:
  - titre: MITRE ATT&CK
    url: https://attack.mitre.org/
defis:
  - affirmation: "Un indicateur de compromission ne sert qu'à l'entreprise qui l'a trouvé."
    reponse: faux
    explication: "On les partage."
    phrase: "On partage les indicateurs de compromission."
  - affirmation: "Une adresse IP de serveur de commande est un indicateur de compromission."
    reponse: vrai
    explication: "On peut la chercher ailleurs."
    phrase: "Une adresse de serveur de commande en est un."
---

## Définition

Un **indicateur de compromission** (IoC) est une **trace** qui atteste le passage d'un attaquant : adresse IP, nom de domaine, empreinte d'un fichier, clé de registre. On les **partage** entre entreprises et on les cherche dans ses propres journaux pour savoir si l'on est touché aussi.

## Analogie

Une empreinte de chaussure relevée sur une scène et comparée dans d'autres maisons.

## En pratique

```bash
# Chercher une empreinte de fichier malveillant connue sur un serveur
find / -type f -size -5M -exec sha256sum {} + 2>/dev/null | grep -i "9f86d081884c7d65"
```

## Pièges courants

- Garder ses indicateurs pour soi.
- Chercher seulement les indicateurs d'hier : ils changent vite.

## À retenir

- On partage les indicateurs de compromission.
- Une adresse de serveur de commande en est un.
