import { assetsMap } from './js/assetsMap.js';
import { Tank } from './js/Tank.js';
import { Application, Assets, Container, Sprite, Graphics, Rectangle } from './pixi.mjs';
// import { Tween } from 'https://unpkg.com/browse/@tweenjs/tween.js@23.1.3/dist/tween.esm.js'

(async()=>{

  const app = new Application();

  await app.init({ 
    backgroundColor: '#eee', 
    canvas: document.getElementById('canvas'),
    width: 800,
    height: 800,
  });

  app.stage.position.set(800/2, 800/2);


  const marker = new Graphics();
  marker.beginFill(0xff0000, 1);
  marker.drawRect(0, 0, 100, 100);
  marker.endFill();

  app.stage.addChild(marker);


  const point1 = new Graphics();
  point1.beginFill(0x000000, 1);
  point1.drawRect(0, 0, 4, 4);
  point1.endFill();

  app.stage.addChild(point1);




  const usa_tank = new Tank();
  // usa_tank.view.visible = false;
  await usa_tank.spawn_usa_basic_tank();
  app.stage.addChild(usa_tank.view);







  const onPointerDown = (e) => {
    let positionD = e.data.getLocalPosition(app.stage);
    console.log(app.stage.addChild(new Graphics().beginFill(0xff0000).drawCircle(positionD.x ,positionD.y, 4, 4)).endFill());
  }

    app.stage.interactive = true;
  app.stage.interactiveChildren = false;
  app.stage.on("pointerdown", onPointerDown, undefined);

  app.stage.hitArea = new Rectangle(-400, -400, 800, 800);


  let lastTime = 0;


  let value = 0;
  const stepValue = 0.02;
  const offset = 200;

  app.ticker.add(()=>{
    // const delta = (app.ticker.lastTime - lastTime) / (1000 / 240);
    // lastTime = app.ticker.lastTime;
    // console.log(delta);

    value += stepValue;
    // console.log(Math.sin(value));

    // marker.alpha = Math.cos(value);
    // marker.position.x = offset * Math.cos(value);
  });
  

  window["TANK"] = usa_tank;
  
})();