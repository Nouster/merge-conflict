---
mot: STUFFING
titre: Credential stuffing
niveau: 1
voir_aussi: [REUTILISER, BRUTEFORCE, MFA]
docs:
  - titre: OWASP – Credential Stuffing Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Le credential stuffing devine les mots de passe un par un."
    reponse: faux
    explication: "Il rejoue des couples déjà volés."
    phrase: "Le credential stuffing rejoue des identifiants volés ailleurs."
  - affirmation: "La double authentification bloque l'essentiel du credential stuffing."
    reponse: vrai
    explication: "Le mot de passe seul ne suffit plus."
    phrase: "La double authentification en bloque l'essentiel."
---

## Définition

Le **credential stuffing** rejoue **en masse**, sur un site, des couples e-mail et mot de passe **volés ailleurs**. Il réussit à cause de la réutilisation. Les parades : double authentification, détection des mots de passe fuités, limitation des tentatives par adresse IP.

## Analogie

Un voleur qui a trouvé un trousseau et l'essaie sur toutes les portes du quartier.

## En pratique

```bash
# Côté serveur : repérer beaucoup d'échecs de connexion depuis une même IP
grep "connexion échouée" app.log | awk '{print $5}' | sort | uniq -c | sort -rn | head
```

## Pièges courants

- Bloquer seulement après 5 échecs sur un compte : l'attaque essaie un compte par IP.
- Laisser des comptes sans double authentification sur un service exposé.

## À retenir

- Le credential stuffing rejoue des identifiants volés ailleurs.
- La double authentification en bloque l'essentiel.
