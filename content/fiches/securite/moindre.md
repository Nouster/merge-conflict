---
mot: MOINDRE
titre: Moindre privilège
niveau: 2
voir_aussi: [PRIVILEGE, CLOISONNER, ROLE]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Donner tous les droits évite les blocages et ne présente pas de risque."
    reponse: faux
    explication: "Un compte volé ferait alors tout."
    phrase: "Chacun n'a que les droits nécessaires à sa tâche."
  - affirmation: "Un compte de service n'a que les droits de sa tâche."
    reponse: vrai
    explication: "Lecture seule s'il ne fait que lire."
    phrase: "Un compte volé fait alors moins de dégâts."
---

## Définition

Le principe du **moindre privilège** donne à chaque personne, programme ou compte **seulement les droits nécessaires** à sa tâche, et pas plus. Si le compte est volé ou le programme piraté, les dégâts restent **limités**.

## Analogie

Une clé de boîte aux lettres pour le facteur, pas la clé de la maison.

## En pratique

```bash
# Un compte système dédié à l'appli : pas de shell, pas de droits d'administration
sudo useradd --system --no-create-home --shell /usr/sbin/nologin appli
sudo chown appli: /srv/appli/donnees   # il ne possède que son propre dossier
```

## Pièges courants

- Utiliser le compte administrateur de la base pour l'application.
- Garder les droits d'un ancien projet « au cas où ».

## À retenir

- Chacun n'a que les droits nécessaires à sa tâche.
- Un compte volé fait alors moins de dégâts.
