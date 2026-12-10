---
mot: ATTAQUANT
titre: Profil d'attaquant
niveau: 3
voir_aussi: [SURFACE, ACTIF, RISQUE]
docs:
  - titre: OWASP – Threat Modeling Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
defis:
  - affirmation: "On modélise un seul attaquant tout-puissant."
    reponse: faux
    explication: "Plusieurs profils, aux moyens différents."
    phrase: "On modélise plusieurs profils d'attaquants."
  - affirmation: "Un employé mécontent est un profil d'attaquant à considérer."
    reponse: vrai
    explication: "Il est déjà à l'intérieur."
    phrase: "Un employé mécontent est déjà à l'intérieur."
---

## Définition

Modéliser l'**attaquant**, c'est décrire **qui** pourrait nuire, avec **quels moyens** et **quelles motivations** : un curieux, un fraudeur, un concurrent, un employé mécontent, un État. Le profil change les menaces plausibles et les défenses raisonnables.

## Analogie

Protéger un vélo contre un passant opportuniste ou contre un voleur équipé d'une disqueuse : pas le même antivol.

## En pratique

```yaml
attaquants:
  - profil: fraudeur
    moyens: scripts, comptes jetables
    but: utiliser des codes promo sans limite
  - profil: employe_mecontent
    moyens: accès interne légitime
    but: exporter le fichier clients
```

## Pièges courants

- N'imaginer que des pirates extérieurs et oublier les accès internes.
- Défendre contre un État quand le vrai risque est un fraudeur.

## À retenir

- On modélise plusieurs profils d'attaquants.
- Un employé mécontent est déjà à l'intérieur.
