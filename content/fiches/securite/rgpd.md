---
mot: RGPD
titre: RGPD
niveau: 1
voir_aussi: [CNIL, CONSENTEMENT, MINIMISER]
docs:
  - titre: CNIL – Le RGPD
    url: https://www.cnil.fr/fr/reglement-europeen-protection-donnees
defis:
  - affirmation: "Le RGPD ne s'applique qu'aux entreprises européennes."
    reponse: faux
    explication: "Il vise toute entreprise qui traite des données de résidents européens."
    phrase: "Le RGPD vise toute entreprise qui traite des données de résidents européens."
  - affirmation: "Une adresse IP peut être une donnée personnelle."
    reponse: vrai
    explication: "Elle permet de remonter à quelqu'un."
    phrase: "Une adresse IP peut être une donnée personnelle."
---

## Définition

Le **RGPD** (Règlement général sur la protection des données), en vigueur depuis **2018**, encadre l'usage des **données personnelles** dans l'Union européenne. Il donne des droits aux personnes (accès, effacement, opposition…) et des obligations à ceux qui traitent les données.

## Analogie

Le code de la route des données personnelles.

## En pratique

```sql
-- Registre des traitements : qui, quoi, pourquoi, combien de temps
CREATE TABLE registre (traitement TEXT, donnees TEXT, finalite TEXT, duree_mois INT);
INSERT INTO registre VALUES ('newsletter', 'email', 'envoi de nouvelles', 36);
```

## Pièges courants

- Croire qu'une entreprise hors d'Europe y échappe.
- Penser qu'une adresse IP ou un identifiant de cookie ne sont pas des données personnelles.

## À retenir

- Le RGPD vise toute entreprise qui traite des données de résidents européens.
- Une adresse IP peut être une donnée personnelle.
