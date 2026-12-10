---
mot: STRIDE
titre: STRIDE
niveau: 3
voir_aussi: [USURPATION, ELEVATION, SURFACE]
docs:
  - titre: "Microsoft – Threat Modeling Tool : STRIDE"
    url: https://learn.microsoft.com/fr-fr/azure/security/develop/threat-modeling-tool-threats
defis:
  - affirmation: "STRIDE classe les menaces par niveau de gravité."
    reponse: faux
    explication: "Il les classe par famille."
    phrase: "STRIDE classe les menaces en six familles."
  - affirmation: "On passe chaque flux d'un schéma au crible des six lettres."
    reponse: vrai
    explication: "Une question par lettre."
    phrase: "On pose les six questions à chaque flux du schéma."
---

## Définition

**STRIDE** est une méthode de Microsoft pour **trouver les menaces** d'un système, en six familles : **S**poofing (usurpation), **T**ampering (altération), **R**epudiation (répudiation), **I**nformation disclosure (fuite d'information), **D**enial of service (déni de service), **E**levation of privilege (élévation de privilèges). On pose les six questions à chaque flux d'un schéma.

## Analogie

Une check-list d'inspection : six questions posées à chaque porte du bâtiment.

## En pratique

```yaml
# Fiche de menaces pour le flux « navigateur → API de paiement »
flux: navigateur -> api-paiement
S: vol de session                -> cookie HttpOnly, Secure, SameSite
T: montant modifié en route      -> TLS, montant recalculé côté serveur
R: client qui nie avoir payé     -> journal signé des paiements
I: numéro de carte dans les logs -> masquage
D: rafale de requêtes            -> limitation de débit
E: paiement validé par un client -> contrôle de rôle côté serveur
```

## Pièges courants

- Lister les six familles une fois pour tout le système au lieu de chaque flux.
- Confondre STRIDE (trouver les menaces) et une note de gravité.

## À retenir

- STRIDE classe les menaces en six familles.
- On pose les six questions à chaque flux du schéma.
