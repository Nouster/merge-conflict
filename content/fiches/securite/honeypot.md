---
mot: HONEYPOT
titre: Pot de miel
niveau: 3
voir_aussi: [TEMOIN, SIEM, LATERAL]
docs:
  - titre: Wikipédia – Honeypot
    url: https://fr.wikipedia.org/wiki/Honeypot
defis:
  - affirmation: "Un honeypot génère beaucoup de fausses alertes."
    reponse: faux
    explication: "Personne n'a de raison légitime d'y toucher."
    phrase: "Toute interaction avec un pot de miel est suspecte."
  - affirmation: "Un faux compte jamais utilisé peut servir de pot de miel."
    reponse: vrai
    explication: "Une connexion dessus est suspecte."
    phrase: "Un faux compte jamais utilisé peut servir d'appât."
---

## Définition

Un **honeypot** (pot de miel) est un **appât** : un faux serveur, un faux fichier, un faux compte. Personne n'a de raison légitime d'y toucher, donc **toute** interaction est suspecte : une alerte presque sans faux positif. Il aide aussi à observer les techniques des attaquants.

## Analogie

Un faux portefeuille laissé en évidence, avec un traceur dedans.

## En pratique

```bash
# Un faux fichier d'identifiants : toute lecture déclenche une alerte
echo "aws_access_key_id = AKIAFAUXFAUXFAUX" > /srv/partage/identifiants.txt
sudo auditctl -w /srv/partage/identifiants.txt -p r -k pot_de_miel
```

## Pièges courants

- Mettre de vraies données dans le pot de miel.
- Installer un honeypot sans personne pour lire ses alertes.

## À retenir

- Toute interaction avec un pot de miel est suspecte.
- Un faux compte jamais utilisé peut servir d'appât.
