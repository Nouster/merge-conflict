---
mot: REUTILISER
titre: Réutiliser un mot de passe
niveau: 1
voir_aussi: [STUFFING, GESTIONNAIRE, MOTDEPASSE]
docs:
  - titre: CNIL – Les conseils de la CNIL pour un bon mot de passe
    url: https://www.cnil.fr/fr/les-conseils-de-la-cnil-pour-un-bon-mot-de-passe
defis:
  - affirmation: "Réutiliser un mot de passe fort ne pose pas de problème."
    reponse: faux
    explication: "Une seule fuite l'expose partout."
    phrase: "Une seule fuite expose tous les comptes qui partagent le mot de passe."
  - affirmation: "La fuite d'un petit site peut ouvrir ta messagerie."
    reponse: vrai
    explication: "Si le mot de passe est le même."
    phrase: "La fuite d'un petit site peut ouvrir ta messagerie."
---

## Définition

**Réutiliser** un mot de passe sur plusieurs sites, c'est lier leur sort : si **un seul** fuit, tous les comptes qui le partagent sont ouverts. Même un mot de passe très fort ne protège pas contre une fuite. La solution : un mot de passe **unique** par site, retenu par un gestionnaire.

## Analogie

Une seule clé pour la maison, la voiture et le bureau : la perdre ouvre tout.

## En pratique

```bash
# Vérifier si un mot de passe a déjà fuité (seuls 5 caractères de l'empreinte partent)
h=$(printf '%s' "$MDP" | sha1sum | tr a-f A-F | cut -c1-40)
curl -s "https://api.pwnedpasswords.com/range/${h:0:5}" | grep -c "${h:5}"
```

## Pièges courants

- Garder le même mot de passe « fort » pour la messagerie et les petits sites.
- Changer seulement un chiffre à la fin d'un site à l'autre.

## À retenir

- Une seule fuite expose tous les comptes qui partagent le mot de passe.
- La fuite d'un petit site peut ouvrir ta messagerie.
