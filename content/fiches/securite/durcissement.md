---
mot: DURCISSEMENT
titre: Durcissement
niveau: 3
voir_aussi: [SURFACE, MINIMISER, PAREFEU]
docs:
  - titre: ANSSI – Recommandations de configuration d'un système GNU/Linux
    url: https://cyber.gouv.fr/publications/recommandations-de-securite-relatives-un-systeme-gnulinux
defis:
  - affirmation: "Durcir un serveur, c'est surtout ajouter des logiciels de sécurité."
    reponse: faux
    explication: "C'est surtout retirer et restreindre."
    phrase: "Durcir, c'est surtout retirer et restreindre."
  - affirmation: "Les guides CIS listent des réglages de durcissement vérifiables."
    reponse: vrai
    explication: "Un par un."
    phrase: "Les guides CIS et ANSSI listent des réglages vérifiables."
---

## Définition

Le **durcissement** réduit la **surface d'attaque** d'un système : **retirer** ce qui ne sert pas, **fermer** les ports, **restreindre** droits et options, cacher les détails internes. Les guides de l'ANSSI et les **CIS Benchmarks** listent des réglages précis et vérifiables.

## Analogie

Barricader une maison avant une tempête : volets fermés, objets rentrés, rien qui dépasse.

## En pratique

```bash
sudo systemctl disable --now cups avahi-daemon   # services inutiles sur un serveur
sudo sed -i 's/^#\?PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config
```

## Pièges courants

- Empiler des outils de sécurité sans retirer ce qui est inutile.
- Durcir une fois, puis laisser les réglages dériver sans contrôle.

## À retenir

- Durcir, c'est surtout retirer et restreindre.
- Les guides CIS et ANSSI listent des réglages vérifiables.
