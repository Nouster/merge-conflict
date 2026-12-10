---
mot: LDAP
titre: Injection LDAP
niveau: 2
voir_aussi: [ECHAPPER, ASSAINIR, SQLI]
docs:
  - titre: OWASP – LDAP Injection Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/LDAP_Injection_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Les annuaires LDAP ne sont pas concernés par les injections."
    reponse: faux
    explication: "Leurs filtres de recherche le sont."
    phrase: "Les filtres LDAP s'injectent comme du SQL."
  - affirmation: "Il faut échapper `*`, `(`, `)` et `\\` dans un filtre LDAP."
    reponse: vrai
    explication: "Ils ont un sens spécial."
    phrase: "On échappe `*`, `(`, `)` et `\\` dans une saisie."
---

## Définition

**LDAP** est le protocole des **annuaires** d'entreprise (Active Directory, OpenLDAP). Ses filtres de recherche, comme `(uid=lea)`, se construisent souvent avec une saisie. Sans échappement, `*` ou `)(` changent le filtre : on peut lister tous les comptes ou contourner une connexion.

## Analogie

Demander « la fiche de Léa » et recevoir tout le classeur parce qu'on a écrit « Léa, ou n'importe qui ».

## En pratique

```bash
# Saisie « * » collée dans le filtre : tout l'annuaire répond
ldapsearch -x -b "dc=exemple,dc=fr" "(uid=*)" cn
```

## Pièges courants

- Construire un filtre LDAP par simple concaténation.
- Oublier d'échapper `*` dans une recherche par nom.

## À retenir

- Les filtres LDAP s'injectent comme du SQL.
- On échappe `*`, `(`, `)` et `\` dans une saisie.
