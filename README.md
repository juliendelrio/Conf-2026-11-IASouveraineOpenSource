# Une plateforme IA à la demande, 100 % souveraine, avec des outils open source : du GPU local au cloud français

Slides de la conférence de Julien Del Rio au [Capitole du Libre 2026](https://capitoledulibre.org/programme/talk/LSBRQY/) — samedi 14 novembre 2026, 15h00, salle A202.

- **En ligne** : https://juliendelrio.github.io/Conf-2026-11-IASouveraineOpenSource/
- **Hors ligne** : `out/slides.pptx`, généré via `npm run pptx`
- **Édition DevFest Toulouse 2026** (jeudi 19 novembre 2026, 12h00, salle Agora) : https://juliendelrio.github.io/Conf-2026-11-IASouveraineOpenSource/?edition=devfest, et `npm run pptx -- devfest` pour le PPTX (`out/slides-devfest.pptx`)
- **Édition AIDD** (vendredi 18 décembre 2026, en live pour la communauté AI-Driven Dev, 30 minutes) : https://juliendelrio.github.io/Conf-2026-11-IASouveraineOpenSource/?edition=aidd, et `npm run pptx -- aidd` pour le PPTX (`out/slides-aidd.pptx`)
- **En vidéo** : la conférence donnée au DevFest Toulouse 2026, sur la chaîne YouTube GDG France : https://www.youtube.com/watch?v=6li9EixDRbY (elle y porte l'ancien titre, « 100 % open source : du GPU local au cloud souverain »)

## Stack

Slides animées en React avec [Remotion](https://www.remotion.dev/), présentées dans le navigateur via `@remotion/player` (Vite), déployées sur GitHub Pages. Une version PPTX de secours est générée à partir d'une image par slide.

## Utilisation

```bash
npm install
npm run dev      # présentation dans le navigateur
npm run studio   # Remotion Studio pour concevoir les slides
npm run build    # build de production (dist/)
npm run pptx     # PPTX hors ligne (out/slides.pptx)
```

Navigation : `→` / `Espace` / `PageDown` pour avancer, `←` / `PageUp` pour reculer, `Début` / `Fin`, `f` pour le plein écran.

## Licence

Voir [LICENSE](LICENSE).
