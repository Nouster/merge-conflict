---
mot: DICTIONNAIRE
titre: Attaque par dictionnaire
niveau: 1
voir_aussi: [BRUTEFORCE, MOTDEPASSE, HACHAGE]
docs:
  - titre: OWASP – Password Storage Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
defis:
  - affirmation: "Remplacer `a` par `@` met un mot à l'abri d'une attaque par dictionnaire."
    reponse: faux
    explication: "Les outils testent ces variantes."
    phrase: "Les outils testent aussi les variantes habituelles."
  - affirmation: "Une attaque par dictionnaire essaie d'abord les mots de passe les plus courants."
    reponse: vrai
    explication: "Tirés des fuites passées."
    phrase: "Une attaque par dictionnaire essaie d'abord les mots de passe courants et fuités."
---

## Définition

Une **attaque par dictionnaire** essaie une **liste** de mots de passe probables : mots courants, prénoms, mots de passe issus des **fuites** passées. Les outils ajoutent les variantes habituelles (`Soleil2024!`, `p@ssw0rd`). C'est bien plus rapide que d'essayer toutes les combinaisons.

## Analogie

Un cambrioleur qui essaie d'abord la clé sous le paillasson et dans le pot de fleurs.

## En pratique

```bash
# Vérifier si un mot apparaît dans une liste de mots de passe fuités
grep -qx "soleil2024" rockyou.txt && echo "trouvé dans la liste"
```

## Pièges courants

- Prendre un mot du dictionnaire avec une majuscule et un chiffre au bout.
- Croire que les substitutions `a`→`@`, `o`→`0` trompent les outils.

## À retenir

- Une attaque par dictionnaire essaie d'abord les mots de passe courants et fuités.
- Les outils testent aussi les variantes habituelles.
