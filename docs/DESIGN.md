# Design System — MonLot (référence)

MonLot applique le design system SCI-App (voir sci-app/docs/DESIGN.md). Résumé des tokens :

## Couleurs
- Fond principal : #121212 — Cartes : #1E1E1E — Surfaces secondaires/inputs : #2A2A2A — Bordures : #3A3A3A
- Texte : #FFFFFF (titres, chiffres) / #B0B0B0 (courant) / #808080 (légendes)
- Accent principal : #FF6B35 (boutons primaires, focus, étape active) — hover : #E85A28
- Accent secondaire : #2C3E50 (en-têtes de tableau)
- Statuts : vert #28A745 (résolu, payé) — orange #FFC107 (en cours, à planifier) — rouge #DC3545 (urgent, impayé)

## Typographie
- Police : 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif (stack système)
- Titre de page 24 px / 700 — Titre de carte 17 px / 600 — Corps 14 px / 400 — Libellés 12 px — Badges 11 px / 600
- Chiffres en tabular-nums, interligne 1.5, alignement à gauche

## Formes
- Rayon 12 px (cartes, boutons), 8 px (badges, inputs) — Ombre 0 4px 12px rgba(0,0,0,.3) — Transition all .3s ease
- Grille : 4 colonnes desktop → 1 mobile, gap 16 px — Padding 16 px cartes, 24 px page

## Boutons
- Primaire : fond #FF6B35, texte blanc, 12 px rayon, 40 px hauteur
- Secondaire : transparent, bordure #3A3A3A, texte #B0B0B0
- Focus visible : contour 2 px #FF6B35 ; désactivé : opacité 0.4

## Composants MonLot
- Barre de progression 3 points (accès → formulaire → confirmation)
- Chips de catégorie (sélection unique, orange actif)
- Niveaux d'urgence avec point coloré (rouge/orange/vert)
- Zone photo pointillée avec capture="environment" sur mobile
- Timeline de suivi d'intervention : points colorés par statut + dates

## Ton
- Factuel, aucune motivation, aucun emoji décoratif. Dates JJ/MM/AAAA, montants français (aucun montant dans cette app).
