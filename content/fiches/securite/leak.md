---
mot: LEAK
titre: "Fuite de données"
niveau: 1
voir_aussi: [DATA, BREACH, EXFILTRATE]
docs:
  - titre: CNIL – Les grands principes de la protection des données
    url: https://www.cnil.fr/fr/passer-laction/les-grands-principes-de-la-protection-des-donnees
defis:
  - affirmation: "Supprimer le fichier en ligne annule la fuite."
    reponse: faux
    explication: "Des copies peuvent déjà exister."
    phrase: "Un secret qui a fuité doit être changé."
  - affirmation: "Une violation de données est notifiée sous 72 heures quand elle présente un risque."
    reponse: vrai
    explication: "Le RGPD l'exige."
    phrase: "Une violation de données personnelles peut devoir être notifiée à la CNIL."
---

## Définition

Une **leak** (fuite) est la **divulgation de données hors de leur cercle autorisé**, par erreur ou par attaque. Les informations circulent ensuite sans contrôle.

## Analogie

Une enveloppe confidentielle tombée dans la rue et photocopiée.

## En pratique

```bash
# Vérifier qu'aucun secret n'est suivi par Git
git ls-files | grep -Ei "\.env|\.pem" || echo "rien trouvé"
```

## Pièges courants

- Supprimer un secret publié sans le changer.
- Croire qu'une fuite ancienne n'a plus d'effet.

## À retenir

- Un secret qui a fuité doit être changé.
- Une violation de données personnelles peut devoir être notifiée à la CNIL.
