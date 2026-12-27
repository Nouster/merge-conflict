---
mot: HSM
titre: "HSM (module matériel de sécurité)"
niveau: 3
voir_aussi: [VAULT, PRIVATEKEY, KMS]
docs:
  - titre: "OWASP – Key Management"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html
defis:
  - affirmation: "Un HSM exporte librement ses clés privées en clair."
    reponse: faux
    explication: "Son rôle est de les garder à l'intérieur."
    phrase: "Les clés ne sortent pas du HSM."
  - affirmation: "Un HSM exécute les opérations de chiffrement à l'intérieur du boîtier."
    reponse: vrai
    explication: "L'application demande, le HSM calcule."
    phrase: "Le HSM signe sans livrer la clé."
---

## Définition

Un **HSM** (*Hardware Security Module*) est un **matériel inviolable qui garde les clés** et fait les calculs à l'intérieur. L'application demande une signature **sans jamais voir la clé**.

## Analogie

Un notaire enfermé dans un coffre : on lui glisse le document, il le signe, le sceau ne sort pas.

## En pratique

```bash
# lister les objets d'un token PKCS#11 (ici SoftHSM, pour les tests)
pkcs11-tool --module /usr/lib/softhsm/libsofthsm2.so --login --list-objects
```

## Pièges courants

- Protéger la clé mais laisser n'importe qui demander des signatures.
- Ne prévoir aucune sauvegarde de secours.

## À retenir

- Les clés ne sortent pas du HSM.
- Le HSM signe sans livrer la clé.
- La clé reste dans le matériel.
