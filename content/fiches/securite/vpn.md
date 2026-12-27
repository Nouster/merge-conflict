---
mot: VPN
titre: "VPN"
niveau: 1
voir_aussi: [TLS, WIFI, HOTSPOT]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Un VPN protège contre tous les logiciels malveillants."
    reponse: faux
    explication: "Il ne fait que protéger le transport."
    phrase: "Un VPN chiffre le trajet jusqu'au serveur VPN."
  - affirmation: "Il faut faire confiance à l'opérateur du VPN."
    reponse: vrai
    explication: "Il voit où vont les connexions."
    phrase: "Le fournisseur du VPN voit le trafic qui sort du tunnel."
---

## Définition

Un **VPN** (réseau privé virtuel) crée un **tunnel chiffré** entre un appareil et un réseau distant. Il protège le trajet, pas les sites visités ni l'appareil.

## Analogie

Un tunnel opaque entre chez vous et le bureau.

## En pratique

```bash
# Démarrer un tunnel WireGuard déjà configuré
sudo wg-quick up wg0
```

## Pièges courants

- Croire qu'un VPN rend anonyme ou bloque les virus.
- Utiliser un VPN gratuit inconnu qui voit tout le trafic.

## À retenir

- Un VPN chiffre le trajet jusqu'au serveur VPN.
- Le fournisseur du VPN voit le trafic qui sort du tunnel.
