import { AnimatedSprite, Assets, Container, Sprite } from "../pixi.mjs";
import { assetsMap } from "./assetsMap.js";

export const createAnimatedSprite = async ([trackA, trackB], position = {x:0,y:0}, anchor = {x:0.5, y:0.5}) => {
    
    const animatedSpriteRES = new AnimatedSprite([
            await Assets.load(trackA),
            await Assets.load(trackB),
    ]);

    animatedSpriteRES.position.copyFrom(position);
    animatedSpriteRES.anchor.copyFrom(anchor);
    animatedSpriteRES.animationSpeed = 0.225;
    
    return animatedSpriteRES;
}

export const createSprite = async(spritePath, anchor = {x: 0.5, y: 0.5}) => {

    const spriteRES = new Sprite(await Assets.load(spritePath));
    spriteRES.anchor.copyFrom(anchor);

    return spriteRES;
}



export class Tank {
    constructor(){
        this._view = new Container();

        this._gun = null;
        this._hull = null;
        this._tower = null;
        this._track_left = null;
        this._track_right = null;
    }

    async spawn_usa_basic_tank () {
        const [gunPath, hullPath, towerPath, trackPathA, trackPathB] = assetsMap.sprites.usa.tanks.basic_tank;


        this._skirtContainer = new Container();
        this._track_left = await createAnimatedSprite([trackPathA,trackPathB], {x: -85, y:5});
        this._track_right = await createAnimatedSprite([trackPathA,trackPathB], {x: 85, y:5});
        this._hull = await createSprite(hullPath);
        this._skirtContainer.addChild(this._track_left, this._track_right, this._hull);

        

        this._towerContainer = new Container();
        this._gun = await createSprite(gunPath, {x:0.5,y:1.35});
        this._tower = await createSprite(towerPath, {x:0.5,y:0.5});
        this._towerContainer.addChild(this._gun, this._tower);



        this._view.addChild(this._skirtContainer, this._towerContainer);

        return this;
    }




    get view(){
        return this._view;
    }
}