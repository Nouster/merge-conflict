---
mot: TYPOSQUAT
titre: Typosquatting de paquets
niveau: 3
voir_aussi: [CONFUSION, MIROIR, LOCKFILE]
docs:
  - titre: OpenSSF – Typosquatting
    url: https://openssf.org/
defis:
  - affirmation: "Les registres publics vérifient chaque nouveau paquet à la main."
    reponse: faux
    explication: "Ils en reçoivent des milliers par jour."
    phrase: "Copier la commande depuis la doc officielle évite le typosquatting."
  - affirmation: "Copier la commande d'installation depuis la doc officielle évite le typosquatting."
    reponse: vrai
    explication: "On ne tape pas le nom de mémoire."
    phrase: "Les registres ne vérifient pas chaque paquet à la main."
---

## Définition

Le **typosquatting** de paquets publie un paquet malveillant sous un nom **presque identique** à un paquet connu : `reqeusts` au lieu de `requests`, `lodash-utils` au lieu de `lodash`. Il compte sur une **faute de frappe** ou une confusion. Une fois installé, il s'exécute souvent dès l'installation.

## Analogie

Un faux magasin « Carrefur » qui attend les clients distraits.

## En pratique

```bash
pip install reqeusts    # faute de frappe : paquet piégé
pip install requests    # le vrai
```

## Pièges courants

- Taper un nom de paquet de mémoire au lieu de le copier depuis la doc officielle.
- Installer un paquet inconnu suggéré par un forum ou une IA sans vérifier sa popularité et son auteur.

## À retenir

- Copier la commande depuis la doc officielle évite le typosquatting.
- Les registres ne vérifient pas chaque paquet à la main.
