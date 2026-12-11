---
mot: KILLCHAIN
titre: Kill chain
niveau: 3
voir_aussi: [VECTEUR, LATERAL, EXFILTRER]
docs:
  - titre: MITRE ATT&CK
    url: https://attack.mitre.org/
defis:
  - affirmation: "Il faut bloquer chaque étape de la kill chain pour arrêter une attaque."
    reponse: faux
    explication: "Casser un seul maillon suffit."
    phrase: "Casser un seul maillon arrête l'attaque."
  - affirmation: "MITRE ATT&CK détaille les techniques de chaque étape."
    reponse: vrai
    explication: "Des centaines, observées en vrai."
    phrase: "MITRE ATT&CK détaille les techniques de chaque étape."
---

## Définition

La **kill chain** découpe une attaque en **étapes** successives : reconnaissance, préparation, livraison, exploitation, installation, commande à distance, action. Casser **un seul maillon** arrête l'attaque. **MITRE ATT&CK** détaille les techniques réelles de chaque étape.

## Analogie

Les maillons d'une chaîne de vélo : un seul cassé, et plus rien n'avance.

## En pratique

```yaml
etapes:
  reconnaissance: annuaire LinkedIn des employés
  livraison: e-mail piégé
  exploitation: macro malveillante
  commande_a_distance: connexion HTTPS vers 203.0.113.66   # bloquée : l'attaque s'arrête
```

## Pièges courants

- Ne surveiller que la première étape (la livraison).
- Croire qu'une attaque détectée tard est forcément perdue : on peut encore casser un maillon.

## À retenir

- Casser un seul maillon arrête l'attaque.
- MITRE ATT&CK détaille les techniques de chaque étape.
