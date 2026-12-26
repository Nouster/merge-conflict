---
mot: MTR
titre: "Traceroute continu"
niveau: 3
voir_aussi: [DIG]
docs:
  - titre: "Projet MTR (documentation)"
    url: https://www.bitwizard.nl/mtr/
defis:
  - affirmation: "MTR envoie des sondes à chaque saut et affiche la latence et la perte de paquets."
    reponse: vrai
    explication: "Le texte de la fiche le dit : MTR envoie des sondes à chaque saut et affiche la latence et la perte de paquets."
    phrase: "MTR envoie des sondes à chaque saut et affiche la latence et la perte de paquets."
  - affirmation: "MTR ne mesure que le temps de réponse de la destination finale."
    reponse: faux
    explication: "Il mesure aussi chaque saut, avec la perte et les moyennes."
    phrase: "Confondre MTR et un simple traceroute : MTR répète les mesures et affiche des moyennes."
---

## Définition

**MTR** combine `traceroute` et `ping` : il envoie des sondes à chaque saut du chemin réseau et affiche, pour chacun, la latence et la perte. Il rafraîchit ses statistiques en continu, ce qui aide à repérer un saut instable.

## Analogie

Un contrôle à chaque péage d'une autoroute, avec le temps d'attente à chacun.

## En pratique

```text
                             Loss%   Snt   Last   Avg  Best  Wrst
 1. 192.168.1.1               0.0%    10    1.2   1.4   0.9   2.1
 3. ???                     100.0    10    0.0   0.0   0.0   0.0
```

## Pièges courants

- Lire une perte de 100 % sur un saut intermédiaire comme une panne : certains routeurs ne répondent pas aux sondes, seule la fin compte.
- Confondre MTR et un simple traceroute : MTR répète les mesures et affiche des moyennes.

## À retenir

- MTR envoie des sondes à chaque saut et affiche la latence et la perte de paquets.
- La perte sur le dernier saut compte plus que la perte sur un saut intermédiaire sans réponse.
