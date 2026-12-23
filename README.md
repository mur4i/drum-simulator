# Quebra Baqueta

Simulador de bateria em 3D no navegador. Você senta na bateria, a banda toca do lado e a arena está cheia.
O som é de uma bateria de verdade, gravada batida por batida.

**Jogar agora:** https://mur4i.github.io/drum-simulator/

## Rodar

```
node serve.mjs . 8125
```

Abre `http://127.0.0.1:8125`. Não tem instalação nem build. Precisa de WebGL 2 e, no celular, tela deitada.

## Tocar

| Tecla | Peça |
|---|---|
| Espaço | bumbo |
| F | caixa |
| R | aro da caixa |
| D | chimbal (segura A pra tocar aberto) |
| S | prato de ataque |
| H, J, K | tons e surdo |
| L | condução |
| I | cúpula da condução |
| Shift + tecla | toca fraco |
| Esc | pausa |

Também funciona com mouse, toque (vários dedos) e bateria eletrônica por USB (Web MIDI, com a força da batida).

- **Tocar com a banda:** três músicas e três dificuldades. Bate quando o disco encosta na peça.
- **Tocar livre:** sem música, sem nota.
- **Assistir:** a música tocada sozinha.

Se o seu tempo sair sempre adiantado ou atrasado (fone Bluetooth, por exemplo), a tela final oferece compensar.

## Como é feito

Three.js, sem build. As três músicas são originais: `src/songs.js` guarda a partitura, e o mesmo arquivo gera os
discos do jogo e a gravação da banda (`tools/band.mjs`, com amostras de guitarra e baixo e um amplificador simulado).

## Créditos

CC BY 4.0, adaptados para o jogo:

- [Drum Kit](https://sketchfab.com/3d-models/99218427e7a2424ea8afc9b8c668a5c7), Serg.Morgun
- [Guitar](https://sketchfab.com/3d-models/7ab6e59ba93b46bd8afa981fef92f114), IronCladMax501
- [Electric Guitar Explorer](https://sketchfab.com/3d-models/a7ffc570d3fe41c89b9dde195ab0faea), skabl_yt
- [Old amp](https://sketchfab.com/3d-models/5c4c4769394349d3a5d320ed46cc7db1), hypermegadev
- [Stage Monitor Speaker](https://sketchfab.com/3d-models/be94233262e24cbfa3723b607567afac), sousinho
- [Square Truss Straight Segment 21](https://sketchfab.com/3d-models/f43719b6267645a587a9d3959b5f2d2b), akerStudio
- [stage light](https://sketchfab.com/3d-models/3f838303f817454e9be539e244d039ac), DanartriDonuth
- [DRSKit](https://github.com/sfzinstruments/DrumGizmo.DRSKit) (som da bateria), DrumGizmo: Lars Muldjord, Bent Bisballe Nyeng, Jes Eiler / DRSDrums, porte sfz de kinwie

CC0: Black And Green Guitars e Growlybass (Karoryfer), pessoas do MakeHuman, plateia do OpenGameArt.
